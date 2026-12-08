-- App-owned table (not managed by Better Auth). Holds the whole progress blob
-- per user. Run AFTER Better Auth's own tables exist (it creates "user").
create table if not exists user_progress (
  user_id text primary key references "user"(id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
