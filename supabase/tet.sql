-- Map Tết: lì xì, nồi bánh chưng, ô ăn quan, khai bút.
create function private.tet_date(y int) returns date
language sql immutable set search_path = '' as $$
  select (array['2027-02-06','2028-01-26','2029-02-13','2030-02-02','2031-01-23','2032-02-11','2033-01-31','2034-02-19','2035-02-08','2036-01-28']::date[])[y - 2026] $$;
-- mùa Tết đang tính: tới hết mùng 15 thì chuyển sang năm sau
create function private.tet_year() returns int
language sql stable set search_path = '' as $$ select min(y) from generate_series(2027, 2036) y where private.tet_date(y) + 15 > private.today_vn() $$;
create function private.tet_open(y int) returns boolean
language sql stable set search_path = '' as $$ select coalesce(now() >= private.tet_date(y)::timestamp at time zone 'Asia/Ho_Chi_Minh', false) $$;
revoke all on function private.tet_date(int), private.tet_year(), private.tet_open(int) from public;
grant execute on function private.tet_date(int), private.tet_year(), private.tet_open(int) to authenticated;

-- ---------- Lì xì: người nhận chỉ đọc được từ 0:00 mùng 1 ----------
create table public.lucky_money (
  id uuid primary key default gen_random_uuid(),
  author text not null check (author in ('a','b')),
  year int not null default private.tet_year(),
  kind text not null check (kind in ('chuc','phieu')),
  body text not null check (char_length(btrim(body)) between 1 and 200),
  created_at timestamptz not null default now(),
  opened_at timestamptz,
  used_at timestamptz
);
create index lucky_money_year on public.lucky_money (year, author);
alter table public.lucky_money enable row level security;
revoke all on public.lucky_money from anon, authenticated;
grant select, delete, insert (author, kind, body) on public.lucky_money to authenticated;
create function private.lucky_left(who text) returns int
language sql stable security definer set search_path = '' as $$
  select 6 - count(*)::int from public.lucky_money where author = who and year = private.tet_year() $$;
revoke all on function private.lucky_left(text) from public;
grant execute on function private.lucky_left(text) to authenticated;
create policy "xem li xi" on public.lucky_money for select to authenticated
  using ((select private.my_slot()) is not null and (author = (select private.my_slot()) or private.tet_open(year)));
create policy "goi li xi" on public.lucky_money for insert to authenticated
  with check (author = (select private.my_slot()) and private.lucky_left(author) > 0);
create policy "lay lai li xi" on public.lucky_money for delete to authenticated
  using (author = (select private.my_slot()) and not private.tet_open(year));
