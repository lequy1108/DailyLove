-- Chạy toàn bộ file này trong Supabase > SQL Editor (một lần).
create schema if not exists private;

create table public.members (
  user_id uuid primary key references auth.users(id) on delete cascade,
  slot text not null unique check (slot in ('a','b'))   -- unique: tối đa đúng 2 người
);
create table public.settings (
  id int primary key default 1 check (id = 1),
  data jsonb not null default '{}'
);
insert into public.settings (id) values (1);

create table public.photos (
  id uuid primary key,
  author text not null check (author in ('a','b')),
  caption text not null default '' check (char_length(caption) <= 500),
  place text not null default '' check (char_length(place) <= 120),
  taken_on date not null,
  created_at timestamptz not null default now()
);
create table public.confessions (
  id uuid primary key default gen_random_uuid(),
  author text not null check (author in ('a','b')),
  body text not null check (char_length(body) between 1 and 3000),
  open_on date,
  status text not null default 'pending' check (status in ('pending','forgiven','punished')),
  punishment text check (char_length(punishment) <= 200),
  created_at timestamptz not null default now()
);

-- Người đang đăng nhập là 'a' hay 'b' (null nếu không phải hai bạn)
create function private.my_slot() returns text
language sql stable security definer set search_path = '' as
$$ select slot from public.members where user_id = (select auth.uid()) $$;
create function private.today_vn() returns date
language sql stable set search_path = '' as
$$ select (now() at time zone 'Asia/Ho_Chi_Minh')::date $$;
revoke all on function private.my_slot() from public;
grant usage on schema private to authenticated;
grant execute on function private.my_slot(), private.today_vn() to authenticated;

alter table public.members enable row level security;
alter table public.settings enable row level security;
alter table public.photos enable row level security;
alter table public.confessions enable row level security;

revoke all on public.members, public.settings, public.photos, public.confessions from anon, authenticated;
grant select on public.members to authenticated;
grant select, update (data) on public.settings to authenticated;
grant select, insert, delete on public.photos to authenticated;
grant select, delete, insert (author, body, open_on), update (status, punishment)
  on public.confessions to authenticated;

create policy "xem vai cua minh" on public.members for select to authenticated
  using (user_id = (select auth.uid()));
create policy "xem cai dat" on public.settings for select to authenticated
  using ((select private.my_slot()) is not null);
create policy "sua cai dat" on public.settings for update to authenticated
  using ((select private.my_slot()) is not null) with check ((select private.my_slot()) is not null);

create policy "xem anh" on public.photos for select to authenticated
  using ((select private.my_slot()) is not null);
create policy "dang anh" on public.photos for insert to authenticated
  with check (author = (select private.my_slot()));
create policy "xoa anh cua minh" on public.photos for delete to authenticated
  using (author = (select private.my_slot()));

-- Lời thú tội hẹn ngày: người kia không đọc được cho tới ngày mở
create policy "xem thu toi" on public.confessions for select to authenticated
  using ((select private.my_slot()) is not null
    and (author = (select private.my_slot()) or open_on is null or open_on <= private.today_vn()));
create policy "viet thu toi" on public.confessions for insert to authenticated
  with check (author = (select private.my_slot()));
-- Chỉ người kia được phán xử, và chỉ một lần
create policy "phan xu" on public.confessions for update to authenticated
  using ((select private.my_slot()) is not null and author <> (select private.my_slot())
    and status = 'pending' and (open_on is null or open_on <= private.today_vn()))
  with check (author <> (select private.my_slot()) and status in ('forgiven','punished'));
create policy "xoa thu toi cua minh" on public.confessions for delete to authenticated
  using (author = (select private.my_slot()));

-- Kho ảnh riêng tư
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('photos', 'photos', false, 5242880, array['image/jpeg']);
create policy "hai dua xem kho anh" on storage.objects for select to authenticated
  using (bucket_id = 'photos' and (select private.my_slot()) is not null);
create policy "hai dua tai anh len" on storage.objects for insert to authenticated
  with check (bucket_id = 'photos' and (storage.foldername(name))[1] = (select private.my_slot()));
create policy "xoa anh trong kho" on storage.objects for delete to authenticated
  using (bucket_id = 'photos' and (storage.foldername(name))[1] = (select private.my_slot()));

-- Để tác vụ hằng ngày gọi, giữ dự án miễn phí không bị tạm dừng
create function public.ping() returns int language sql stable set search_path = '' as $$ select 1 $$;
grant execute on function public.ping() to anon;
