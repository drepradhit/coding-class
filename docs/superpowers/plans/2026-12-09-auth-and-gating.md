# Optional Login, Lesson Gating & Saved Progress — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add optional accounts (Better Auth) so guests can use the first 3 lessons of each course, latihan, and the playground freely, while login unlocks the rest and saves progress to Supabase Postgres.

**Architecture:** Better Auth with a raw `pg` Pool against Supabase Postgres (built-in Kysely adapter, no ORM). Auth route at `app/api/auth/[...all]`. Lessons gate their body server-side via the session. Progress drops localStorage persistence: in-memory for guests, synced to a single `user_progress` JSONB row when logged in.

**Tech Stack:** Next.js App Router, TypeScript strict, `better-auth`, `pg`, Supabase Postgres, Zustand, Zod, Tailwind v4, motion/react.

**Spec:** `docs/superpowers/specs/2026-12-08-auth-and-gating-design.md`

## Global Constraints

- No AI SDKs. Free tier only: Vercel Hobby + Supabase free.
- UI copy in Indonesian ("kamu"); code, identifiers, comments in English.
- No new deps beyond `better-auth` and `pg` (+ `@types/pg` dev).
- App MUST boot and run fully as guest with NO env vars set (auth disabled).
- No DB connection string or secrets in the client bundle.
- Follow DESIGN.md pixel-RPG theme; tokens from globals.css, no hardcoded hex.
- `FREE_LESSONS = 3` lives in one module and gates lesson index ≥ 3 (0-based).
- Run under nvm: `export PATH="$HOME/.nvm/versions/node/v22.23.5/bin:$PATH"; corepack pnpm <cmd>`.

## Review Focus

- **Store PUT while logged out** → `/api/progress` PUT must return 403 and persist nothing (Task 3 test).
- **Corrupt/partial server blob** → `GET /api/progress` returning malformed JSON must `sanitizeProgress` to empty, not crash (Task 3 test).
- **Merge of guest + server progress** → union of completed lessons/exercises/badges, max of xp/streak; no data loss either direction (Task 3 test).
- **Gated lesson content never reaches guest HTML** → lesson index ≥ 3 without session renders the wall, and the MDX body is absent from the response (Task 4 test).
- **Missing env vars** → importing the auth module and rendering any page must not throw (Task 1 test).

---

## Task 1: Better Auth server, client, route, DB migration, env

**Files:**
- Create: `src/lib/auth/auth.ts` (server instance, lazy + env-guarded)
- Create: `src/lib/auth/client.ts` (`createAuthClient`, exports)
- Create: `src/app/api/auth/[...all]/route.ts` (`toNextJsHandler`)
- Create: `db/0001_user_progress.sql` (app table)
- Create: `.env.example`
- Modify: `package.json` (add `better-auth`, `pg`, `@types/pg`)
- Test: `src/lib/auth/auth.test.ts`

**Interfaces:**
- Produces: `auth` (Better Auth server instance or a disabled stub), `authConfigured(): boolean` from `auth.ts`; `signIn, signUp, signOut, useSession` from `client.ts`.

- [ ] **Step 1: Write the failing test** in `src/lib/auth/auth.test.ts`

```ts
// With no DATABASE_URL / secrets in env, importing must not throw and auth is "not configured".
test("auth module imports without env and reports unconfigured", async () => {
  const mod = await import("./auth");
  expect(mod.authConfigured()).toBe(false);
  expect(mod.auth).toBeDefined();
});
```

- [ ] **Step 2: Run test, verify it fails** — `corepack pnpm test src/lib/auth/auth.test.ts` → FAIL (module missing).

- [ ] **Step 3: Install deps** — `corepack pnpm add better-auth pg` and `corepack pnpm add -D @types/pg`.

