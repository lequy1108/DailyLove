-- Thả tim và bình luận dưới ảnh. Xóa ảnh thì tim và bình luận mất theo.
create table public.photo_likes (
  photo_id uuid not null references public.photos(id) on delete cascade,
  author text not null check (author in ('a','b')),
  created_at timestamptz not null default now(),
  primary key (photo_id, author)
);
create table public.photo_comments (
  id uuid primary key default gen_random_uuid(),
  photo_id uuid not null references public.photos(id) on delete cascade,
  author text not null check (author in ('a','b')),
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index on public.photo_comments (photo_id, created_at);
alter table public.photo_likes enable row level security;
alter table public.photo_comments enable row level security;
revoke all on public.photo_likes, public.photo_comments from anon, authenticated;
grant select, delete, insert (photo_id, author) on public.photo_likes to authenticated;
grant select, delete, insert (photo_id, author, body) on public.photo_comments to authenticated;
create policy "xem tim" on public.photo_likes for select to authenticated using ((select private.my_slot()) is not null);
create policy "tha tim" on public.photo_likes for insert to authenticated with check (author = (select private.my_slot()));
create policy "bo tim" on public.photo_likes for delete to authenticated using (author = (select private.my_slot()));
create policy "xem binh luan" on public.photo_comments for select to authenticated using ((select private.my_slot()) is not null);
create policy "binh luan" on public.photo_comments for insert to authenticated with check (author = (select private.my_slot()));
create policy "xoa binh luan cua minh" on public.photo_comments for delete to authenticated using (author = (select private.my_slot()));
