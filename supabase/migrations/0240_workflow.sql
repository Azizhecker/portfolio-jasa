begin;
create table if not exists public.finance_ledger(payment_id uuid primary key, amount bigint not null, payment_type text not null, status text not null, payment_date date not null, order_label text not null);
alter table public.finance_ledger enable row level security;
create policy ledger_admin_read on public.finance_ledger for select to authenticated using(public.is_admin());
revoke all on public.finance_ledger from anon,authenticated;
grant select on public.finance_ledger to authenticated;
insert into public.finance_ledger select p.id,p.amount,p.payment_type,p.status,p.payment_date,o.service_title||' #'||o.order_number from public.payments p join public.orders o on o.id=p.order_id on conflict(payment_id) do nothing;
create or replace function public.abe_sync_ledger() returns trigger language plpgsql security definer set search_path='' as $$ begin
 insert into public.finance_ledger select new.id,new.amount,new.payment_type,new.status,new.payment_date,o.service_title||' #'||o.order_number from public.orders o where o.id=new.order_id on conflict(payment_id) do update set amount=excluded.amount,payment_type=excluded.payment_type,status=excluded.status,payment_date=excluded.payment_date,order_label=excluded.order_label; return new; end $$;
create trigger abe_sync_ledger after insert or update on public.payments for each row execute function public.abe_sync_ledger();
create table public.admin_notifications(id uuid primary key default gen_random_uuid(),kind text not null,message text not null,created_at timestamptz not null default now());
create table public.admin_notification_reads(notification_id uuid references public.admin_notifications(id) on delete cascade,admin_id uuid references auth.users(id) on delete cascade,primary key(notification_id,admin_id));
alter table public.admin_notifications enable row level security;
alter table public.admin_notification_reads enable row level security;
create policy notification_read on public.admin_notifications for select to authenticated using(public.is_admin());
create policy own_reads on public.admin_notification_reads for all to authenticated using(public.is_admin() and admin_id=auth.uid()) with check(public.is_admin() and admin_id=auth.uid());
revoke all on public.admin_notifications,public.admin_notification_reads from anon,authenticated;
grant select on public.admin_notifications to authenticated;
grant select,insert,update on public.admin_notification_reads to authenticated;
create function public.abe_notify() returns trigger language plpgsql security definer set search_path='' as $$ declare label text; begin
 if tg_table_name='orders' then label:=new.service_title||' #'||new.order_number; else select service_title||' #'||order_number into label from public.orders where id=new.order_id; end if;
 insert into public.admin_notifications(kind,message) values(tg_table_name,case tg_table_name when 'orders' then 'Pesanan baru: ' when 'payments' then 'Pembayaran baru: ' else 'Revisi baru: ' end||label); return new; end $$;
create trigger abe_notify_order after insert on public.orders for each row execute function public.abe_notify();
create trigger abe_notify_payment after insert on public.payments for each row execute function public.abe_notify();
create trigger abe_notify_revision after insert on public.revision_requests for each row execute function public.abe_notify();
create table public.abe_cleanup_queue(bucket text not null,path text not null,primary key(bucket,path));
alter table public.abe_cleanup_queue enable row level security;
revoke all on public.abe_cleanup_queue from anon,authenticated;
grant all on public.abe_cleanup_queue to service_role;
create function public.abe_delete_operational(p_table text,p_id uuid) returns void language plpgsql security definer set search_path='' as $$ declare oid uuid; begin
 if not coalesce(public.is_admin(),false) then raise exception 'Forbidden'; end if;
 if p_table not in ('orders','customers') then raise exception 'Invalid table'; end if;
 if p_table='customers' then perform 1 from public.customers where id=p_id for update; end if;
 for oid in select id from public.orders where (p_table='orders' and id=p_id) or (p_table='customers' and customer_id=p_id) for update loop
 insert into public.abe_cleanup_queue select 'payment-proofs',proof_path from public.payments where order_id=oid and proof_path is not null on conflict do nothing;
 insert into public.abe_cleanup_queue select 'project-deliverables',path from public.project_files where order_id=oid on conflict do nothing;
 delete from public.revision_requests where order_id=oid;
 delete from public.project_files where order_id=oid;
 delete from public.payments where order_id=oid;
 delete from public.orders where id=oid;
 end loop;
 if p_table='customers' then delete from public.customers where id=p_id; end if;
end $$;
revoke all on function public.abe_delete_operational(text,uuid) from public,anon;
grant execute on function public.abe_delete_operational(text,uuid) to authenticated;
alter table public.services add column if not exists delivery_method text not null default 'whatsapp' check(delivery_method in ('download','whatsapp'));
update public.services set delivery_method='download' where slug in ('desain-poster','desain-logo','desain-cv');
commit;
