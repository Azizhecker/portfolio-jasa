begin;
-- Existing schema must match the supplied database. Preserve all existing rows.
create table if not exists public.site_settings(id integer primary key check(id=1), tagline text not null, whatsapp text, email text, location text not null);
alter table public.site_settings enable row level security;
drop policy if exists "Public settings" on public.site_settings;
create policy "Public settings" on public.site_settings for select to anon,authenticated using(true);
drop policy if exists "Admin settings" on public.site_settings;
create policy "Admin settings" on public.site_settings for all to authenticated using(public.is_admin()) with check(public.is_admin());
grant select on public.site_settings to anon,authenticated;
grant insert,update,delete on public.site_settings to authenticated;
-- Preserve existing identity columns and advance their own sequences only if needed.
DO $$
DECLARE r record; seq regclass; maximum bigint; last_num bigint; called boolean;
BEGIN
 FOR r IN SELECT * FROM (VALUES ('projects','id'),('orders','order_number'),('testimonials','id')) AS t(tbl,col) LOOP
  EXECUTE format('LOCK TABLE public.%I IN ACCESS EXCLUSIVE MODE',r.tbl);
  seq := pg_get_serial_sequence(format('public.%I',r.tbl),r.col)::regclass;
  IF seq IS NULL THEN RAISE EXCEPTION 'Missing identity sequence for %',r.tbl; END IF;
  EXECUTE format('SELECT max(%I) FROM public.%I',r.col,r.tbl) INTO maximum;
  EXECUTE format('SELECT last_value,is_called FROM %s',seq) INTO last_num,called;
  IF maximum IS NOT NULL AND (maximum > last_num OR (maximum = last_num AND NOT called)) THEN
   PERFORM setval(seq,maximum,true);
  END IF;
 END LOOP;
END $$;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('portfolio','portfolio',true,5242880,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
drop policy if exists "ABE portfolio admin" on storage.objects;
create policy "ABE portfolio admin" on storage.objects for all to authenticated using(bucket_id='portfolio' and public.is_admin()) with check(bucket_id='portfolio' and public.is_admin());
drop policy if exists "ABE public testimonials" on public.testimonials;
create policy "ABE public testimonials" on public.testimonials for select to anon,authenticated using(is_published and consent_to_publish);
-- Public requests use server-only service role; no anonymous write policy.
create or replace function public.abe_create_order(p_slug text,p_package text,p_price bigint,p_name text,p_phone text,p_email text,p_description text,p_deadline date) returns bigint language plpgsql security invoker set search_path=public as $$
declare s public.services%rowtype; p public.service_packages%rowtype; c uuid; n bigint;
begin
 select * into s from public.services where slug=p_slug and is_active for share;
 if not found then raise exception 'Layanan tidak tersedia'; end if;
 select * into p from public.service_packages where id=p_package and service_id=s.id and is_active for share;
 if not found or p.price<>p_price then raise exception 'Harga atau paket berubah'; end if;
 insert into public.customers(full_name,phone,email) values(p_name,p_phone,nullif(p_email,'')) returning id into c;
 insert into public.orders(customer_id,service_id,package_id,service_title,package_title,project_title,description,total_price,deadline) values(c,s.id,p.id,s.title,p.title,p.title,p_description,p.price,p_deadline) returning order_number into n;
 return n;
end; $$;
revoke all on function public.abe_create_order(text,text,bigint,text,text,text,text,date) from public,anon,authenticated;
grant execute on function public.abe_create_order(text,text,bigint,text,text,text,text,date) to service_role;

commit;
