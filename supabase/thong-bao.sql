-- Thông báo đẩy về điện thoại
create table public.push_subscriptions (
  endpoint text primary key check (endpoint like 'https://%' and char_length(endpoint) <= 1000),
  slot text not null check (slot in ('a','b')),
  p256dh text not null check (char_length(p256dh) <= 200),
  auth text not null check (char_length(auth) <= 100),
  created_at timestamptz not null default now()
);
alter table public.push_subscriptions enable row level security;
revoke all on public.push_subscriptions from anon, authenticated;
grant select, insert, delete on public.push_subscriptions to authenticated;
create policy "xem thiet bi nhan tin" on public.push_subscriptions for select to authenticated
  using ((select private.my_slot()) is not null);
create policy "them thiet bi cua minh" on public.push_subscriptions for insert to authenticated
  with check (slot = (select private.my_slot()));
-- Cho cả hai xóa để máy chủ dọn được thiết bị không còn dùng
create policy "xoa thiet bi" on public.push_subscriptions for delete to authenticated
  using ((select private.my_slot()) is not null);

-- Chỉ lưu bản băm của CRON_SECRET, không lưu chính khóa đó
create table private.app_secrets (name text primary key, sha256 text not null);
alter table private.app_secrets enable row level security;
create function private.cron_ok(secret text) returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from private.app_secrets where name = 'cron' and sha256 = encode(pg_catalog.sha256(convert_to(secret, 'UTF8')), 'hex')) $$;
revoke all on function private.cron_ok(text) from public;

create function public.cron_data(secret text) returns jsonb
language sql stable security definer set search_path = '' as
$$ select case when private.cron_ok(secret) then jsonb_build_object(
  'settings', (select data from public.settings where id = 1),
  'subs', (select coalesce(jsonb_agg(to_jsonb(s) - 'created_at'), '[]') from public.push_subscriptions s),
  'opened', (select coalesce(jsonb_agg(author), '[]') from public.confessions where status = 'pending' and open_on = private.today_vn()),
  'memories', (select count(*) from public.photos where to_char(taken_on, 'MM-DD') = to_char(private.today_vn(), 'MM-DD') and taken_on < private.today_vn())
) end $$;
create function public.cron_prune(secret text, endpoints text[]) returns void
language sql security definer set search_path = '' as
$$ delete from public.push_subscriptions where private.cron_ok(secret) and endpoint = any (endpoints) $$;
revoke all on function public.cron_data(text), public.cron_prune(text, text[]) from public, authenticated;
grant execute on function public.cron_data(text), public.cron_prune(text, text[]) to anon;
