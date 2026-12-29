-- Map sinh nhật: bánh kem, hộp quà, điều ước, piñata.
-- Mỗi món ghi sẵn ngày mở lúc được tạo, nên đổi ngày sinh trong Cài đặt không mở sớm được.
create function private.bday_open(d date) returns boolean
language sql stable set search_path = '' as $$ select now() >= d::timestamp at time zone 'Asia/Ho_Chi_Minh' $$;
-- sinh nhật đang tính của một người: vừa qua chưa quá 30 ngày, hoặc sắp tới. Sinh ngày 29/2 thì năm thường tính là 1/3
create function private.bday(who text) returns date
language sql stable security definer set search_path = '' as $$
  select min(d) from (
    select make_date(y, extract(month from b)::int, 1) + extract(day from b)::int - 1 as d
    from (select nullif(case who when 'a' then data->>'birthdayA' else data->>'birthdayB' end, '')::date as b from public.settings where id = 1) s,
      generate_series(extract(year from private.today_vn())::int - 1, extract(year from private.today_vn())::int + 1) y
    where b is not null) t
  where d >= private.today_vn() - 30 $$;
create function private.other(me text) returns text
language sql immutable set search_path = '' as $$ select case me when 'a' then 'b' when 'b' then 'a' end $$;
revoke all on function private.bday_open(date), private.bday(text), private.other(text) from public;
grant execute on function private.bday_open(date) to authenticated;

-- ---------- Bánh kem do người kia làm ----------
create table public.bday_cakes (
  who text not null check (who in ('a','b')),
  year int not null,
  author text not null check (author in ('a','b') and author <> who),
  look jsonb not null check (jsonb_typeof(look) = 'object' and octet_length(look::text) <= 600),
  opens date not null,
  at timestamptz not null default now(),
  primary key (who, year)
);
alter table public.bday_cakes enable row level security;
revoke all on public.bday_cakes from anon, authenticated;
grant select on public.bday_cakes to authenticated;
create policy "xem banh" on public.bday_cakes for select to authenticated
  using ((select private.my_slot()) is not null and (author = (select private.my_slot()) or private.bday_open(opens)));
create function public.cake_save(cake jsonb) returns void
language plpgsql security definer set search_path = '' as $$
declare me text := private.my_slot(); them text := private.other(me); d date := private.bday(them);
begin
  if me is null then raise exception 'Chỉ hai đứa mình mới làm bánh được.'; end if;
  if d is null then raise exception 'Chưa điền ngày sinh trong Cài đặt.'; end if;
  if exists (select 1 from public.bday_cakes c where c.who = them and c.year = extract(year from d)::int and private.bday_open(c.opens)) then raise exception 'Bánh đã bưng ra rồi, không sửa được nữa.'; end if;
  insert into public.bday_cakes (who, year, author, look, opens) values (them, extract(year from d)::int, me, cake, d)
    on conflict (who, year) do update set look = excluded.look, opens = excluded.opens, at = now();
end $$;

-- ---------- Hộp quà: người nhận không biết gì trước 0:00 ----------
create table public.bday_gifts (
  id uuid primary key default gen_random_uuid(),
  who text not null check (who in ('a','b')),
  year int not null,
  author text not null check (author in ('a','b') and author <> who),
  kind text not null check (kind in ('chuc','phieu','anh')),
  body text not null default '' check (char_length(body) <= 300 and (kind = 'anh' or char_length(btrim(body)) > 0)),
  photo uuid references public.photos(id) on delete set null,
  wrap smallint not null check (wrap between 0 and 5),
  opens date not null,
  created_at timestamptz not null default now(),
  opened_at timestamptz,
  used_at timestamptz
);
create index bday_gifts_year on public.bday_gifts (who, year);
create index bday_gifts_photo on public.bday_gifts (photo);
alter table public.bday_gifts enable row level security;
revoke all on public.bday_gifts from anon, authenticated;
grant select, delete on public.bday_gifts to authenticated;
create policy "xem qua" on public.bday_gifts for select to authenticated
  using ((select private.my_slot()) is not null and (author = (select private.my_slot()) or private.bday_open(opens)));
create policy "lay lai qua" on public.bday_gifts for delete to authenticated
  using (author = (select private.my_slot()) and not private.bday_open(opens));
