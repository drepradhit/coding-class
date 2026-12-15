import { sendSignupCode } from "@/lib/auth/signup-code";

export async function POST(req: Request) {
  const origin = new URL(process.env.BETTER_AUTH_URL || req.url).origin;
  if (
    req.headers.get("origin") !== origin ||
    !req.headers.get("content-type")?.startsWith("application/json")
  )
    return new Response(null, { status: 403 });
  const body = await req.json().catch(() => null);
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const ip = req.headers.get("x-real-ip") ?? "local";
  const code = await sendSignupCode(email, ip, body?.locale === "en").catch(
    () => "UNAVAILABLE",
  );
  return Response.json(
    { code },
    {
      status:
        code === "SENT"
          ? 200
          : code === "INVALID_EMAIL"
            ? 400
            : code === "UNAVAILABLE"
              ? 503
              : 429,
    },
  );
}
