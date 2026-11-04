-- An explicit founder renewal preserves the invitation ID, recipient and creation date.
begin;
set local lock_timeout='5s';
alter table public.listing_invitations add column if not exists renewed_at timestamptz;
comment on column public.listing_invitations.renewed_at is 'Explicit administrator renewal; expires_at is capped to 14 days from this timestamp by the application.';
notify pgrst, 'reload schema';
commit;