create function public.gift_add(kind text, body text, photo uuid, wrap int) returns void
language plpgsql security definer set search_path = '' as $$
declare me text := private.my_slot(); them text := private.other(me); d date := private.bday(them);
begin
  if me is null then raise exception 'Chỉ hai đứa mình mới gói quà được.'; end if;
  if d is null then raise exception 'Chưa điền ngày sinh trong Cài đặt.'; end if;
  if gift_add.kind = 'anh' and gift_add.photo is null then raise exception 'Bạn chưa chọn ảnh.'; end if;
  perform pg_advisory_xact_lock(20270811);
  if (select count(*) from public.bday_gifts g where g.who = them and g.year = extract(year from d)::int) >= 6 then raise exception 'Đủ 6 hộp rồi.'; end if;
  insert into public.bday_gifts (who, year, author, kind, body, photo, wrap, opens)
    values (them, extract(year from d)::int, me, gift_add.kind, btrim(gift_add.body), case when gift_add.kind = 'anh' then gift_add.photo end, gift_add.wrap, d);
end $$;
create function public.gift_mark(gift uuid, used boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.bday_gifts g set opened_at = coalesce(g.opened_at, now()), used_at = case when used and g.kind = 'phieu' then coalesce(g.used_at, now()) else g.used_at end
    where g.id = gift and g.who = private.my_slot() and private.bday_open(g.opens);
  if not found then raise exception 'Hộp này chưa tới lúc mở.'; end if;
end $$;

-- ---------- Điều ước: người kia chỉ đọc được từ sinh nhật năm sau ----------
create table public.bday_wishes (
  author text not null check (author in ('a','b')),
  year int not null,
  body text not null check (char_length(btrim(body)) between 1 and 200),
  opens date not null,
  created_at timestamptz not null default now(),
  primary key (author, year)
);
alter table public.bday_wishes enable row level security;
revoke all on public.bday_wishes from anon, authenticated;
grant select, delete on public.bday_wishes to authenticated;
create policy "xem dieu uoc sinh nhat" on public.bday_wishes for select to authenticated
  using ((select private.my_slot()) is not null and (author = (select private.my_slot()) or private.bday_open(opens)));
create policy "bo dieu uoc" on public.bday_wishes for delete to authenticated using (author = (select private.my_slot()) and not private.bday_open(opens));
create function public.bday_wish(body text) returns void
language plpgsql security definer set search_path = '' as $$
declare me text := private.my_slot(); d date := private.bday(me);
begin
  if me is null then raise exception 'Chỉ hai đứa mình mới ước được.'; end if;
  if d is null or not private.bday_open(d) then raise exception 'Chưa tới sinh nhật bạn mà.'; end if;
  insert into public.bday_wishes (author, year, body, opens) values (me, extract(year from d)::int, btrim(bday_wish.body), (d + interval '1 year')::date);
exception when unique_violation then raise exception 'Năm nay bạn ước rồi.';
end $$;

-- ---------- Piñata: 100 cú mới vỡ, mỗi người đập tối đa 70 nên phải có cả hai ----------
create table public.bday_pinata (
  who text not null check (who in ('a','b')),
  year int not null,
  a int not null default 0 check (a between 0 and 70),
  b int not null default 0 check (b between 0 and 70),
  primary key (who, year)
);
alter table public.bday_pinata enable row level security;
revoke all on public.bday_pinata from anon, authenticated;
grant select on public.bday_pinata to authenticated;
create policy "xem pinata" on public.bday_pinata for select to authenticated using ((select private.my_slot()) is not null);
create function public.pinata_hit(target text, n int) returns void
language plpgsql security definer set search_path = '' as $$
declare me text := private.my_slot(); d date := private.bday(target); y int := extract(year from d)::int; r public.bday_pinata; k int;
begin
  if me is null then raise exception 'Chỉ hai đứa mình mới đập được.'; end if;
  if d is null or not private.bday_open(d) then raise exception 'Chưa tới lúc treo piñata.'; end if;
  if n not between 1 and 20 then raise exception 'Đập từ từ thôi.'; end if;
  insert into public.bday_pinata (who, year) values (target, y) on conflict do nothing;
  select * into r from public.bday_pinata p where p.who = target and p.year = y for update;
  k := least(n, 100 - r.a - r.b, 70 - case me when 'a' then r.a else r.b end);
  if k > 0 then update public.bday_pinata p set a = p.a + case me when 'a' then k else 0 end, b = p.b + case me when 'b' then k else 0 end where p.who = target and p.year = y; end if;
end $$;

revoke all on function public.cake_save(jsonb), public.gift_add(text, text, uuid, int), public.gift_mark(uuid, boolean), public.bday_wish(text), public.pinata_hit(text, int) from public, anon;
grant execute on function public.cake_save(jsonb), public.gift_add(text, text, uuid, int), public.gift_mark(uuid, boolean), public.bday_wish(text), public.pinata_hit(text, int) to authenticated;
