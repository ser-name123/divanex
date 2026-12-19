# Divanex — VPS deployment (aaPanel + local PostgreSQL)

This moves the site off Supabase onto a self-hosted PostgreSQL on the same VPS,
running the Next.js app under PM2 behind aaPanel's reverse proxy, on
`divanextechnologies.com`.

The app no longer uses `@supabase/supabase-js`. All data access now goes through
the `pg` driver against one `DATABASE_URL` (see `src/lib/db.ts`). Nothing in the
app reads any `SUPABASE_*` variable anymore.

Server: `164.52.216.2`, Ubuntu 22.04, aaPanel 8.x.

> Fill every `<PLACEHOLDER>` with your own value. Never paste real passwords or
> connection strings into this file — keep them only in the server's
> `.env.local`, which is gitignored.

---

## 0. DNS first (so Let's Encrypt can verify later)

Point the domain at the VPS:

| Type | Name | Value |
|------|------|-------|
| A | `@` (divanextechnologies.com) | `164.52.216.2` |
| A | `www` | `164.52.216.2` |

Give it a few minutes to propagate before step 7 (SSL).

---

## 1. Install PostgreSQL (aaPanel)

aaPanel → **App Store** → search **PostgreSQL Manager** → install (v14 or v15).
It runs on `127.0.0.1:5432` and is not exposed publicly — keep it that way.

## 2. Create the database and a user

aaPanel → **Databases** → top tab **PostgreSQL** → **Add database**, or in the
**Terminal**:

```bash
sudo -u postgres psql <<'SQL'
CREATE ROLE divanex LOGIN PASSWORD '<DB_PASSWORD>';
CREATE DATABASE divanex OWNER divanex;
GRANT ALL PRIVILEGES ON DATABASE divanex TO divanex;
SQL
```

The app connects as this owner, so no row-level-security setup is needed (RLS
was a Supabase-only concern — see the note in `scripts/setup-db.js`).

## 3. Install Node.js 20+ and PM2

aaPanel → **Node** → **Node version manager** → install **Node 20 LTS** (or 22).
Next.js 16 requires Node ≥ 20.9. PM2 ships with aaPanel's Node project feature;
if you prefer the CLI: `npm i -g pm2`.

## 4. Get the code onto the server

Put the project under e.g. `/www/wwwroot/divanex`.

- **Git:** `git clone <repo-url> /www/wwwroot/divanex` (if the repo is pushed), or
- **Upload:** zip the project **without** `node_modules`, `.next`, `.build*`,
  `.env.local`, and the many `.next-*` scratch folders, then upload and extract
  via aaPanel → **Files**.

## 5. Environment file

Create `/www/wwwroot/divanex/.env.local` (copy from `.env.example`). Production
values:

```ini
# Local PostgreSQL on the same host — no TLS.
DATABASE_URL=postgres://divanex:<DB_PASSWORD>@127.0.0.1:5432/divanex
# Leave DATABASE_SSL unset for a local server.

NEXT_PUBLIC_SITE_URL=https://divanextechnologies.com
ALLOWED_ORIGINS=https://divanextechnologies.com,https://www.divanextechnologies.com

# Generate these three in the next step; paste the output here.
AUTH_SECRET=
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=

# SMTP (admin 2FA OTP + transactional email) — reuse your existing values.
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=<SMTP_USER>
SMTP_PASS=<SMTP_APP_PASSWORD>
SMTP_FROM_NAME="Divanex Technologies"
SMTP_FROM_EMAIL=<SMTP_FROM_EMAIL>
```

Generate the admin credentials and paste all three lines it prints:

```bash
cd /www/wwwroot/divanex
npm install
npm run gen-admin -- "<ADMIN_PASSWORD>"
```

## 6. Create the schema, (optionally) migrate real data, then build

```bash
cd /www/wwwroot/divanex

# Creates all 13 tables and seeds demo rows. No SSL / no RLS for local PG.
npm run setup-db

# OPTIONAL — copy your real data out of Supabase into the new local DB.
# This EMPTIES the target tables first, then copies, so it replaces the demo
# seed with the real content. The Supabase source needs TLS; the local target
# does not. Put the real URLs in the shell's environment, not in a file:
export SOURCE_DATABASE_SSL=true
export SOURCE_DATABASE_URL='<SUPABASE_SESSION_POOLER_URL>'
export TARGET_DATABASE_URL='postgres://divanex:<DB_PASSWORD>@127.0.0.1:5432/divanex'
node scripts/migrate-db.js --dry-run     # drop --dry-run once the report looks right
unset SOURCE_DATABASE_URL TARGET_DATABASE_URL   # don't leave secrets in the shell

# Confirm the app can actually persist:
npm run check-db

# Build for production:
npm run build
```

> If `npm run build` fails on Windows during local testing with a Turbopack
> "junction point" error, that is a Windows-only filesystem quirk with the
> native `pg` package. It does not happen on the Linux VPS.

## 7. Run under PM2

aaPanel → **Node** → **Add Node project**:

- Project dir: `/www/wwwroot/divanex`
- Node version: 20
- Start command / script: `npm run start`  (this runs `next start` on port 3000)
- Port: `3000`

Or from the terminal:

```bash
cd /www/wwwroot/divanex
pm2 start "npm run start" --name divanex
pm2 save
pm2 startup   # run the line it prints, so it survives reboots
```

## 8. Reverse proxy + domain

aaPanel → **Website** → **Add site** → domain `divanextechnologies.com` (and
`www.divanextechnologies.com`). Then open the site → **Reverse proxy** → add a
proxy to `http://127.0.0.1:3000`. (If you created the site through the Node
project, aaPanel may have added this proxy for you.)

## 9. SSL

aaPanel → the site → **SSL** → **Let's Encrypt** → select both
`divanextechnologies.com` and `www`, issue, and enable **Force HTTPS**. The app
already sends HSTS (`next.config.ts`), so keep HTTPS working before you rely on
it.

## 10. Verify

- `https://divanextechnologies.com` loads.
- `https://divanextechnologies.com/admin/login` → sign in with the admin
  username + password from step 5 (OTP goes to the SMTP mailbox).
- In the admin console, the database health panel should read **Connected. Data
  is being saved.**

---

## Notes

- **Only one connection string.** Everything flows through `DATABASE_URL`. The
  old `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and
  `SUPABASE_SERVICE_ROLE_KEY` are no longer read by the app and can be dropped
  from the server's environment.
- **Backups.** Add an aaPanel cron: `pg_dump -U divanex divanex` to a dated file
  under a backup folder, daily.
- **Updates.** `git pull` (or re-upload) → `npm install` → `npm run build` →
  `pm2 restart divanex`.
- **Firewall.** Keep PostgreSQL bound to `127.0.0.1` only; do not open 5432.
