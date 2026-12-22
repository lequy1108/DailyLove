import { createClient } from "@supabase/supabase-js";
import { todayVN } from "@/lib/dates";
import { send, type Sub } from "@/lib/push-server";
import { reminderFor } from "@/lib/reminders";
import { defaults, type Slot } from "@/lib/types";

export const dynamic = "force-dynamic";
/** Vercel gọi mỗi sáng khoảng 9 giờ: giữ Supabase hoạt động và gửi lời nhắc trong ngày. */
export async function GET(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, secret = process.env.CRON_SECRET;
  if (!url || !key) return Response.json({ ok: true, demo: true });
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    const { error } = await db.rpc("ping");
    return Response.json({ ok: !error }, { status: error ? 500 : 200 });
  }
  const { data, error } = await db.rpc("cron_data", { secret });
  if (error || !data) return Response.json({ ok: false }, { status: 500 });
  const today = todayVN(), s = { ...defaults, ...data.settings }, dead: string[] = []; let sent = 0;
  for (const me of ["a", "b"] as Slot[]) {
    const note = reminderFor(me, s, today, data), subs = (data.subs as Sub[]).filter((x) => x.slot === me);
    if (!note || !subs.length) continue;
    const r = await send(subs, note); sent += r.sent; dead.push(...r.dead);
  }
  if (dead.length) await db.rpc("cron_prune", { secret, endpoints: dead });
  return Response.json({ ok: true, sent });
}
