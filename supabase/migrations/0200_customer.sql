begin;
alter table public.customers add column if not exists auth_user_id uuid references auth.users(id) on delete set null;
create unique index if not exists abe_customer_user on public.customers(auth_user_id) where auth_user_id is not null;
alter table public.orders add column if not exists request_id uuid;
create unique index if not exists abe_order_request on public.orders(request_id);
create policy "Customer own orders" on public.orders for select to authenticated using(exists(select 1 from public.customers c where c.id=customer_id and c.auth_user_id=auth.uid()));
create policy "Customer own profile" on public.customers for select to authenticated using(auth_user_id=auth.uid());
create policy "Customer own payments" on public.payments for select to authenticated using(exists(select 1 from public.orders o join public.customers c on c.id=o.customer_id where o.id=order_id and c.auth_user_id=auth.uid()));
-- Payment proof access is restricted to the server and administrators.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('payment-proofs','payment-proofs',false,5242880,array['image/jpeg','image/png','application/pdf']) on conflict(id) do nothing;
create policy "Admin payment proofs" on storage.objects for select to authenticated using(bucket_id='payment-proofs' and public.is_admin());
alter table public.payments add column if not exists proof_path text;
create or replace function public.abe_customer_order(p_user uuid,p_request uuid,p_slug text,p_package text,p_price bigint,p_name text,p_phone text,p_email text,p_description text,p_deadline date) returns bigint language plpgsql security invoker set search_path=public as $$
declare s public.services%rowtype; p public.service_packages%rowtype; c uuid; n bigint;
begin
 perform pg_advisory_xact_lock(hashtextextended(p_user::text,0));
 select o.order_number into n from public.orders o join public.customers cu on cu.id=o.customer_id where o.request_id=p_request and cu.auth_user_id=p_user;
 if found then return n; end if;
 select * into s from public.services where slug=p_slug and is_active for share;
 if not found then raise exception 'Layanan tidak tersedia'; end if;
 select * into p from public.service_packages where id=p_package and service_id=s.id and is_active for share;
 if not found or p.price<>p_price then raise exception 'Harga atau paket berubah'; end if;
 insert into public.customers(auth_user_id,full_name,phone,email) values(p_user,p_name,p_phone,p_email) on conflict(auth_user_id) where auth_user_id is not null do update set full_name=excluded.full_name,phone=excluded.phone,email=excluded.email returning id into c;
 insert into public.orders(customer_id,request_id,service_id,package_id,service_title,package_title,project_title,description,total_price,deadline) values(c,p_request,s.id,p.id,s.title,p.title,p.title,p_description,p.price,p_deadline) returning order_number into n;
 return n;
end; $$;
revoke all on function public.abe_customer_order(uuid,uuid,text,text,bigint,text,text,text,text,date) from public,anon,authenticated;
grant execute on function public.abe_customer_order(uuid,uuid,text,text,bigint,text,text,text,text,date) to service_role;
commit;
