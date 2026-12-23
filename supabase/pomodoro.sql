-- Mỗi phiên tập trung hoàn thành là một dòng, để hai bạn thấy của nhau
create table public.focus_sessions (
  id uuid primary key default gen_random_uuid(),
  author text not null check (author in ('a','b')),
  minutes int not null check (minutes between 1 and 180),
  done_at timestamptz not null default now()
);
create index on public.focus_sessions (done_at);
alter table public.focus_sessions enable row level security;
revoke all on public.focus_sessions from anon, authenticated;
grant select, insert (author, minutes) on public.focus_sessions to authenticated;
create policy "xem phien" on public.focus_sessions for select to authenticated using ((select private.my_slot()) is not null);
create policy "ghi phien" on public.focus_sessions for insert to authenticated with check (author = (select private.my_slot()));
