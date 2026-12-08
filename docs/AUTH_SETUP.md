# Setup login (Better Auth + Supabase)

Login is **optional**. With no env vars the app runs guest-only (no accounts,
nothing gated, progress not saved). Fill these in to turn it on.

## 1. Supabase database

1. Create a free project at <https://supabase.com>.
2. Project Settings → **Database** → **Connection string** → **Transaction** pooler
   (port `6543`). Copy it. Append `?sslmode=require`.
3. Put it in `.env` as `DATABASE_URL`.

## 2. Create the tables

Better Auth's own tables (`user`, `session`, `account`, `verification`) plus our
`user_progress` table.

Option A — generate SQL and run it in Supabase (recommended):

```bash
pnpm dlx @better-auth/cli@latest generate   # writes the Better Auth SQL
```

Paste that SQL, then the contents of `db/0001_user_progress.sql`, into the
Supabase **SQL Editor** and run them (Better Auth tables first).

Option B — migrate directly (needs direct DB access from your machine):

```bash
pnpm dlx @better-auth/cli@latest migrate
# then apply db/0001_user_progress.sql in the SQL editor
```

## 3. Auth secret + URL

```bash
# generate a secret (32+ chars)
openssl rand -base64 32
```

In `.env`:

```
BETTER_AUTH_SECRET=<the generated secret>
BETTER_AUTH_URL=http://localhost:3000      # prod: https://your-domain
```

## 4. Google OAuth (optional)

1. Google Cloud Console → **APIs & Services → Credentials → Create OAuth client ID**
   (type: Web application).
2. Authorized redirect URI:
   - Local: `http://localhost:3000/api/auth/callback/google`
   - Prod:  `https://your-domain/api/auth/callback/google`
3. Copy the Client ID / Secret into `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`.

## 5. GitHub OAuth (optional)

1. GitHub → Settings → Developer settings → **OAuth Apps → New OAuth App**.
2. Authorization callback URL:
   - Local: `http://localhost:3000/api/auth/callback/github`
   - Prod:  `https://your-domain/api/auth/callback/github`
3. Copy Client ID / Secret into `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET`.
   (If you use a GitHub *App* instead of an OAuth App, grant it read access to
   email, or login fails with `email_not_found`.)

## 6. Run

```bash
pnpm dev
```

The "Masuk" button appears in the top bar, `/masuk` works, lesson 4+ unlocks
after login, and progress saves to your account. Only the providers whose keys
you set will show on the login page; email + password always works once
`DATABASE_URL` is set.

## On Vercel

Add the same env vars in the project's **Settings → Environment Variables**, set
`BETTER_AUTH_URL` to the production URL, and add the production redirect URIs to
the Google/GitHub apps.
