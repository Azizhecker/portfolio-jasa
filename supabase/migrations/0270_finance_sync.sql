begin;
-- Remove only ledger entries whose source payment no longer exists.
delete from public.finance_ledger l where not exists (select 1 from public.payments p where p.id=l.payment_id);
create or replace function public.abe_delete_ledger() returns trigger language plpgsql security definer set search_path='' as $$ begin delete from public.finance_ledger where payment_id=old.id; return old; end $$;
drop trigger if exists abe_delete_ledger on public.payments;
create trigger abe_delete_ledger after delete on public.payments for each row execute function public.abe_delete_ledger();
commit;
