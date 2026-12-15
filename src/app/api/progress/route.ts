import { goals } from "@/lib/auth/goals";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth";
import { getPool } from "@/lib/auth/db";
import { progressSchema, sanitizeProgress } from "@/lib/progress/schema";

const UNAUTHORIZED = { error: "unauthorized" };

/** Returns the logged-in user's progress blob (sanitized), or 403 for guests. */
export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });
  const pool = getPool();
  if (!session || !pool)
    return NextResponse.json(UNAUTHORIZED, { status: 403 });
  const r = await pool.query(
    "select data from user_progress where user_id = $1",
    [session.user.id],
  );
  return NextResponse.json(sanitizeProgress(r.rows[0]?.data ?? {}));
}

/** Upserts the logged-in user's progress blob. Guests get 403. */
export async function PUT(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  const pool = getPool();
  if (!session || !pool)
    return NextResponse.json(UNAUTHORIZED, { status: 403 });
  const body = await req.json().catch(() => null);
  const checked = progressSchema.safeParse(body);
  if (!checked.success) return new Response(null, { status: 400 });
  const data = checked.data;
  delete data.onboarding;
  delete data.careerGoal;
  await pool.query(
    `insert into user_progress (user_id, data, updated_at) values ($1, $2, now())
     on conflict (user_id) do update set data = excluded.data ||
      jsonb_strip_nulls(jsonb_build_object('onboarding',user_progress.data->'onboarding',
      'careerGoal',user_progress.data->'careerGoal')),  updated_at = now()`,
    [session.user.id, data],
  );
  return NextResponse.json({ ok: true });
}

// Complete the two steps atomically without replacing any earned progress.
export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await headers() });
  const pool = getPool();
  if (!session || !pool)
    return NextResponse.json(UNAUTHORIZED, { status: 403 });
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return new Response(null, { status: 415 });
  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name || name.length > 40 || !goals.some(([key]) => key === body.role))
    return new Response(null, { status: 400 });
  const saved = await pool.query(
    `with profile as (
 update user_progress set data=data||$2::jsonb, updated_at=now()
 where user_id=$1 and data->>'onboarding'='true' returning user_id)
 update "user" set name=$3,"updatedAt"=now() where id in (select user_id from profile)`,
    [
      session.user.id,
      { onboarding: false, careerGoal: body.role, displayName: name },
      name,
    ],
  );
  return NextResponse.json(
    { ok: !!saved.rowCount },
    { status: saved.rowCount ? 200 : 409 },
  );
}
