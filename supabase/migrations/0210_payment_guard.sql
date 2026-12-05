begin;
create or replace function public.abe_submit_proof(p_user uuid,p_order uuid,p_amount bigint,p_method text,p_type text,p_path text,p_label text) returns void language plpgsql security invoker set search_path=public as $$
declare o public.orders%rowtype; paid bigint; pending bigint;
begin
select orders.* into o from orders join customers c on c.id=orders.customer_id where orders.id=p_order and c.auth_user_id=p_user for update of orders;
if not found or o.status='cancelled' then raise exception 'Pesanan tidak tersedia'; end if;
select coalesce(sum(case when payment_type='refund' then -amount else amount end) filter(where status='verified'),0),coalesce(sum(amount) filter(where status='pending' and payment_type<>'refund'),0) into paid,pending from payments where order_id=p_order;
if p_amount<=0 or p_amount>o.total_price-paid-pending then raise exception 'Nominal melebihi sisa tagihan'; end if;
if p_type not in ('down_payment','final_payment') then raise exception 'Jenis tidak valid'; end if;
insert into payments(order_id,amount,payment_method,payment_type,status,proof_path,notes) values(p_order,p_amount,p_method,p_type,'pending',p_path,p_label);
end; $$;
revoke all on function public.abe_submit_proof(uuid,uuid,bigint,text,text,text,text) from public,anon,authenticated;
grant execute on function public.abe_submit_proof(uuid,uuid,bigint,text,text,text,text) to service_role;
commit;
