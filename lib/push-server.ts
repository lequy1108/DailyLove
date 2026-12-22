import { sendNotification } from "web-push";

export type Sub = { endpoint: string; slot: "a" | "b"; p256dh: string; auth: string };
export type Note = { title: string; body: string; url: string; tag: string };

/** Gửi tới các thiết bị, trả về số gửi được và những thiết bị đã hết hạn cần dọn. */
export async function send(subs: Sub[], note: Note) {
  const pub = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY, key = process.env.VAPID_PRIVATE_KEY;
  if (!pub || !key) throw new Error("Thiếu khóa thông báo trên máy chủ.");
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  const options = { TTL: 86400, urgency: "high" as const, timeout: 8000, vapidDetails: { subject: host ? `https://${host}` : "mailto:daily-love@example.com", publicKey: pub, privateKey: key } };
  const dead: string[] = []; let sent = 0;
  await Promise.all(subs.map(async (s) => {
    try { await sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify(note), options); sent++; }
    catch (e) { const code = (e as { statusCode?: number }).statusCode; if (code === 404 || code === 410) dead.push(s.endpoint); else console.error("Gửi thông báo lỗi", code ?? (e as Error).message); }
  }));
  return { sent, dead };
}
