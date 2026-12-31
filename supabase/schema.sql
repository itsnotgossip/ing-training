-- It's Not Gossip Training: database schema
-- Run this once in the Supabase SQL Editor (Dashboard -> SQL Editor -> New query).

-- ============================================================
-- 1. Profiles: one row per user, created automatically on signup
-- ============================================================
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  salon_name text not null default '',
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into public.profiles (id, full_name, salon_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'salon_name', '')
  );
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper used by admin policies. SECURITY DEFINER so it can read
-- profiles without tripping over row level security.
create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = ''
stable
as $$
  select coalesce(
    (select is_admin from public.profiles where id = auth.uid()),
    false
  );
$$;

-- ============================================================
-- 2. Module progress: one row per user per module
-- ============================================================
create table public.module_progress (
  user_id uuid not null references auth.users (id) on delete cascade,
  module_slug text not null,
  current_step integer not null default 0,
  answers jsonb not null default '{}'::jsonb,
  started_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  completed_at timestamptz,
  primary key (user_id, module_slug)
);

-- ============================================================
-- 3. Survey responses: pre and post training self-assessment
-- ============================================================
create table public.survey_responses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  module_slug text not null,
  phase text not null check (phase in ('pre', 'post')),
  answers jsonb not null,
  created_at timestamptz not null default now(),
  unique (user_id, module_slug, phase)
);

-- ============================================================
-- 4. Row level security
-- ============================================================
alter table public.profiles enable row level security;
alter table public.module_progress enable row level security;
alter table public.survey_responses enable row level security;

-- Base table privileges for logged-in users. Row Level Security (below)
-- then restricts access to each user's own rows. Both are required: grants
-- open the table, policies filter the rows. We do NOT rely on Supabase's
-- default privileges here, so setup is the same on every project.
grant usage on schema public to authenticated, anon;
grant select on public.profiles to authenticated;
grant update (full_name, salon_name) on public.profiles to authenticated;
grant select, insert, update on public.module_progress to authenticated;
grant select, insert, update on public.survey_responses to authenticated;

-- Profiles: users see and edit their own; admins can see everyone.
create policy "own profile select" on public.profiles
  for select using (auth.uid() = id or public.is_admin());

create policy "own profile update" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Note: only full_name and salon_name were granted as updatable above, so
-- users cannot grant themselves admin even though the update policy exists.

-- Module progress: users manage their own; admins can read all.
create policy "own progress select" on public.module_progress
  for select using (auth.uid() = user_id or public.is_admin());

create policy "own progress insert" on public.module_progress
  for insert with check (auth.uid() = user_id);

create policy "own progress update" on public.module_progress
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- Survey responses: users write their own; admins can read all.
create policy "own survey select" on public.survey_responses
  for select using (auth.uid() = user_id or public.is_admin());

create policy "own survey insert" on public.survey_responses
  for insert with check (auth.uid() = user_id);

create policy "own survey update" on public.survey_responses
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- ============================================================
-- 5. Safe Salon Initiative requests (also in safe-salon.sql)
-- ============================================================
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

-- ============================================================
-- 6. Test accounts (also in test-accounts.sql)
-- ============================================================
alter table public.profiles
  add column if not exists is_test boolean not null default false;

-- Only admins can mark or unmark a test account. Users still cannot change
-- this flag themselves: they may only update their name and salon.
create or replace function public.set_test_account(target uuid, value boolean)
returns void
language plpgsql
security definer set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Only admins can mark test accounts';
  end if;
  update public.profiles set is_test = value where id = target;
end;
$$;

revoke execute on function public.set_test_account(uuid, boolean) from public, anon;
grant execute on function public.set_test_account(uuid, boolean) to authenticated;

-- ============================================================
-- 7. Impact figures (also in impact-figures.sql)
-- ============================================================
create or replace function public.impact_figures(module_slugs text[])
returns json
language sql
security definer set search_path = ''
stable
as $$
  with real_people as (
    select id, salon_name, created_at
    from public.profiles
    where not is_test
  ),
  runs as (
    select mp.user_id, mp.started_at, mp.completed_at
    from public.module_progress mp
    join real_people p on p.id = mp.user_id
    where mp.module_slug = any (module_slugs)
  ),
  answers as (
    select sr.user_id, sr.phase, sr.answers
    from public.survey_responses sr
    join real_people p on p.id = sr.user_id
    where sr.module_slug = any (module_slugs)
  ),
  -- Only people who answered both before and after, so the comparison is fair.
  both_phases as (
    select pre.user_id, pre.answers as pre, post.answers as post
    from answers pre
    join answers post on post.user_id = pre.user_id and post.phase = 'post'
    where pre.phase = 'pre'
  ),
  questions as (
    select distinct jsonb_object_keys(pre) as id from both_phases
  )
  select json_build_object(
    'registered', (select count(*) from real_people),
    'started', (select count(distinct user_id) from runs),
    'completed', (select count(distinct user_id) from runs where completed_at is not null),
    'salons', (
      select count(distinct lower(trim(salon_name)))
      from real_people where trim(salon_name) <> ''
    ),
    'median_minutes', (
      select percentile_cont(0.5) within group (order by mins)
      from (
        select extract(epoch from (completed_at - started_at)) / 60 as mins
        from runs where completed_at is not null
      ) d
      where mins > 0 and mins < 60 * 24
    ),
    'signups', coalesce((
      select json_agg(json_build_object('month', month, 'signups', n) order by month)
      from (
        select to_char(created_at, 'YYYY-MM') as month, count(*) as n
        from real_people group by 1
      ) m
    ), '[]'::json),
    'uplift', coalesce((
      select json_agg(json_build_object(
        'id', q.id,
        'before', (select avg((b.pre ->> q.id)::numeric) from both_phases b where jsonb_typeof(b.pre -> q.id) = 'number'),
        'after', (select avg((b.post ->> q.id)::numeric) from both_phases b where jsonb_typeof(b.post -> q.id) = 'number')
      ))
      from questions q
    ), '[]'::json),
    'uplift_sample', (select count(*) from both_phases)
  );
$$;

revoke execute on function public.impact_figures(text[]) from public;
grant execute on function public.impact_figures(text[]) to anon, authenticated;
