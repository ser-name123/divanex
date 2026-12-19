import "server-only";
import { Pool } from "pg";

/**
 * Local PostgreSQL data access.
 *
 * The app was written against supabase-js, whose query builder talks to
 * Supabase's PostgREST endpoint. This module keeps that exact calling surface —
 * `getSupabase().from(table).select(...).eq(...).order(...)` and so on — but
 * runs the queries straight against a PostgreSQL server over the `pg` driver.
 *
 * Keeping the surface identical means none of the eighteen call sites in
 * src/lib and src/app/api had to change: they still `await` the builder and
 * read `{ data, error, count }`, still chain `.maybeSingle()`, still pass
 * `{ count: "exact", head: true }`. Only the engine underneath is different.
 *
 * `server-only` turns any accidental client-side import into a build error, so
 * the connection string can never leak into a browser bundle.
 *
 * The pool is built lazily on first use rather than at module scope: `next
 * build` evaluates route modules to collect page data, and throwing there would
 * fail the build on a machine without the secret even though the value is only
 * ever needed at request time.
 */

let pool: Pool | null = null;

export function getPool(): Pool {
  if (pool) return pool;

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL is not set. Point it at your PostgreSQL server in .env.local, e.g. postgres://user:pass@127.0.0.1:5432/divanex."
    );
  }

  // SSL is opt-in. A local Postgres reached over 127.0.0.1 needs none; a managed
  // server that presents a certificate is enabled with DATABASE_SSL=true.
  const ssl =
    process.env.DATABASE_SSL === "true" ? { rejectUnauthorized: false } : undefined;

  pool = new Pool({
    connectionString,
    ssl,
    max: Number(process.env.DATABASE_POOL_MAX) || 10,
    idleTimeoutMillis: 30_000,
    connectionTimeoutMillis: 10_000,
  });

  return pool;
}

/** supabase-js shaped result. `error` is truthy on failure, which is all the call sites test. */
interface Result<T = any> {
  data: T;
  error: { message: string } | null;
  count: number | null;
}

/** A column or table name is only ever a developer-supplied constant or object key, never user input — but validate anyway so a stray key can never become SQL. */
function ident(name: string): string {
  if (!/^[a-z_][a-z0-9_]*$/i.test(name)) {
    throw new Error(`Unsafe SQL identifier: ${name}`);
  }
  return `"${name}"`;
}

/** Parse the column list PostgREST accepts: "*", "id", or "a, b, c". */
function columnList(cols: string): string {
  const trimmed = cols.trim();
  if (trimmed === "*" || trimmed === "") return "*";
  return trimmed
    .split(",")
    .map((c) => ident(c.trim()))
    .join(", ");
}

/** node-pg turns JS arrays into Postgres array literals; our array/object columns are all JSONB, so hand them over as JSON text, which Postgres parses on assignment. */
function bindValue(v: unknown): unknown {
  if (v === undefined) return null;
  if (v !== null && typeof v === "object" && !(v instanceof Date) && !Buffer.isBuffer(v)) {
    return JSON.stringify(v);
  }
  return v;
}

type Params = unknown[];
const push = (params: Params, v: unknown): string => {
  params.push(bindValue(v));
  return `$${params.length}`;
};
/** For comparisons the value is a literal (id, timestamp, search term), never a JSON column, so it is bound as-is. */
const pushRaw = (params: Params, v: unknown): string => {
  params.push(v);
  return `$${params.length}`;
};

type Filter = (params: Params) => string;

const CMP_OPS: Record<string, string> = {
  eq: "=",
  neq: "<>",
  gt: ">",
  gte: ">=",
  lt: "<",
  lte: "<=",
  like: "LIKE",
  ilike: "ILIKE",
};

/** Translate one PostgREST `.or()` term, e.g. `detail.ilike.%foo%`, into SQL. */
function orTerm(term: string, params: Params): string {
  const firstDot = term.indexOf(".");
  const secondDot = term.indexOf(".", firstDot + 1);
  if (firstDot < 0 || secondDot < 0) return "TRUE";
  const col = term.slice(0, firstDot);
  const op = term.slice(firstDot + 1, secondDot);
  const value = term.slice(secondDot + 1);
  const sqlOp = CMP_OPS[op];
  if (!sqlOp) return "TRUE";
  return `${ident(col)} ${sqlOp} ${pushRaw(params, value)}`;
}

