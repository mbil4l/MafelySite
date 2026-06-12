-- Waitlist signups table
-- Run once against your Supabase project (via dashboard SQL editor or `supabase db push`).
-- Inserts happen ONLY through the Cloudflare Pages Function using the service role key,
-- which bypasses RLS. No anon/authenticated policies are added intentionally.

create table if not exists waitlist_signups (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text default 'landing_page',
  created_at timestamptz not null default now()
);

alter table waitlist_signups enable row level security;

-- No policies: anon/authenticated cannot read or write via PostgREST.
-- The Pages Function uses the service role key (bypasses RLS entirely).
