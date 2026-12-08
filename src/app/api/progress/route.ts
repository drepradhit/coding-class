import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { getPool } from "@/lib/auth/db";
import { sanitizeProgress } from "@/lib/progress/schema";

const UNAUTHORIZED = { error: "unauthorized" };

/** Returns the logged-in user's progress blob (sanitized), or 403 for guests. */
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  const pool = getPool();
  if (!session || !pool) return NextResponse.json(UNAUTHORIZED, { status: 403 });
  const r = await pool.query("select data from user_progress where user_id = $1", [session.user.id]);
  return NextResponse.json(sanitizeProgress(r.rows[0]?.data ?? {}));
}

/** Upserts the logged-in user's progress blob. Guests get 403. */
export async function PUT(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  const pool = getPool();
  if (!session || !pool) return NextResponse.json(UNAUTHORIZED, { status: 403 });
  const body = await req.json().catch(() => null);
  const data = sanitizeProgress(body);
  await pool.query(
    `insert into user_progress (user_id, data, updated_at) values ($1, $2, now())
     on conflict (user_id) do update set data = excluded.data, updated_at = now()`,
    [session.user.id, data],
  );
  return NextResponse.json({ ok: true });
}
