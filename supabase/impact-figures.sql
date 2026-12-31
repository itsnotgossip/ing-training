-- Impact figures: run this once in the Supabase SQL Editor
-- (Dashboard -> SQL Editor -> New query). Run test-accounts.sql first.
--
-- Works out the Impact page's figures inside the database, so they are the
-- same for everyone who views the page (not only admins). It returns totals
-- and averages only, never names, salons, emails or anyone's answers, and it
-- leaves out test accounts. Also in schema.sql, section 7.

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
