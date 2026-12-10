begin;
-- Only verified receipts start work; never reset an existing work stage.
create or replace function public.abe_start_paid_order() returns trigger
language plpgsql security definer set search_path='' as $$
begin
 if new.status='verified' and new.payment_type<>'refund' and new.amount>0 then
  update public.orders set status='in_progress', progress=greatest(coalesce(progress,0),10)
  where id=new.order_id and status in ('pending','consultation','waiting_payment');
 end if;
 return new;
end; $$;
revoke all on function public.abe_start_paid_order() from public,anon,authenticated;
drop trigger if exists abe_start_paid_order on public.payments;
create trigger abe_start_paid_order after insert or update on public.payments
for each row execute function public.abe_start_paid_order();
update public.orders o set status='in_progress',progress=greatest(coalesce(o.progress,0),10)
where o.status in ('pending','consultation','waiting_payment') and
(select coalesce(sum(case when p.payment_type='refund' then -p.amount else p.amount end),0) from public.payments p where p.order_id=o.id and p.status='verified')>0;
commit;
