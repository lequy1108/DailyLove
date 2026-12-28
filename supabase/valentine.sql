-- Map Valentine: hộp chocolate giấu lời nhắn và kỷ lục Cupid bắn tim.
-- hết tháng 2 thì chuyển sang năm sau
create function private.val_year() returns int
language sql stable set search_path = '' as $$ select extract(year from private.today_vn())::int + (extract(month from private.today_vn()) > 2)::int $$;
create function private.val_open(y int) returns boolean
language sql stable set search_path = '' as $$ select now() >= make_date(y, 2, 14)::timestamp at time zone 'Asia/Ho_Chi_Minh' $$;
revoke all on function private.val_year(), private.val_open(int) from public;
grant execute on function private.val_year(), private.val_open(int) to authenticated;

-- ---------- Hộp chocolate: 9 ngăn, người nhận chỉ đọc được từ 0:00 ngày 14/2 ----------
create table public.chocolates (
  id uuid primary key default gen_random_uuid(),
  author text not null check (author in ('a','b')),
  year int not null default private.val_year(),
  cell smallint not null check (cell between 0 and 8),
  look smallint not null check (look between 0 and 5),
  body text not null check (char_length(btrim(body)) between 1 and 160),
  created_at timestamptz not null default now(),
  eaten_at timestamptz,
  unique (year, author, cell)
);
alter table public.chocolates enable row level security;
revoke all on public.chocolates from anon, authenticated;
grant select, delete, insert (author, cell, look, body) on public.chocolates to authenticated;
create policy "xem chocolate" on public.chocolates for select to authenticated
  using ((select private.my_slot()) is not null and (author = (select private.my_slot()) or private.val_open(year)));
create policy "lam chocolate" on public.chocolates for insert to authenticated with check (author = (select private.my_slot()));
create policy "lay vien ra" on public.chocolates for delete to authenticated
  using (author = (select private.my_slot()) and not private.val_open(year));
-- danh sách viên, không kèm lời nhắn; trước giờ mở thì hình viên của người kia cũng giấu
create function public.choco_list(y int) returns table (id uuid, author text, cell smallint, look smallint, eaten_at timestamptz)
language sql stable security definer set search_path = '' as $$
  select k.id, k.author, k.cell, case when k.author = private.my_slot() or private.val_open(y) then k.look end, k.eaten_at
  from public.chocolates k where k.year = y and (select private.my_slot()) is not null order by k.cell $$;
create function public.choco_eat(piece uuid) returns void
language plpgsql security definer set search_path = '' as $$
begin
  update public.chocolates k set eaten_at = coalesce(k.eaten_at, now()) where k.id = piece and k.author <> private.my_slot() and private.val_open(k.year);
  if not found then raise exception 'Hộp này chưa tới lúc mở.'; end if;
end $$;

-- ---------- Cupid bắn tim: chỉ giữ điểm cao nhất của mỗi người trong năm ----------
create table public.cupid_scores (
  author text not null check (author in ('a','b')),
  year int not null,
  best int not null check (best between 0 and 20000),
  at timestamptz not null default now(),
  primary key (author, year)
);
alter table public.cupid_scores enable row level security;
revoke all on public.cupid_scores from anon, authenticated;
grant select on public.cupid_scores to authenticated;
create policy "xem ky luc" on public.cupid_scores for select to authenticated using ((select private.my_slot()) is not null);
create function public.cupid_save(score int) returns void
language plpgsql security definer set search_path = '' as $$
declare me text := private.my_slot();
begin
  if me is null then raise exception 'Chỉ hai đứa mình mới chơi được.'; end if;
  insert into public.cupid_scores (author, year, best) values (me, private.val_year(), score)
    on conflict (author, year) do update set best = excluded.best, at = now() where excluded.best > public.cupid_scores.best;
end $$;

revoke all on function public.choco_list(int), public.choco_eat(uuid), public.cupid_save(int) from public, anon;
grant execute on function public.choco_list(int), public.choco_eat(uuid), public.cupid_save(int) to authenticated;
