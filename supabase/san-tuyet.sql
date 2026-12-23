-- Sân tuyết: nét vẽ trên tuyết (hiện 24 giờ rồi bị tuyết lấp) và người tuyết đắp chung mỗi mùa Noel
create table public.snow_drawings (
  id uuid primary key default gen_random_uuid(),
  author text not null check (author in ('a','b')),
  strokes jsonb not null check (jsonb_typeof(strokes) = 'array' and octet_length(strokes::text) <= 60000),
  created_at timestamptz not null default now()
);
create index on public.snow_drawings (created_at);
create table public.snowman_parts (
  season int not null default extract(year from private.today_vn())::int,
  slot text not null check (slot in ('mu','mat','mui','khan','tay','cuc')),
  look int not null check (look between 0 and 2),
  author text not null check (author in ('a','b')),
  day date not null default private.today_vn(),
  primary key (season, slot),
  unique (season, author, day) -- mỗi người một món mỗi ngày
);
alter table public.snow_drawings enable row level security;
alter table public.snowman_parts enable row level security;
revoke all on public.snow_drawings, public.snowman_parts from anon, authenticated;
grant select, delete, insert (author, strokes) on public.snow_drawings to authenticated;
grant select, delete, insert (author, slot, look) on public.snowman_parts to authenticated;
create policy "xem net ve" on public.snow_drawings for select to authenticated using ((select private.my_slot()) is not null);
create policy "ve" on public.snow_drawings for insert to authenticated with check (author = (select private.my_slot()));
create policy "xoa net cua minh" on public.snow_drawings for delete to authenticated using (author = (select private.my_slot()));
create policy "xem nguoi tuyet" on public.snowman_parts for select to authenticated using ((select private.my_slot()) is not null);
create policy "dap" on public.snowman_parts for insert to authenticated with check (author = (select private.my_slot()));
create policy "doi y trong ngay" on public.snowman_parts for delete to authenticated using (author = (select private.my_slot()) and day = private.today_vn());