interface Order {
  col: string;
  ascending: boolean;
}

/**
 * The query builder. Every filter and modifier returns `this` so calls chain in
 * any order, exactly as supabase-js allows; the SQL is assembled once, when the
 * builder is awaited or `maybeSingle()` is called.
 */
class QueryBuilder<T = any> implements PromiseLike<Result<T>> {
  private _op: "select" | "insert" | "update" | "upsert" | "delete" = "select";
  private _opSet = false;
  private _columns = "*";
  private _count: "exact" | null = null;
  private _head = false;
  private _values: Record<string, unknown> | Record<string, unknown>[] = {};
  private _updates: Record<string, unknown> = {};
  private _filters: Filter[] = [];
  private _orders: Order[] = [];
  private _limit: number | null = null;
  private _offset: number | null = null;
  private _returning: string | null = null;
  private _single = false;

  constructor(private readonly table: string) {}

  select(columns = "*", opts?: { count?: "exact"; head?: boolean }): this {
    if (this._opSet && this._op !== "select") {
      // Chained after a write: this is a RETURNING clause.
      this._returning = columns;
    } else {
      this._op = "select";
      this._opSet = true;
      this._columns = columns;
      if (opts?.count) this._count = opts.count;
      if (opts?.head) this._head = true;
    }
    return this;
  }

  insert(values: Record<string, unknown> | Record<string, unknown>[]): this {
    this._op = "insert";
    this._opSet = true;
    this._values = values;
    return this;
  }

  update(values: Record<string, unknown>): this {
    this._op = "update";
    this._opSet = true;
    this._updates = values;
    return this;
  }

  upsert(values: Record<string, unknown> | Record<string, unknown>[]): this {
    this._op = "upsert";
    this._opSet = true;
    this._values = values;
    return this;
  }

  delete(): this {
    this._op = "delete";
    this._opSet = true;
    return this;
  }

  private cmp(col: string, op: string, value: unknown): this {
    this._filters.push((params) => `${ident(col)} ${CMP_OPS[op]} ${pushRaw(params, value)}`);
    return this;
  }

  eq(col: string, value: unknown): this {
    return this.cmp(col, "eq", value);
  }
  neq(col: string, value: unknown): this {
    return this.cmp(col, "neq", value);
  }
  gt(col: string, value: unknown): this {
    return this.cmp(col, "gt", value);
  }
  gte(col: string, value: unknown): this {
    return this.cmp(col, "gte", value);
  }
  lt(col: string, value: unknown): this {
    return this.cmp(col, "lt", value);
  }
  lte(col: string, value: unknown): this {
    return this.cmp(col, "lte", value);
  }
  like(col: string, value: unknown): this {
    return this.cmp(col, "like", value);
  }
  ilike(col: string, value: unknown): this {
    return this.cmp(col, "ilike", value);
  }

  in(col: string, values: unknown[]): this {
    this._filters.push((params) => {
      if (!values.length) return "FALSE";
      const placeholders = values.map((v) => pushRaw(params, v)).join(", ");
      return `${ident(col)} IN (${placeholders})`;
    });
    return this;
  }

  or(expression: string): this {
    this._filters.push((params) => {
      const parts = expression.split(",").map((term) => orTerm(term.trim(), params));
      return `(${parts.join(" OR ")})`;
    });
    return this;
  }

  order(col: string, opts?: { ascending?: boolean }): this {
    this._orders.push({ col, ascending: opts?.ascending !== false });
    return this;
  }

  limit(n: number): this {
    this._limit = n;
    return this;
  }

  range(from: number, to: number): this {
    this._offset = from;
    this._limit = to - from + 1;
    return this;
  }

  maybeSingle<U = T>(): Promise<Result<U | null>> {
    this._single = true;
    return this._execute() as Promise<Result<U | null>>;
  }

  single<U = T>(): Promise<Result<U | null>> {
    return this.maybeSingle<U>();
  }

  private whereClause(params: Params): string {
    if (!this._filters.length) return "";
    return " WHERE " + this._filters.map((f) => f(params)).join(" AND ");
  }

  private orderClause(): string {
    if (!this._orders.length) return "";
    return (
      " ORDER BY " +
      this._orders.map((o) => `${ident(o.col)} ${o.ascending ? "ASC" : "DESC"}`).join(", ")
    );
  }

