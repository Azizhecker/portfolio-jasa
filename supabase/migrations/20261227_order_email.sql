create table if not exists public.order_email_notifications (
  order_number text primary key,
  status text not null check (status in ('sending','accepted','failed')),
  created_at timestamptz not null default now()
);
alter table public.order_email_notifications enable row level security;
revoke all on public.order_email_notifications from anon, authenticated;
grant select, insert, update on public.order_email_notifications to service_role;
