-- Thư hẹn ngày mở
create table public.letters (
  id uuid primary key default gen_random_uuid(),
  author text not null check (author in ('a','b')),
  body text not null check (char_length(body) between 1 and 6000),
  open_at timestamptz not null,
  read_at timestamptz,
  notified_at timestamptz,
  created_at timestamptz not null default now()
);
alter table public.letters enable row level security;
revoke all on public.letters from anon, authenticated;
grant select, delete, insert (author, body, open_at), update (body, open_at) on public.letters to authenticated;
-- Người nhận không thấy gì, kể cả việc có thư, cho tới đúng giờ mở
create policy "xem thu" on public.letters for select to authenticated
  using ((select private.my_slot()) is not null and (author = (select private.my_slot()) or open_at <= now()));
create policy "viet thu" on public.letters for insert to authenticated
  with check (author = (select private.my_slot()));
create policy "sua thu chua mo" on public.letters for update to authenticated
  using (author = (select private.my_slot()) and open_at > now()) with check (author = (select private.my_slot()));
create policy "bo thu chua mo" on public.letters for delete to authenticated
  using (author = (select private.my_slot()) and open_at > now());

-- Người nhận mở thư: chỉ ghi lại giờ đọc, không sửa được gì khác. Trả về true ở lần mở đầu tiên.
create function public.read_letter(letter uuid) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  update public.letters set read_at = now()
  where id = letter and read_at is null and open_at <= now() and author <> private.my_slot();
  return found;
end $$;
revoke all on function public.read_letter(uuid) from public, anon;
grant execute on function public.read_letter(uuid) to authenticated;

-- Tới giờ mở thì báo người nhận. Cơ sở dữ liệu có khóa riêng, sinh ngẫu nhiên và cất trong Vault.
create or replace function private.cron_ok(secret text) returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from private.app_secrets where name in ('cron','db') and sha256 = encode(pg_catalog.sha256(convert_to(secret, 'UTF8')), 'hex')) $$;

create function public.due_letters(secret text) returns jsonb
language plpgsql security definer set search_path = '' as $$
declare authors jsonb;
begin
  if not coalesce(private.cron_ok(secret), false) then return null; end if;
  with due as (
    update public.letters set notified_at = now()
    where open_at <= now() and open_at > now() - interval '1 day' and notified_at is null and read_at is null returning author)
  select coalesce(jsonb_agg(distinct author), '[]') into authors from due;
  return jsonb_build_object('authors', authors, 'settings', (select data from public.settings where id = 1),
    'subs', (select coalesce(jsonb_agg(to_jsonb(s) - 'created_at'), '[]') from public.push_subscriptions s));
end $$;
revoke all on function public.due_letters(text) from public, authenticated;
grant execute on function public.due_letters(text) to anon;
