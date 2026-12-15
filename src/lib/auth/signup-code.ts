import { createHmac, randomInt } from "node:crypto";
import { resolveMx } from "node:dns/promises";
import { getPool } from "./db";
import { validEmail } from "./email";

function digest(value: string) {
  return createHmac("sha256", process.env.BETTER_AUTH_SECRET!)
    .update("signup:" + value)
    .digest("hex");
}

let init: Promise<unknown> | undefined;
async function database() {
  const db = getPool()!;
  init ??= db
    .query(
      `create table if not exists signup_challenge(
   key text primary key, digest text, attempts int not null default 0,
   sent_at timestamptz not null default now(), expires timestamptz not null
 )`,
    )
    .catch((error) => {
      init = undefined;
      throw error;
    });
  await init;
  return db;
}

// Shared across serverless instances. Never persist raw emails, IPs or codes.
async function budget(id: string, max: number, seconds: number) {
  const db = await database();
  const result = await db.query(
    `insert into signup_challenge(key,attempts,expires)
 values($1,1,now()+$2*interval '1 second')
 on conflict(key) do update set
 attempts=case when signup_challenge.expires<=now() then 1 else signup_challenge.attempts+1 end,
 expires=case when signup_challenge.expires<=now() then excluded.expires else signup_challenge.expires end
 where signup_challenge.expires<=now() or signup_challenge.attempts<$3`,
    [digest(id), seconds, max],
  );
  return result.rowCount === 1;
}

export async function sendSignupCode(email: string, ip: string, en: boolean) {
  if (!validEmail(email)) return "INVALID_EMAIL";
  const apiKey = process.env.BREVO_API_KEY;
  const sender = process.env.BREVO_SENDER_EMAIL;
  if (!apiKey || !sender || !process.env.BETTER_AUTH_SECRET || !getPool())
    return "UNAVAILABLE";
  const db = await database();
  await db.query("delete from signup_challenge where expires < now()");
  if (!(await budget("ip:" + ip, 15, 900))) return "LIMIT";
  try {
    const mx = await resolveMx(email.split("@")[1]);
    if (!mx.some((r) => r.exchange && r.exchange !== "."))
      return "INVALID_EMAIL";
  } catch (e) {
    return ["ENOTFOUND", "ENODATA"].includes(
      (e as NodeJS.ErrnoException).code ?? "",
    )
      ? "INVALID_EMAIL"
      : "UNAVAILABLE";
  }
  const code = randomInt(1000000).toString().padStart(6, "0");
  const hash = digest(email + ":" + code);
  const key = digest("email:" + email);
  const sent = await db.query(
    `insert into signup_challenge(key,digest,expires)
 values($1,$2,now()+interval '10 minutes')
 on conflict(key) do update set digest=excluded.digest,expires=excluded.expires,sent_at=now(),attempts=0
 where signup_challenge.sent_at<=now()-interval '60 seconds'`,
    [key, hash],
  );
  if (!sent.rowCount) return "WAIT";
  try {
    if (
      !(await budget("recipient:" + email, 5, 3600)) ||
      !(await budget("all", 295, 86400))
    ) {
      await db.query(
        "delete from signup_challenge where key=$1 and digest=$2",
        [key, hash],
      );
      return "LIMIT";
    }
    const res = await fetch("https://api.brevo.com/v3/smtp/email", {
      method: "POST",
      headers: { "api-key": apiKey, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        sender: { name: "Coding Class", email: sender },
        to: [{ email }],
        subject: en
          ? "Verify your Coding Class email"
          : "Verifikasi email Coding Class",
        textContent: en
          ? `Your Coding Class signup code is ${code}. It expires in 10 minutes. Never share this code. If you didn't sign up, ignore this email.`
          : `Kode pendaftaran Coding Class kamu adalah ${code}. Berlaku 10 menit. Jangan bagikan kode ini. Abaikan email ini jika kamu tidak mendaftar.`,
      }),
    });
    if (res.ok) return "SENT";
    console.error("Signup delivery rejected", res.status);
  } catch {
    /* Don't expose provider or network details. */
  }
  await db.query("delete from signup_challenge where key=$1 and digest=$2", [
    key,
    hash,
  ]);
  return "UNAVAILABLE";
}

export async function consumeSignupCode(email: string, code: unknown) {
  if (
    !process.env.BETTER_AUTH_SECRET ||
    typeof code !== "string" ||
    !/^\d{6}$/.test(code)
  )
    return false;
  const db = await database();
  // The row lock makes concurrent attempts count and only one redemption can win.
  const result = await db.query(
    `update signup_challenge set
 attempts=attempts+1,digest=case when digest=$2 then null else digest end
 where key=$1 and digest is not null and expires>now() and attempts<5
 returning digest is null as ok`,
    [digest("email:" + email), digest(email + ":" + code)],
  );
  return result.rows[0]?.ok === true;
}