  private async _execute(): Promise<Result<T>> {
    try {
      const data = await this._run();
      return { data: data.rows as T, error: null, count: data.count };
    } catch (error: unknown) {
      return {
        data: (this._single ? null : []) as T,
        error: { message: error instanceof Error ? error.message : String(error) },
        count: null,
      };
    }
  }

  private async _run(): Promise<{ rows: unknown; count: number | null }> {
    const pool = getPool();
    const t = ident(this.table);

    if (this._op === "select") {
      const params: Params = [];
      const where = this.whereClause(params);

      // head + count: the caller only wants the number of matching rows.
      if (this._head) {
        const res = await pool.query(`SELECT count(*)::int AS count FROM ${t}${where}`, params);
        return { rows: null, count: res.rows[0]?.count ?? 0 };
      }

      let sql = `SELECT ${columnList(this._columns)} FROM ${t}${where}${this.orderClause()}`;
      if (this._limit !== null) sql += ` LIMIT ${Math.trunc(this._limit)}`;
      if (this._offset !== null) sql += ` OFFSET ${Math.trunc(this._offset)}`;
      const res = await pool.query(sql, params);

      let count: number | null = null;
      if (this._count === "exact") {
        // A count that ignores LIMIT/OFFSET, for pagination totals.
        const cParams: Params = [];
        const cWhere = this.whereClause(cParams);
        const cRes = await pool.query(`SELECT count(*)::int AS count FROM ${t}${cWhere}`, cParams);
        count = cRes.rows[0]?.count ?? 0;
      }

      const rows = this._single ? (res.rows[0] ?? null) : res.rows;
      return { rows, count };
    }

    if (this._op === "insert" || this._op === "upsert") {
      const rows = Array.isArray(this._values) ? this._values : [this._values];
      if (!rows.length) return { rows: this._single ? null : [], count: null };
      const cols = Object.keys(rows[0]);
      const params: Params = [];
      const valuesSql = rows
        .map((row) => `(${cols.map((c) => push(params, row[c])).join(", ")})`)
        .join(", ");
      let sql = `INSERT INTO ${t} (${cols.map(ident).join(", ")}) VALUES ${valuesSql}`;
      if (this._op === "upsert") {
        const assignments = cols
          .filter((c) => c !== "id")
          .map((c) => `${ident(c)} = EXCLUDED.${ident(c)}`);
        sql += assignments.length
          ? ` ON CONFLICT (id) DO UPDATE SET ${assignments.join(", ")}`
          : ` ON CONFLICT (id) DO NOTHING`;
      }
      sql += this._returningClause();
      const res = await pool.query(sql, params);
      return { rows: this._returned(res.rows), count: null };
    }

    if (this._op === "update") {
      const cols = Object.keys(this._updates);
      const params: Params = [];
      const setSql = cols.map((c) => `${ident(c)} = ${push(params, this._updates[c])}`).join(", ");
      const where = this.whereClause(params);
      const sql = `UPDATE ${t} SET ${setSql}${where}${this._returningClause()}`;
      const res = await pool.query(sql, params);
      return { rows: this._returned(res.rows), count: res.rowCount };
    }

    // delete
    const params: Params = [];
    const where = this.whereClause(params);
    const sql = `DELETE FROM ${t}${where}${this._returningClause()}`;
    const res = await pool.query(sql, params);
    return { rows: this._returned(res.rows), count: res.rowCount };
  }

  private _returningClause(): string {
    if (this._returning === null) return "";
    return ` RETURNING ${columnList(this._returning)}`;
  }

  private _returned(rows: unknown[]): unknown {
    if (this._returning === null) return null;
    return this._single ? (rows[0] ?? null) : rows;
  }

  then<R1 = Result<T>, R2 = never>(
    onfulfilled?: ((value: Result<T>) => R1 | PromiseLike<R1>) | null,
    onrejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null
  ): PromiseLike<R1 | R2> {
    return this._execute().then(onfulfilled, onrejected);
  }
}

/** A table handle, the entry point the call sites reach through `getSupabase()`. */
class DbClient {
  from<T = any>(table: string): QueryBuilder<T> {
    return new QueryBuilder<T>(table);
  }
}

let db: DbClient | null = null;

/**
 * The data client. Named `getSupabase` so every existing import keeps working;
 * what it returns now runs on local PostgreSQL rather than Supabase's REST API.
 */
export function getSupabase(): DbClient {
  if (!db) db = new DbClient();
  return db;
}
