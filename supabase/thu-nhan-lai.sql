-- Lời nhắn lại dưới lá thư, chỉ có sau khi thư đã được mở đọc
create table public.letter_replies (
  id uuid primary key default gen_random_uuid(),
  letter_id uuid not null references public.letters(id) on delete cascade,
  author text not null check (author in ('a','b')),
  body text not null check (char_length(body) between 1 and 1000),
  created_at timestamptz not null default now()
);
create index on public.letter_replies (letter_id, created_at);
alter table public.letter_replies enable row level security;
revoke all on public.letter_replies from anon, authenticated;
grant select, insert (letter_id, author, body) on public.letter_replies to authenticated;
-- Truy vấn con chịu phân quyền của bảng letters, nên thư chưa thấy thì lời nhắn cũng không thấy
create policy "xem loi nhan" on public.letter_replies for select to authenticated
  using (exists (select 1 from public.letters l where l.id = letter_id));
create policy "nhan lai" on public.letter_replies for insert to authenticated
  with check (author = (select private.my_slot()) and exists (select 1 from public.letters l where l.id = letter_id and l.read_at is not null));
