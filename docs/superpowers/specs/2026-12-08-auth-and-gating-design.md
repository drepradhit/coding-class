# Design — Optional login, lesson gating, and saved progress

Date: 2026-12-08 · Branch: `redesign` · Status: APPROVED 2026-12-09

## /masuk page layout (approved)

Centered pixel card on a sky-gradient stage with drifting clouds and a bottom
dirt+grass strip (reusing the map/hero scenery). Buddy NPC stands at the left of
the card and greets ("Halo! Masuk dulu biar progресmu kesimpan~"). Card has two
pixel tabs **Masuk / Daftar** (active = sun). Masuk: Email + Password (with
show/hide toggle), a teal "Masuk" pixel-btn, an "atau" divider, then Google +
GitHub buttons side by side. Daftar: same plus a **Nama** field on top; button
reads "Daftar". All copy Indonesian ("kamu"). Redirects back to `next`/origin.

## Intent & why

Coding Class is usable without an account today; progress lives only in the
browser (Zustand + localStorage). The owner wants to keep it low-friction but
add an incentive to sign up: open the first lessons of each course freely, then
require login to continue, and save progress only for logged-in users.
Auth library is **Better Auth** (owner's explicit choice).

## Goals

- Anyone can browse, read the first lessons, do all latihan, and use the
  playground **without** an account.
- From the 4th lesson of any course onward, the lesson body is gated behind
  login (first 3 lessons free per course).
- Logged-in users get their progress (xp, streak, completed lessons, exercise
  results, badges, avatar, display name, bosses, roadmaps) saved to the server
  and synced across devices.
- Login methods: **email + password, Google, GitHub**.

## Non-goals

- No paid services. Only Vercel Hobby + Supabase free tier (per CLAUDE.md).
- No leaderboards, social graph, or cross-user queries (so no normalized
  per-lesson tables — a single JSON blob per user is enough).
- No gating of latihan or the playground — those stay fully open.
- No email verification / password reset flows in this iteration (can follow
  later). Magic link not included.
- No AI, per CLAUDE.md.

## Anti-goals (would make this a failure even if it "works")

- Guests losing the ability to try the product before signing up.
- A hard dependency that breaks local `pnpm dev` when env vars are absent — the
  app must still boot (auth simply unavailable / all-guest) without secrets.
- Leaking the DB connection string or secrets into the client bundle.

## Constraints

- Next.js App Router, TypeScript strict, server-rendered (no static export).
- Free tier only: Supabase Postgres, Vercel Hobby.
- UI copy in Indonesian ("kamu"); code/comments English. Pixel-RPG theme.
- Owner performs external setup (Supabase project, OAuth apps, env vars); the
  build provides a checklist/wizard but cannot create those accounts.

## Approaches considered

**Auth + DB wiring** — essentially one sensible path given the fixed choices:
Better Auth with a raw `pg` Pool against Supabase Postgres (Better Auth's
built-in Kysely adapter, no ORM), route handler at
`app/api/auth/[...all]/route.ts`, `nextCookies` plugin. Alternatives rejected:
Supabase Auth (owner wants Better Auth), SQLite/Turso (adds a non-sanctioned
provider; serverless won't persist local SQLite).

**Progress storage shape** — the real fork; owner picked **(1)**:
1. **Single JSONB blob per user** (chosen): one `user_progress` row holding the
   whole progress state. Minimal code, matches existing Zustand shape, one
   upsert to save.
2. Normalized tables (rejected): queryable but far more code/migrations;
   overkill with no cross-user features in scope.

## How it's built (decided)

### Database
- Supabase Postgres via `pg` `Pool` using `process.env.DATABASE_URL`, SSL on
  (Supabase requires TLS). Use the **pooled** connection string (port 6543,
  `pgbouncer`) suited to serverless; `ssl: { rejectUnauthorized: false }`.
- Better Auth tables created with `pnpm dlx @better-auth/cli migrate` (Kysely
  adapter). *Builder call:* the report mentioned both `npx auth@latest migrate`
  and the `@better-auth/cli` form; the builder verifies the exact current CLI
  invocation against the installed `better-auth` version before running it, and
  uses `generate` to produce a SQL file if direct migrate can't reach Supabase.
- One extra app table (not managed by Better Auth), created by a small SQL
  migration file committed in `db/`:
  ```sql
  create table if not exists user_progress (
    user_id text primary key references "user"(id) on delete cascade,
    data jsonb not null default '{}'::jsonb,
    updated_at timestamptz not null default now()
  );
  ```

### Auth server (`src/lib/auth/auth.ts`)
- `betterAuth({ database: new Pool(...), baseURL: BETTER_AUTH_URL,
  emailAndPassword: { enabled: true }, socialProviders: { google, github },
  plugins: [nextCookies()] })`.
- Must not throw when secrets are missing: wrap provider config so absent keys
  just disable that provider, and the Pool is created lazily. If `DATABASE_URL`
  is absent (local dev without setup), auth is disabled and the app runs
  all-guest. *Builder call:* exact "disabled" shape is the builder's, kept
  minimal.

### Auth client (`src/lib/auth/client.ts`)
- `createAuthClient()` from `better-auth/react`; export `signIn`, `signUp`,
  `signOut`, `useSession`.

### Routes & pages
- `src/app/api/auth/[...all]/route.ts` → `toNextJsHandler(auth)`.
- `/masuk` (login/register) page: pixel-themed card with email+password
  (toggle masuk/daftar), plus "Lanjut dengan Google / GitHub" buttons. Indonesian
  copy. Redirects back to the page the user came from (`callbackURL` / a `next`
  query param).
- Account menu in the TopBar: when logged out, a "Masuk" button; when logged in,
  the avatar + name with a "Keluar" action.

### Gating (lesson pages)
- Helper `lessonGateIndex(courseSlug, lessonId)` → position of the lesson in its
  course (reuse `trackLessons`). First 3 (index 0–2) are free.
- In the lesson server component: `const session = await auth.api.getSession({
  headers: await headers() })`. If `index >= 3 && !session` → render a
  `LessonLockWall` (pixel "🔒 Lanjut belajar? Masuk dulu" with a login CTA and a
  short teaser) instead of the MDX body. The lesson still renders its title/nav.
- Course nav / lesson lists show a lock badge on gated lessons for guests.
- `FREE_LESSONS = 3` lives in one constant module so it's easy to change.

### Progress sync (replaces localStorage persistence)
- Remove the Zustand `persist` middleware. Progress store becomes in-memory.
- `GET/PUT /api/progress` route handler (server): reads session; `GET` returns
  the user's `user_progress.data` (or `{}`); `PUT` upserts the posted blob.
  Rejects when no session (403).
- Client `ProgressSync` component (mounted in the app shell):
  - On session becoming present: `GET /api/progress`, then **merge** server data
    with whatever the guest accumulated this session (union of completed
    lessons/exercises/badges; max of xp/streak; server wins for avatar/display
    name unless guest changed them this session), load into the store, and `PUT`
    the merged result once.
  - While logged in: debounced `PUT` (~800ms) on store changes.
  - Logged out: no network; store is ephemeral (lost on reload — intended nudge).
- Hydration-safe: the store starts empty on both server and client; sync happens
  in an effect after mount. Respect the existing `useHydrated` pattern.

### i18n
- New `auth.*` namespace in `id.ts` + `en.ts` (masuk, daftar, email, password,
  continueWithGoogle/GitHub, logout, lockWallTitle/body/cta, errors). Parallel
  structure, both locales.

### Env & setup
- `.env.example` committed with every required var documented.
- A setup checklist doc (`docs/AUTH_SETUP.md`) and, if useful, a bash wizard via
  the `mattpocock-skills:wizard` approach for the owner's Supabase + OAuth steps,
  including the exact OAuth redirect URIs
  (`/api/auth/callback/google`, `/api/auth/callback/github`) for local + prod.

## Left to the builder

- Exact Better Auth CLI command for the installed version; whether to `migrate`
  directly against Supabase or `generate` + apply SQL in the Supabase SQL editor.
- Precise "auth disabled when unconfigured" implementation.
- The merge function's field-by-field rules (documented above at a high level).
- TopBar account-menu markup within the existing pixel design system.
- Tests: a unit test for the merge function and the gate-index helper; an e2e
  smoke for the login page rendering and a gated lesson showing the wall as a
  guest. (Real OAuth not e2e-tested.)

## Verification / Definition of Done

- `pnpm lint && pnpm typecheck && pnpm test` pass; `pnpm content:check` passes.
- App boots and is fully usable as guest with **no** env vars set.
- With env configured: can register/login (email + Google + GitHub), lesson 4+
  shows the wall as guest and the content once logged in, progress persists
  across reload/devices only when logged in.
- No secrets in the client bundle; no console errors.
- Matches DESIGN.md at 1440/1024/390px; keyboard-usable; copy in Indonesian.
