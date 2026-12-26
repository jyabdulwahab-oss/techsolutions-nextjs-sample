-- Run this in the Supabase SQL editor (free tier is fine).
create table if not exists public.contact_messages (
  id bigint generated always as identity primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.contact_messages enable row level security;
-- No public policies: inserts happen server-side with the service-role key,
-- which bypasses row level security. Do not add a public insert policy
-- unless you switch the API route to the anon key.
