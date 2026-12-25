-- Đèn trời điều ước. Trước 0:00 ngày 1/1 (giờ Việt Nam) mỗi người chỉ đọc được điều ước của mình;
-- người kia chỉ biết có bao nhiêu chiếc đèn qua hàm wish_lights.
create function private.wish_year() returns int
language sql stable set search_path = '' as $$
  select extract(year from private.today_vn())::int + case when extract(month from private.today_vn()) >= 7 then 1 else 0 end $$;
create function private.wish_open(y int) returns boolean
language sql stable set search_path = '' as $$ select now() >= make_timestamptz(y, 1, 1, 0, 0, 0, 'Asia/Ho_Chi_Minh') $$;

create table public.wishes (
  id uuid primary key default gen_random_uuid(),
  author text not null check (author in ('a','b')),
  year int not null default private.wish_year(),
  body text not null check (char_length(btrim(body)) between 1 and 300),
  created_at timestamptz not null default now()
);
create index wishes_year on public.wishes (year, author);
alter table public.wishes enable row level security;
revoke all on public.wishes from anon, authenticated;
grant select, delete, insert (author, body) on public.wishes to authenticated;

-- mỗi người tối đa 5 đèn một năm
create function private.wishes_left(who text) returns int
language sql stable security definer set search_path = '' as $$
  select 5 - count(*)::int from public.wishes where author = who and year = private.wish_year() $$;
revoke all on function private.wish_year(), private.wish_open(int), private.wishes_left(text) from public;
grant execute on function private.wish_year(), private.wish_open(int), private.wishes_left(text) to authenticated;

create policy "doc dieu uoc" on public.wishes for select to authenticated
  using ((select private.my_slot()) is not null and (author = (select private.my_slot()) or private.wish_open(year)));
create policy "tha den" on public.wishes for insert to authenticated
  with check (author = (select private.my_slot()) and private.wishes_left(author) > 0);
create policy "lay lai den" on public.wishes for delete to authenticated
  using (author = (select private.my_slot()) and not private.wish_open(year));

-- danh sách đèn, không kèm lời ước
create function public.wish_lights(y int) returns table (id uuid, author text, created_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select w.id, w.author, w.created_at from public.wishes w where w.year = y and (select private.my_slot()) is not null order by w.created_at $$;
revoke all on function public.wish_lights(int) from public, anon;
grant execute on function public.wish_lights(int) to authenticated;