- [ ] **Step 4: Implement `auth.ts`**
  - `authConfigured(): boolean` → `!!process.env.DATABASE_URL`.
  - When configured: `betterAuth({ database: new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } }), baseURL: process.env.BETTER_AUTH_URL, emailAndPassword: { enabled: true }, socialProviders: {...only providers whose id+secret envs are both set...}, plugins: [nextCookies()] })`.
  - When not configured: export a minimal stub whose `api.getSession` resolves `null` so callers work (type via `typeof betterAuth` return or a narrow hand-written interface — implementer's call). Must not construct a Pool.
  - `nextCookies` imported from `better-auth/next-js`.

- [ ] **Step 5: Implement `client.ts`** — `createAuthClient()` from `better-auth/react`; `export const { signIn, signUp, signOut, useSession } = createAuthClient()`.

- [ ] **Step 6: Implement route** — `export const { GET, POST } = toNextJsHandler(auth)` (from `better-auth/next-js`). When unconfigured, the stub still yields handlers that 404/return a clear JSON error (implementer's call; must not throw at import).

- [ ] **Step 7: Write `db/0001_user_progress.sql`** — the `user_progress` table from the spec (user_id text PK → `"user"(id)` on delete cascade, `data jsonb default '{}'`, `updated_at timestamptz default now()`).

- [ ] **Step 8: Write `.env.example`** — `DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID/SECRET`, `GITHUB_CLIENT_ID/SECRET`, each with a one-line comment.

- [ ] **Step 9: Run test + typecheck + lint** — test PASS; `corepack pnpm typecheck && corepack pnpm lint` clean.

- [ ] **Step 10: Commit** — `feat(auth): better-auth server, client, route and db migration`.

---

## Task 2: `/masuk` login + register page and TopBar account menu

**Files:**
- Create: `src/app/(app)/masuk/page.tsx` (or `(marketing)` — implementer picks the group that renders without the app rail; default `(app)`)
- Create: `src/components/auth/AuthCard.tsx` (client: tabs, fields, social buttons)
- Create: `src/components/auth/AccountMenu.tsx` (client: login button / avatar+logout)
- Modify: `src/components/shell/TopBar.tsx` (add `<AccountMenu />` before the avatar link)
- Test: `e2e/auth.spec.ts` (Playwright smoke)

**Interfaces:**
- Consumes: `signIn, signUp, signOut, useSession` (Task 1).
- Produces: `/masuk` route; `AccountMenu` component.

- [ ] **Step 1: Build `AuthCard`** — pixel card, tabs **Masuk/Daftar** (active = sun), per the approved layout in the spec. Masuk: Email + Password (show/hide). Daftar: + Nama field; button "Daftar". Divider "atau", then Google + GitHub buttons calling `signIn.social({ provider })`. On submit call `signUp.email` / `signIn.email`; on success redirect to `?next=` or `/dashboard`. Render social buttons only when that provider is enabled — pass an `enabled` prop array from the server page (reads which provider envs are set). Show `{ error }` messages via the existing toast/`Input` error style. All copy from `m.auth.*`.
- [ ] **Step 2: Build `/masuk` page** — server component: sky-gradient stage + clouds + dirt/grass (reuse existing utilities), Buddy NPC greeting, `<AuthCard enabled={...} />`. Compute `enabled` from env server-side.
- [ ] **Step 3: Build `AccountMenu`** — `useSession()`; logged out → "Masuk" pixel button linking `/masuk?next=<current>`; logged in → name + "Keluar" calling `signOut()`. Hidden entirely when `!authConfigured` (pass a prop from TopBar).
- [ ] **Step 4: Wire into TopBar** — render `<AccountMenu configured={authConfigured()} />`.
- [ ] **Step 5: Playwright smoke** `e2e/auth.spec.ts` — visit `/masuk`, assert the "Masuk" heading/tabs render and email+password inputs exist; switching to "Daftar" reveals a Nama field. (No real OAuth.)
- [ ] **Step 6: Verify** — `corepack pnpm typecheck && corepack pnpm lint`; `corepack pnpm test:e2e e2e/auth.spec.ts` PASS; `/masuk` returns 200 via curl.
- [ ] **Step 7: Commit** — `feat(auth): masuk page and topbar account menu`.

---

## Task 3: Progress sync — in-memory store + `/api/progress` + merge

**Files:**
- Modify: `src/lib/progress/store.ts` (remove `persist`; in-memory store; new hydration signal)
- Create: `src/lib/progress/merge.ts` (`mergeProgress(a, b)`)
- Create: `src/lib/progress/merge.test.ts`
- Create: `src/app/api/progress/route.ts` (GET/PUT)
- Create: `src/components/progress/ProgressSync.tsx` (replaces ProgressHydrator)
- Modify: `src/app/layout.tsx` (swap `<ProgressHydrator>` → `<ProgressSync>`)
- Delete: `src/components/progress/ProgressHydrator.tsx`
- Test: `src/app/api/progress/route.test.ts` (or a unit test of the handler logic)

**Interfaces:**
- Consumes: `auth` (Task 1), `Progress`, `sanitizeProgress`, `emptyProgress`, `useProgress` (store).
- Produces: `mergeProgress(a: Progress, b: Progress): Progress`; `GET/PUT /api/progress`; `useHydrated()` kept with the same signature (now backed by a module boolean).

- [ ] **Step 1: Write `merge.test.ts`**

```ts
test("mergeProgress unions records and takes the max of counters", () => {
  const a = { ...emptyProgress(), xp: 50, completedLessons: { "html/intro": "t1" }, badges: ["hello-world"] };
  const b = { ...emptyProgress(), xp: 30, completedLessons: { "css/box": "t2" }, badges: ["latihan-pertama"] };
  const m = mergeProgress(a, b);
  expect(m.xp).toBe(50);
  expect(Object.keys(m.completedLessons).sort()).toEqual(["css/box", "html/intro"]);
  expect(m.badges.sort()).toEqual(["hello-world", "latihan-pertama"]);
});

test("mergeProgress keeps best streak and non-empty displayName/avatar", () => {
  const a = { ...emptyProgress(), streak: { current: 3, best: 5, lastActiveDate: "2026-12-01" }, displayName: "Andre" };
  const b = { ...emptyProgress(), streak: { current: 1, best: 2, lastActiveDate: "2026-12-09" } };
  const m = mergeProgress(a, b);
  expect(m.streak.best).toBe(5);
  expect(m.displayName).toBe("Andre");
});
```

- [ ] **Step 2: Run test, verify it fails** — `corepack pnpm test src/lib/progress/merge.test.ts` → FAIL.
- [ ] **Step 3: Implement `mergeProgress`** — union `completedLessons`, `exercises`, `bosses`, `roadmaps` (prefer the "passed"/earlier-at entry per key for exercises; implementer's call per key), union `badges` and `bookmarks`, `xp`/`streak.best` take max, `streak.current` + `lastVisited` take the more-recent `at`, `displayName`/non-default `avatar` prefer the non-empty/changed side. Return a `sanitizeProgress`-valid object.
- [ ] **Step 4: Rework `store.ts`** — remove `persist`, `createJSONStorage`, `safeStorage`. Store = `create<Progress & Actions>()((set, get) => {...same actions...})`. Replace `useHydrated` with a module-level `let hydrated=false` + listener set + `markHydrated()` exported; `useHydrated()` uses `useSyncExternalStore` over that. Keep `sanitizeProgress`, `emptyProgress`, `Progress` exports unchanged.
- [ ] **Step 5: Write `route.test.ts`** — handler logic: PUT with no session → 403; GET with no session → 403 (or `{}` — pick 403 per Review Focus) ; GET with a session returns `sanitizeProgress(row.data)`; GET with a corrupt row returns empty progress shape. Mock `auth.api.getSession` and the pg query (implementer injects a query fn or mocks the module).
- [ ] **Step 6: Implement `/api/progress/route.ts`** — `GET`/`PUT`; read session via `auth.api.getSession({ headers })`; 403 when absent; `PUT` upserts `user_progress(user_id,data)` with the posted blob (validate with `sanitizeProgress` before writing); `GET` selects and returns `sanitizeProgress(data)`. Use the shared `pg` Pool (export it from `auth.ts` or a `db.ts` — implementer's call).
- [ ] **Step 7: Implement `ProgressSync.tsx`** — `"use client"`. Uses `useSession()`. On session present (and once): `GET /api/progress` → `mergeProgress(serverData, useProgress.getState())` → `useProgress.setState(merged)` → one `PUT` of merged; then `markHydrated()`. On no session: `markHydrated()` immediately (store stays empty/in-memory). While session present: subscribe to store changes, debounced (~800ms) `PUT` of current state. Guard all network behind `configured` prop.
- [ ] **Step 8: Swap in `layout.tsx`** — replace `<ProgressHydrator>` with `<ProgressSync configured={authConfigured()} />`; delete the old file.
- [ ] **Step 9: Verify** — `corepack pnpm test` (merge + route) PASS; `corepack pnpm typecheck && corepack pnpm lint` clean; app boots as guest (curl `/dashboard` 200, no console error).
- [ ] **Step 10: Commit** — `feat(progress): server-synced progress for logged-in users, in-memory for guests`.

---

## Task 4: Lesson gating

**Files:**
- Create: `src/lib/auth/gate.ts` (`FREE_LESSONS`, `isLessonGated(index)`)
- Create: `src/components/lesson/LessonLockWall.tsx`
- Create: `src/lib/auth/gate.test.ts`
- Modify: `src/app/(app)/belajar/[track]/[...lesson]/page.tsx` (gate the body)
- Modify: `src/components/lesson/LessonSidebar.tsx` (lock badge on gated lessons for guests)

**Interfaces:**
- Consumes: `auth` (Task 1); `trackLessons`, `lessonId` (content); `trackIds.indexOf(id)` already computed in the lesson page.
- Produces: `FREE_LESSONS: number`, `isLessonGated(index: number): boolean`.

- [ ] **Step 1: Write `gate.test.ts`**

```ts
test("first FREE_LESSONS lessons are open, the rest gated", () => {
  expect(FREE_LESSONS).toBe(3);
  expect(isLessonGated(0)).toBe(false);
  expect(isLessonGated(2)).toBe(false);
  expect(isLessonGated(3)).toBe(true);
});
```

- [ ] **Step 2: Run test, verify it fails** → FAIL.
- [ ] **Step 3: Implement `gate.ts`** — `export const FREE_LESSONS = 3; export const isLessonGated = (i: number) => i >= FREE_LESSONS;`.
- [ ] **Step 4: Build `LessonLockWall`** — pixel panel "🔒 Lanjut belajar?" + short teaser + "Masuk / Daftar" CTA linking `/masuk?next=<lessonUrl>`. Copy from `m.auth.lock*`. Buddy optional.
- [ ] **Step 5: Gate the lesson page** — in `LessonPage`, compute `const index = trackIds.indexOf(id)`. Get `const session = authConfigured() ? await auth.api.getSession({ headers: await headers() }) : null;`. If `isLessonGated(index) && !session` → render the title/breadcrumb/HUD as now but replace `<MDXContent>` (and its exercises) with `<LessonLockWall href={lessonUrl(lesson)} />`. Keep static params; this page becomes dynamic when it reads the session (acceptable per spec).
- [ ] **Step 6: Nav lock badges** — `LessonSidebar` marks lessons with index ≥ `FREE_LESSONS` with a small lock for guests. Needs to know login state + per-lesson index; pass a `gatedFrom={FREE_LESSONS}` prop and a `loggedIn` prop (from the page/session). Hide badges when `loggedIn` or `!authConfigured`.
- [ ] **Step 7: Write/extend Playwright** — guest visiting a 4th lesson sees the lock wall and NOT the lesson body text; assert the gated body content is absent in the DOM.
- [ ] **Step 8: Verify** — unit + e2e PASS; `typecheck && lint` clean; curl a gated lesson as guest returns the wall (no body), a free lesson returns body.
- [ ] **Step 9: Commit** — `feat(lesson): gate lesson 4+ behind login for guests`.

---

## Task 5: i18n, setup docs, `.env.example` polish, final verification

**Files:**
- Modify: `src/lib/i18n/id.ts`, `src/lib/i18n/en.ts` (add `auth.*` namespace)
- Create: `docs/AUTH_SETUP.md` (Supabase + Google + GitHub + env checklist)
- Modify: `CLAUDE.md` stack line + docs refs if needed (note auth stack)

**Interfaces:**
- Consumes: all prior tasks' user-facing strings.
- Produces: `m.auth.*` in both locales (masuk, daftar, nama, email, password, show/hide, continueWithGoogle, continueWithGithub, logout, orDivider, lockTitle, lockBody, lockCta, errors.*).

- [ ] **Step 1: Add `auth.*` to `id.ts` and `en.ts`** — parallel keys both locales; ID uses "kamu".
- [ ] **Step 2: Write `docs/AUTH_SETUP.md`** — step-by-step: create Supabase project → copy pooled connection string (port 6543, add `?sslmode=require`) → run the Better Auth migrate (verify exact CLI for installed version) and apply `db/0001_user_progress.sql` in the Supabase SQL editor → create Google OAuth app (redirect `…/api/auth/callback/google`) → GitHub OAuth app (redirect `…/api/auth/callback/github`, grant email read) → fill `.env`. Include local + prod redirect URIs.
- [ ] **Step 3: Full verification** — `corepack pnpm lint && corepack pnpm typecheck && corepack pnpm test && corepack pnpm content:check` all pass; `corepack pnpm build` succeeds; app boots guest with no env. Spot-check `/masuk`, a free lesson, a gated lesson (guest), 390/1024/1440px.
- [ ] **Step 4: Commit** — `feat(auth): i18n strings and setup documentation`.

---

## Self-review notes

- **Spec coverage:** auth wiring (T1), /masuk + account menu (T2), progress sync incl. "only when logged in" + merge (T3), gating 3-free (T4), i18n + setup + "boots without env" (T1/T3/T5). All spec sections mapped.
- **Review Focus:** PUT-logged-out 403 (T3-S5), corrupt blob (T3-S5), merge (T3-S1), gated content absent from HTML (T4-S7), missing env no-throw (T1-S1). Each pinned to a task test.
- **Types:** `Progress`, `sanitizeProgress`, `emptyProgress`, `useHydrated` signatures preserved across T3; `authConfigured()` used in T1/T2/T3/T4; `FREE_LESSONS`/`isLessonGated` consistent T4.
