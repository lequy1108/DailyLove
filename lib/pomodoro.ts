import { store } from "./store";
import type { Slot } from "./types";

/** Đồng hồ Pomodoro chạy chung cho cả app, tính theo mốc giờ kết thúc nên đổi trang hay tải lại vẫn đúng. */
export type Phase = "focus" | "short" | "long";
export type Pomo = { phase: Phase; running: boolean; endAt: number; left: number; done: number; focus: number; short: number; long: number; auto: boolean; task: string };
export const phaseName: Record<Phase, string> = { focus: "Tập trung", short: "Nghỉ ngắn", long: "Nghỉ dài" };
const KEY = "pomodoro", first: Pomo = { phase: "focus", running: false, endAt: 0, left: 1500, done: 0, focus: 25, short: 5, long: 15, auto: false, task: "" };
let s: Pomo = first, me: Slot | null = null, timer = 0, ding: AudioContext | null = null;
const subs = new Set<() => void>(), ends = new Set<(p: Phase) => void>();
const read = (): Pomo => { try { return { ...first, ...JSON.parse(localStorage.getItem(KEY) ?? "{}") }; } catch { return first; } };
const put = (x: Partial<Pomo>, keep = true) => { s = { ...s, ...x }; if (keep) try { localStorage.setItem(KEY, JSON.stringify(s)); } catch {} subs.forEach((f) => f()); };
const secs = (p: Phase) => s[p] * 60;

function chime() {
  if (!ding) return; const t = ding.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => { const o = ding!.createOscillator(), g = ding!.createGain(); o.frequency.value = f; o.connect(g).connect(ding!.destination); const at = t + i * 0.22; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(0.22, at + 0.01); g.gain.exponentialRampToValueAtTime(0.0008, at + 1.5); o.start(at); o.stop(at + 1.6); });
}
async function tellSystem(p: Phase) {
  if (!document.hidden || !("Notification" in window) || Notification.permission !== "granted") return;
  const reg = await navigator.serviceWorker?.getRegistration("/"); 
  reg?.showNotification(p === "focus" ? "Hết giờ tập trung" : "Hết giờ nghỉ", { body: p === "focus" ? "Giỏi lắm! Đứng dậy vươn vai một chút nhé." : "Quay lại thôi nào.", tag: "pomodoro", icon: "/icons/do-192.png", badge: "/icons/huy-hieu.png", data: { url: "/tap-trung" } });
}
function finish(late: number) {
  const p = s.phase, done = p === "focus" ? s.done + 1 : s.done, next: Phase = p === "focus" ? (done % 4 === 0 ? "long" : "short") : "focus";
  // Bỏ app quá lâu thì dừng lại ở chặng kế, không tự chạy dồn
  const go = s.auto && late < 60;
  put({ phase: next, done, running: go, left: secs(next), endAt: go ? Date.now() + secs(next) * 1000 : 0 });
  if (p === "focus" && me) store.addFocus(me, s.focus).then(() => subs.forEach((f) => f())).catch(() => {});
  if (late < 60) chime(); tellSystem(p); ends.forEach((f) => f(p));
}
function tick() {
  if (!s.running) return;
  const left = Math.ceil((s.endAt - Date.now()) / 1000);
  if (left > 0) { if (left !== s.left) put({ left }, false); return; }
  const now = read(); if (now.endAt !== s.endAt) return put(now, false); // cửa sổ khác đã chốt chặng này rồi
  finish(-left);
}
export const pomo = {
  get: () => s, server: () => first,
  subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
  onEnd(f: (p: Phase) => void) { ends.add(f); return () => { ends.delete(f); }; },
  boot(slot: Slot) {
    me = slot; put(read(), false); tick(); clearInterval(timer); timer = window.setInterval(tick, 250);
    const other = (e: StorageEvent) => { if (e.key === KEY) put(read(), false); }, see = () => tick();
    addEventListener("storage", other); document.addEventListener("visibilitychange", see);
    return () => { clearInterval(timer); removeEventListener("storage", other); document.removeEventListener("visibilitychange", see); };
  },
  start() { try { ding ??= new AudioContext(); ding.resume(); } catch {} put({ running: true, endAt: Date.now() + s.left * 1000 }); },
  pause() { put({ running: false, left: Math.max(1, Math.ceil((s.endAt - Date.now()) / 1000)), endAt: 0 }); },
  go(phase: Phase) { put({ phase, running: false, endAt: 0, left: secs(phase) }); },
  set(x: Partial<Pick<Pomo, "focus" | "short" | "long" | "auto" | "task">>) { put(x); if (!s.running && s.phase in x) put({ left: secs(s.phase) }); /* chỉ đổi giờ mới đặt lại đồng hồ */ },
};
export const clock = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
