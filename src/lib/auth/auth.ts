import { APIError, createAuthMiddleware } from "better-auth/api";
import { emptyProgress } from "@/lib/progress/schema";
import { consumeSignupCode } from "./signup-code";
import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { getPool } from "./db";

/** Login is optional: it only switches on when a database is configured. */
export function authConfigured(): boolean {
  return !!process.env.DATABASE_URL;
}

/** Only enable a social provider when both of its keys are present. */
function socialProviders() {
  const s: Record<string, { clientId: string; clientSecret: string }> = {};
  if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
    s.google = {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    };
  }
  if (process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET) {
    s.github = {
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    };
  }
  return s;
}

/** Which providers the login page should show. */
export function enabledProviders(): { google: boolean; github: boolean } {
  const s = socialProviders();
  return { google: !!s.google, github: !!s.github };
}

function build() {
  return betterAuth({
    database: getPool()!,
    baseURL: process.env.BETTER_AUTH_URL,
    emailAndPassword: { enabled: true },
    hooks: {
      before: createAuthMiddleware(async (ctx) => {
        if (ctx.path !== "/sign-up/email") return;
        if (
          typeof ctx.body?.email !== "string" ||
          !(await consumeSignupCode(ctx.body.email.toLowerCase(), ctx.body.otp))
        ) {
          throw new APIError("BAD_REQUEST", {
            code: "INVALID_OTP",
            message: "Invalid or expired signup code",
          });
        }
      }),
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user, ctx) =>
            ctx?.path === "/sign-up/email"
              ? { data: { ...user, emailVerified: true } }
              : undefined,
          after: async (user) => {
            await getPool()!.query(
              "insert into user_progress(user_id,data) values($1,$2) on conflict do nothing",
              [user.id, { ...emptyProgress(), onboarding: true }],
            );
          },
        },
      },
    },
    socialProviders: socialProviders(),
    // nextCookies must be last so set-cookie from server actions is forwarded.
    plugins: [nextCookies()],
  });
}

type Auth = ReturnType<typeof build>;

/** When no database is configured, a stub: sessions are always null and the
 * other HTTP handlers report 503, so the rest of the app runs in guest-only mode. */
const stub = {
  api: { getSession: async () => null },
  handler: async (request: Request) =>
    request.method === "GET" &&
    new URL(request.url).pathname === "/api/auth/get-session"
      ? Response.json(null, { headers: { "cache-control": "no-store" } })
      : new Response(JSON.stringify({ error: "auth not configured" }), {
          status: 503,
          headers: { "content-type": "application/json" },
        }),
} as unknown as Auth;

export const auth: Auth = authConfigured() ? build() : stub;
