-- Test accounts: run this once in the Supabase SQL Editor
-- (Dashboard -> SQL Editor -> New query). Adds a "test account" flag to
-- profiles, so test accounts are left out of the admin and impact figures
-- while staying active. Nothing existing is removed. Also in schema.sql,
-- section 6.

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
