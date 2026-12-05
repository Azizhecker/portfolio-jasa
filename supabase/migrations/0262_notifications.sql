begin;
alter table public.admin_notification_reads add column if not exists hidden_at timestamptz;
create or replace function public.abe_visible_notifications(p_view text default 'all') returns table(id uuid,kind text,message text,created_at timestamptz,is_read boolean) language sql stable security invoker set search_path='' as $$
 select n.id,n.kind,n.message,n.created_at,r.notification_id is not null from public.admin_notifications n left join public.admin_notification_reads r on r.notification_id=n.id and r.admin_id=auth.uid() where public.is_admin() and r.hidden_at is null and (p_view='all' or (p_view='read' and r.notification_id is not null) or (p_view='unread' and r.notification_id is null)) order by n.created_at desc,n.id desc limit 100;
$$;
create or replace function public.abe_unread_notifications() returns bigint language sql stable security invoker set search_path='' as $$
 select count(*) from public.admin_notifications n where public.is_admin() and not exists(select 1 from public.admin_notification_reads r where r.notification_id=n.id and r.admin_id=auth.uid());
$$;
create or replace function public.abe_notification_action(p_mode text,p_id uuid default null) returns void language plpgsql security invoker set search_path='' as $$
begin
 if not coalesce(public.is_admin(),false) or auth.uid() is null then raise exception 'Forbidden'; end if;
 if p_mode not in ('read','read_all','hide','hide_all') or p_mode is null then raise exception 'Invalid action'; end if;
 if p_mode in ('read','hide') and p_id is null then raise exception 'Missing notification'; end if;
 insert into public.admin_notification_reads(notification_id,admin_id,hidden_at)
 select n.id,auth.uid(),case when p_mode in ('hide','hide_all') then now() else null end from public.admin_notifications n where p_mode in ('read_all','hide_all') or n.id=p_id
 on conflict(notification_id,admin_id) do update set hidden_at=coalesce(public.admin_notification_reads.hidden_at,excluded.hidden_at);
end; $$;
revoke all on function public.abe_visible_notifications(text),public.abe_unread_notifications(),public.abe_notification_action(text,uuid) from public,anon;
grant execute on function public.abe_visible_notifications(text),public.abe_unread_notifications(),public.abe_notification_action(text,uuid) to authenticated;
commit;
