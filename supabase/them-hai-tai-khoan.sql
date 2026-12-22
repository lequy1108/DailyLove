-- Tạo 2 tài khoản ở Authentication > Users trước, rồi sửa 2 email dưới đây và chạy.
insert into public.members (user_id, slot)
select id, case lower(email) when 'email-cua-ban@example.com' then 'a' else 'b' end
from auth.users
where lower(email) in ('email-cua-ban@example.com', 'email-nguoi-ay@example.com');
select * from public.members; -- phải ra đúng 2 dòng
