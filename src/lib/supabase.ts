import "server-only";

/**
 * Compatibility entry point.
 *
 * Data access moved from Supabase's REST API to a direct PostgreSQL connection
 * (see src/lib/db.ts). Every store and route handler imports `getSupabase` from
 * here, so this re-export keeps those imports untouched while the engine
 * underneath is now `pg`.
 */
export { getSupabase, getPool } from "@/lib/db";
