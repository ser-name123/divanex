/**
 * Verifies that the app can actually persist data.
 *
 *   npm run check-db
 *
 * Checks the whole chain the way the app uses it, not just that a host
 * resolves: the PostgreSQL connection, every required table, and a real write
 * followed by a read-back and cleanup. The stores all fall back to in-memory
 * data on failure, so "the site loads" proves nothing — this does.
 */
const { Client } = require("pg");

const REQUIRED_TABLES = [
  "leads",
  "estimates",
  "projects",
  "services",
  "system_logs",
  "site_settings",
  "site_content",
];

let failures = 0;
const ok = (msg) => console.log("  \u2713 " + msg);
const bad = (msg, detail) => {
  failures++;
  console.log("  \u2717 " + msg + (detail ? "\n      " + detail : ""));
};

function sslOption() {
  if (process.env.DATABASE_SSL === "true") return { rejectUnauthorized: false };
  if (process.env.DATABASE_SSL === "verify") return { rejectUnauthorized: true };
  return false;
}

async function main() {
  const connectionString = process.env.DATABASE_URL;

  console.log("\nConfiguration");
  if (connectionString) {
    ok("DATABASE_URL is set");
  } else {
    bad(
      "DATABASE_URL is not set",
      "This is how the server reaches PostgreSQL. Without it nothing is saved:\n      e.g. postgres://user:pass@127.0.0.1:5432/divanex"
    );
    console.log("\nStopping here — the checks below need it.\n");
    process.exit(1);
  }

  const client = new Client({ connectionString, ssl: sslOption() });
  try {
    await client.connect();
    ok("connected to PostgreSQL");
  } catch (err) {
    bad("could not connect", err.message);
    console.log("\n1 check failed. Data is NOT being persisted.\n");
    process.exit(1);
  }

  console.log("\nTables");
  for (const table of REQUIRED_TABLES) {
    try {
      const res = await client.query(`SELECT count(*)::int AS count FROM "${table}"`);
      ok(`${table} (${res.rows[0].count} rows)`);
    } catch (err) {
      bad(`${table} — ${err.message}`, 'Run "npm run setup-db".');
    }
  }

  console.log("\nWrite and read back");
  const probeId = `healthcheck-${Date.now()}`;
  try {
    await client.query(
      `INSERT INTO site_content (id, payload, updated_at)
       VALUES ($1, $2, now())
       ON CONFLICT (id) DO UPDATE SET payload = EXCLUDED.payload, updated_at = now()`,
      [probeId, JSON.stringify({ probe: true })]
    );
    ok("wrote a row");

    const read = await client.query(`SELECT payload FROM site_content WHERE id = $1`, [probeId]);
    if (read.rows[0] && read.rows[0].payload && read.rows[0].payload.probe === true) {
      ok("read it back correctly");
    } else {
      bad("read it back but the contents were wrong");
    }

    await client.query(`DELETE FROM site_content WHERE id = $1`, [probeId]);
    ok("cleaned up");
  } catch (err) {
    bad("write/read cycle failed", err.message);
  }

  await client.end();

  console.log("");
  if (failures === 0) {
    console.log("Everything checks out. Data is being persisted.\n");
    process.exit(0);
  }
  console.log(`${failures} check(s) failed. Data is NOT being persisted.\n`);
  process.exit(1);
}

main().catch((err) => {
  console.error("\nCheck failed to run:", err.message, "\n");
  process.exit(1);
});
