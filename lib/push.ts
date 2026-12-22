import { store } from "./store";
import type { Slot } from "./types";

const KEY = process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY;
export type PushState = "demo" | "missing" | "install" | "unsupported" | "blocked" | "off" | "on";
const bytes = (s: string) => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), (c) => c.charCodeAt(0));
const current = async () => (await navigator.serviceWorker.getRegistration("/"))?.pushManager.getSubscription() ?? null;

export async function pushState(): Promise<PushState> {
  if (store.demo) return "demo";
  if (!KEY) return "missing";
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (ios && !matchMedia("(display-mode: standalone)").matches) return "install";
  if (!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window)) return "unsupported";
  if (Notification.permission === "denied") return "blocked";
  return Notification.permission === "granted" && (await current()) ? "on" : "off";
}
const save = async (me: Slot, sub: PushSubscription) => {
  const { endpoint, keys } = sub.toJSON();
  await store.saveSub({ endpoint: endpoint!, slot: me, p256dh: keys!.p256dh, auth: keys!.auth });
};
export async function enablePush(me: Slot): Promise<PushState> {
  // Phải xin quyền đầu tiên, ngay trong cú bấm của người dùng
  if ((await Notification.requestPermission()) !== "granted") return pushState();
  await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  const reg = await navigator.serviceWorker.ready;
  await save(me, (await reg.pushManager.getSubscription()) ?? (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: bytes(KEY!) })));
  return "on";
}
export async function disablePush() {
  if (store.demo || !("serviceWorker" in navigator)) return;
  const sub = await current(); if (!sub) return;
  await store.removeSub(sub.endpoint); await sub.unsubscribe();
}
/** Mỗi lần mở app: lưu lại địa chỉ nhận tin, phòng khi điện thoại đã đổi địa chỉ. */
export async function syncPush(me: Slot) { try { if ((await pushState()) === "on") await save(me, (await current())!); } catch {} }

/** Báo cho người kia. Lỗi thông báo không được làm hỏng việc chính. */
export async function notify(type: "photo" | "confession" | "judge" | "read" | "reply" | "like" | "comment" | "test", n = 1, photo?: string) {
  try {
    const token = await store.token(); if (!token) return 0;
    const r = await fetch("/api/notify", { method: "POST", keepalive: true, headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` }, body: JSON.stringify({ type, n, photo }) });
    return r.ok ? ((await r.json()).sent as number) : 0;
  } catch { return 0; }
}
