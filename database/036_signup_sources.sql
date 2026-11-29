begin;
alter table public.users add column if not exists signup_source text;
create or replace view public.signup_source_counts with (security_invoker = true) as
select coalesce(signup_source, 'Unknown') as source, count(*) as signups
from public.users
where created_at >= now() - interval '30 days' and account_status <> 'deleted'
group by 1;
revoke all on public.signup_source_counts from public, anon, authenticated;
grant select on public.signup_source_counts to service_role;

create or replace function public.clear_deleted_signup_source() returns trigger
language plpgsql as $$
begin
  new.signup_source := null;
  return new;
end;
$$;
drop trigger if exists clear_deleted_signup_source on public.users;
create trigger clear_deleted_signup_source before update of account_status on public.users
for each row when (new.account_status = 'deleted') execute function public.clear_deleted_signup_source();
commit;
