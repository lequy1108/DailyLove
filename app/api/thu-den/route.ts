import { createClient } from "@supabase/supabase-js";
import { send, type Sub } from "@/lib/push-server";
import { defaults, nameOf, type Slot } from "@/lib/types";

/** Supabase gọi khi có thư tới giờ mở. Khóa do cơ sở dữ liệu tự kiểm tra. */
export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const secret = (req.headers.get("authorization") ?? "").replace(/^Bearer /, "");
  if (!url || !key || !secret || !process.env.VAPID_PRIVATE_KEY) return Response.json({ ok: false }, { status: 401 });
  const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
  const { data } = await db.rpc("due_letters", { secret });
  if (!data) return Response.json({ ok: false }, { status: 401 });
  const s = { ...defaults, ...data.settings }, dead: string[] = []; let sent = 0;
  for (const author of data.authors as Slot[]) {
    const r = await send((data.subs as Sub[]).filter((x) => x.slot !== author), { title: nameOf(s, author), body: "Có một hộp quà vừa được đặt ở đây cho bạn. Mở ra xem nhé!", url: "/", tag: "qua" });
    sent += r.sent; dead.push(...r.dead);
  }
  if (dead.length) await db.rpc("cron_prune", { secret, endpoints: dead });
  return Response.json({ ok: true, sent });
}
