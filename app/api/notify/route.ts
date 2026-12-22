import { createClient } from "@supabase/supabase-js";
import { send, type Note, type Sub } from "@/lib/push-server";
import { defaults, nameOf, type Settings, type Slot } from "@/lib/types";

/** Người đang đăng nhập báo cho người kia. Nội dung do máy chủ soạn, không nhận chữ từ trình duyệt. */
export async function POST(req: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  const auth = req.headers.get("authorization") ?? "";
  if (!url || !key || !auth.startsWith("Bearer ")) return Response.json({ error: "Chưa đăng nhập." }, { status: 401 });
  const { type, n, photo } = (await req.json().catch(() => ({}))) as { type?: string; n?: number; photo?: string };
  // Dùng chính phiên của người gửi, nên phân quyền trong cơ sở dữ liệu vẫn áp dụng
  const db = createClient(url, key, { global: { headers: { Authorization: auth } }, auth: { persistSession: false, autoRefreshToken: false } });
  const me = (await db.from("members").select("slot").maybeSingle()).data?.slot as Slot | undefined;
  if (!me) return Response.json({ error: "Chưa đăng nhập." }, { status: 401 });

  const s = { ...defaults, ...((await db.from("settings").select("data").single()).data?.data as Partial<Settings>) }, name = nameOf(s, me);
  const count = Math.max(1, Math.min(999, Math.floor(Number(n)) || 1));
  const id = typeof photo === "string" && /^[0-9a-f-]{36}$/.test(photo) ? photo : "", see = id ? `/anh?xem=${id}` : "/anh";
  const notes: Record<string, Note> = {
    photo: { title: name, body: count > 1 ? `Vừa treo ${count} ảnh mới lên dây.` : "Vừa treo một tấm ảnh mới lên dây.", url: "/anh", tag: "anh" },
    confession: { title: name, body: "Có điều muốn thú tội với bạn. Vào phán xử nào.", url: "/thu-toi", tag: "thu-toi" },
    judge: { title: name, body: "Đã phán xử lời thú tội của bạn. Vào xem kết quả.", url: "/thu-toi", tag: "phan-xu" },
    read: { title: name, body: "Vừa mở quà và đọc thư của bạn.", url: "/thu", tag: "doc-thu" },
    reply: { title: name, body: "Vừa nhắn lại dưới một lá thư.", url: "/thu", tag: "nhan-lai" },
    like: { title: name, body: "Vừa thả tim một tấm ảnh.", url: see, tag: `tim-${id}` },
    comment: { title: name, body: "Vừa bình luận dưới một tấm ảnh.", url: see, tag: `binh-luan-${id}` },
    test: { title: "Daily Love", body: "Thông báo đã chạy rồi nhé.", url: "/cai-dat", tag: "thu" },
  };
  const note = type && Object.hasOwn(notes, type) ? notes[type] : null;
  if (!note) return Response.json({ error: "Không rõ loại thông báo." }, { status: 400 });
  const { data: subs } = await db.from("push_subscriptions").select("endpoint,slot,p256dh,auth").eq("slot", type === "test" ? me : me === "a" ? "b" : "a");
  try {
    const { sent, dead } = await send((subs ?? []) as Sub[], note);
    if (dead.length) await db.from("push_subscriptions").delete().in("endpoint", dead);
    return Response.json({ sent });
  } catch (e) { return Response.json({ error: (e as Error).message }, { status: 500 }); }
}