-- danh sách bao, không kèm nội dung hay loại
create function public.lucky_list(y int) returns table (id uuid, author text, created_at timestamptz, opened_at timestamptz, used_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select l.id, l.author, l.created_at, l.opened_at, l.used_at from public.lucky_money l where l.year = y and (select private.my_slot()) is not null order by l.created_at $$;
-- người nhận bóc bao, hoặc gạch phiếu đã dùng
create function public.lucky_mark(lucky uuid, used boolean) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.lucky_money l set opened_at = coalesce(l.opened_at, now()), used_at = case when used and l.kind = 'phieu' then coalesce(l.used_at, now()) else l.used_at end
    where l.id = lucky and l.author <> private.my_slot() and private.tet_open(l.year);
  if not found then raise exception 'Bao này chưa tới lúc bóc.'; end if;
end $$;

-- ---------- Nồi bánh chưng: mỗi thanh củi cháy 1 giờ, cần 12 giờ lửa ----------
create table public.banh_wood (
  id bigint generated always as identity primary key,
  author text not null check (author in ('a','b')),
  year int not null,
  at timestamptz not null default now()
);
create index banh_wood_year on public.banh_wood (year, at);
alter table public.banh_wood enable row level security;
revoke all on public.banh_wood from anon, authenticated;
grant select on public.banh_wood to authenticated;
create policy "xem noi banh" on public.banh_wood for select to authenticated using ((select private.my_slot()) is not null);
create function public.add_wood() returns void
language plpgsql security definer set search_path = '' as $$
declare me text := private.my_slot(); y int := private.tet_year(); eve timestamptz; r record; fire timestamptz; burnt int := 0; mine int := 0;
begin
  if me is null then raise exception 'Chỉ hai đứa mình mới canh nồi được.'; end if;
  eve := private.tet_date(y)::timestamp at time zone 'Asia/Ho_Chi_Minh';
  if now() < eve - interval '3 days' then raise exception 'Chưa tới ngày nổi lửa.'; end if;
  if now() >= eve then raise exception 'Giao thừa rồi, bánh đã vớt.'; end if;
  perform pg_advisory_xact_lock(20270206);
  for r in select w.author, w.at from public.banh_wood w where w.year = y order by w.at, w.id loop
    fire := greatest(coalesce(fire, r.at), r.at) + interval '1 hour'; burnt := burnt + 1;
    if r.author = me and fire > now() then mine := mine + 1; end if;
  end loop;
  if burnt >= 12 then raise exception 'Đủ củi rồi, chỉ còn chờ bánh chín thôi.'; end if;
  if mine >= 3 then raise exception 'Bạn đã bỏ đủ 3 thanh, chờ người kia thêm củi nhé.'; end if;
  insert into public.banh_wood (author, year) values (me, y);
end $$;

-- ---------- Ô ăn quan: chỉ lưu các nước đi, bàn cờ suy ra từ đó ----------
create table public.oaq_games (
  id uuid primary key default gen_random_uuid(),
  first text not null check (first in ('a','b')),
  moves smallint[] not null default '{}' check (cardinality(moves) <= 400),
  created_at timestamptz not null default now()
);
create index oaq_recent on public.oaq_games (created_at desc);
alter table public.oaq_games enable row level security;
revoke all on public.oaq_games from anon, authenticated;
grant select, insert (first), delete on public.oaq_games to authenticated;
create policy "ban o an quan" on public.oaq_games for select to authenticated using ((select private.my_slot()) is not null);
create policy "bay ban" on public.oaq_games for insert to authenticated with check ((select private.my_slot()) is not null);
create policy "don ban" on public.oaq_games for delete to authenticated using ((select private.my_slot()) is not null);
-- đi một nước: đúng lượt và đúng số nước đang có thì mới nhận
create function public.oaq_move(game uuid, seen int, mv int) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.oaq_games g set moves = g.moves || mv::smallint
    where g.id = game and cardinality(g.moves) = seen and mv between 0 and 23
      and private.my_slot() = case when seen % 2 = 0 then g.first else case g.first when 'a' then 'b' else 'a' end end;
  if not found then raise exception 'Bàn vừa đổi, bạn xem lại nhé.'; end if;
end $$;

-- ---------- Khai bút: từ mùng 1, mỗi người một câu ----------
create table public.khai_but (
  author text not null check (author in ('a','b')),
  year int not null default private.tet_year(),
  body text not null check (char_length(btrim(body)) between 1 and 60),
  created_at timestamptz not null default now(),
  primary key (author, year)
);
alter table public.khai_but enable row level security;
revoke all on public.khai_but from anon, authenticated;
grant select, delete, insert (author, body) on public.khai_but to authenticated;
create policy "xem khai but" on public.khai_but for select to authenticated using ((select private.my_slot()) is not null);
create policy "khai but" on public.khai_but for insert to authenticated with check (author = (select private.my_slot()) and private.tet_open(year));
create policy "viet lai" on public.khai_but for delete to authenticated using (author = (select private.my_slot()) and year = private.tet_year());

revoke all on function public.lucky_list(int), public.lucky_mark(uuid, boolean), public.add_wood(), public.oaq_move(uuid, int, int) from public, anon;
grant execute on function public.lucky_list(int), public.lucky_mark(uuid, boolean), public.add_wood(), public.oaq_move(uuid, int, int) to authenticated;
