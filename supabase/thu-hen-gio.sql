-- Cứ 5 phút xem có thư tới giờ không. Đổi tên miền web thì sửa địa chỉ ở dưới.
create extension if not exists pg_net;
create extension if not exists pg_cron;
select vault.create_secret(replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''), 'daily_love_db');
insert into private.app_secrets (name, sha256)
select 'db', encode(sha256(convert_to(decrypted_secret, 'UTF8')), 'hex') from vault.decrypted_secrets where name = 'daily_love_db';

create function private.send_due_letters() returns void
language plpgsql security definer set search_path = '' as $$
begin
  if exists (select 1 from public.letters where open_at <= now() and open_at > now() - interval '1 day' and notified_at is null and read_at is null) then
    perform net.http_post(
      url := 'https://daily-love-green.vercel.app/api/thu-den', body := '{}'::jsonb, timeout_milliseconds := 15000,
      headers := jsonb_build_object('Content-Type', 'application/json', 'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'daily_love_db')));
  end if;
end $$;
revoke all on function private.send_due_letters() from public;
select cron.schedule('thu-hen-gio', '*/5 * * * *', 'select private.send_due_letters()');
select cron.schedule('don-nhat-ky', '0 20 * * 0', $$delete from cron.job_run_details where end_time < now() - interval '7 days'$$);
