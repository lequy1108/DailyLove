import { useSyncExternalStore } from "react";

/** Kênh báo giữa cảnh vật và lớp canvas ở lib/weather.ts */
export type Shot = { k: "bong"; x: number; y: number } | { k: "rung"; x: number; y: number; w: number; h: number } | { k: "qua"; x: number; y: number } | { k: "van"; x: number; y: number; v: number } | { k: "lan"; x: number; y: number; r: number; vx: number; vy: number; a: number };
const bus = typeof window === "undefined" ? null : new EventTarget();
export const shoot = (d: Shot) => { bus?.dispatchEvent(new CustomEvent("ban", { detail: d })); };
export const onShot = (f: (s: Shot) => void) => { const g = (e: Event) => f((e as CustomEvent<Shot>).detail); bus?.addEventListener("ban", g); return () => bus?.removeEventListener("ban", g); };

/** Độ cao mặt tuyết ở đáy màn hình tại hoành độ x, do lib/weather.ts cập nhật */
export const ground = { at: (_x: number) => 0 };

/** Trời theo giờ Việt Nam */
export type Sky = "sang" | "ngay" | "chieu" | "dem";
export function skyNow(ms = Date.now()): Sky { const h = (ms / 36e5 + 7) % 24; return h >= 5 && h < 6.5 ? "sang" : h >= 6.5 && h < 16.5 ? "ngay" : h >= 16.5 && h < 18 ? "chieu" : "dem"; }

/** Công tắc cảnh động, nhớ riêng trên từng máy */
const KEY = "canh-dong", subs = new Set<() => void>(); let on: boolean | null = null;
const read = () => { if (on === null) try { on = localStorage.getItem(KEY) !== "0"; } catch { on = true; } return on; };
export const setLively = (v: boolean) => { on = v; try { localStorage.setItem(KEY, v ? "1" : "0"); } catch {} subs.forEach((f) => f()); };
export const useLively = () => useSyncExternalStore((f) => { subs.add(f); return () => { subs.delete(f); }; }, read, () => true);

/** Nốt chuông nhỏ khi chạm bóng đèn */
let ctx: AudioContext | null = null; const SCALE = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
export function ding(i: number) {
  try {
    ctx ??= new AudioContext(); ctx.resume(); const t = ctx.currentTime, f = SCALE[i % SCALE.length];
    for (const [k, v] of [[1, 0.12], [2.76, 0.035]]) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = f * k; o.connect(g).connect(ctx.destination); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0006, t + 1.3 / k); o.start(t); o.stop(t + 1.4); }
  } catch {}
}
