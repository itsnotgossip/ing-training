-- Safe Salon Initiative requests: run this once in the Supabase SQL Editor
-- (Dashboard -> SQL Editor -> New query). It only adds a new table; nothing
-- existing is changed. The same SQL is in schema.sql, section 5.

create table public.safe_salon_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  -- Where the team replies.
  email text not null default '',
  -- Each option is separate.
  sticker_pack boolean not null default false,
  postal_address text not null default '',
  wall boolean not null default false,
  wall_name text not null default '',
  wall_town text not null default '',
  wall_link text not null default '',
  wall_quote text not null default '',
  social boolean not null default false,
  social_handle text not null default ''
);

alter table public.safe_salon_requests enable row level security;

grant select, insert on public.safe_salon_requests to authenticated;

-- People add their own requests and see only their own; admins see all.
-- Nobody can edit or delete a request through the website.
create policy "own safe salon insert" on public.safe_salon_requests
  for insert with check (auth.uid() = user_id);

create policy "own safe salon select" on public.safe_salon_requests
  for select using (auth.uid() = user_id or public.is_admin());
