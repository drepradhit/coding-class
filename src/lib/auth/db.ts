import { Pool } from "pg";

/**
 * A shared Postgres pool for Supabase. Created lazily and only when DATABASE_URL
 * is set, so the app boots fine with no database configured (guest-only mode).
 * SSL is required by Supabase; rejectUnauthorized is off because the pooled
 * endpoint presents a cert that isn't in Node's default trust store.
 */
let pool: Pool | null = null;

export function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  pool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });
  return pool;
}
