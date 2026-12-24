-- Tiến độ phá án: mỗi người một dòng cho mỗi vụ, chỉ sửa được dòng của mình, đọc được của cả hai
create table public.case_notes (
  case_id text not null check (case_id ~ '^[a-z-]{1,40}$'),
  author text not null check (author in ('a','b')),
  data jsonb not null default '{}' check (jsonb_typeof(data) = 'object' and octet_length(data::text) <= 8000),
  updated_at timestamptz not null default now(),
  primary key (case_id, author)
);
alter table public.case_notes enable row level security;
revoke all on public.case_notes from anon, authenticated;
grant select, insert (case_id, author, data), update (case_id, author, data) on public.case_notes to authenticated;
create policy "xem so tay" on public.case_notes for select to authenticated using ((select private.my_slot()) is not null);
create policy "mo so tay" on public.case_notes for insert to authenticated with check (author = (select private.my_slot()));
create policy "ghi so tay" on public.case_notes for update to authenticated using (author = (select private.my_slot())) with check (author = (select private.my_slot()));
