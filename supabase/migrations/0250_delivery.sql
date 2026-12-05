begin;
create or replace function public.abe_complete_project(p_order uuid) returns void language plpgsql security definer set search_path='' as $$
declare o public.orders%rowtype; paid numeric; method text;
begin
 if not coalesce(public.is_admin(),false) then raise exception 'Forbidden'; end if;
 select * into o from public.orders where id=p_order for update;
 if not found or o.status='cancelled' then raise exception 'Invalid order'; end if;
 select delivery_method into method from public.services where id=o.service_id;
 select coalesce(sum(case when payment_type='refund' then -amount else amount end),0) into paid from public.payments where order_id=p_order and status='verified';
 if paid<o.total_price then raise exception 'Belum lunas'; end if;
 if method is distinct from 'whatsapp' and not exists(select 1 from public.project_files where order_id=p_order and kind='final') then raise exception 'File final belum tersedia'; end if;
 update public.orders set status='completed',progress=100,completed_at=coalesce(completed_at,now()) where id=p_order;
end; $$;
revoke all on function public.abe_complete_project(uuid) from public,anon;
grant execute on function public.abe_complete_project(uuid) to authenticated;
commit;
