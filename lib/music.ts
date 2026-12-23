import type { Theme } from "./dates";

/** Nhạc nền không lời, mỗi chủ đề một bản trong public/nhac. Chỉ tải khi bật. */
const KEY = "nhac-nen";
let audio: HTMLAudioElement | null = null, theme: Theme = "thuong", on = false, held = 0, quiet = 0, fade = 0, only: Theme | undefined;
const subs = new Set<() => void>(), tell = () => subs.forEach((f) => f());
const VOLUME = 0.6;

function glide(to: number, done?: () => void) {
  clearInterval(fade); const a = audio; if (!a) return done?.();
  fade = window.setInterval(() => { // iPhone không cho web chỉnh âm lượng, khi đó chỉ dừng hoặc phát
    const next = a.volume + Math.sign(to - a.volume) * 0.04;
    if (Math.abs(to - a.volume) <= 0.04) { a.volume = to; clearInterval(fade); done?.(); } else a.volume = Math.max(0, Math.min(1, next));
  }, 50);
}
function sync() {
  if ((!on && !held) || quiet) { if (audio && !audio.paused) { const a = audio; glide(0, () => a.pause()); } return; }
  if (document.hidden) return;
  const src = `/nhac/${(held && only) || theme}.mp3`;
  if (!audio) { audio = new Audio(); audio.loop = true; audio.volume = 0; }
  const a = audio, play = () => { a.play().then(() => glide(VOLUME)).catch(waitTap); };
  if (a.dataset.src === src) return play();
  const swap = () => { a.dataset.src = src; a.src = src; a.volume = 0; play(); };
  if (a.dataset.src && !a.paused) glide(0, swap); else swap();
}
// Trình duyệt chỉ cho phát tiếng sau khi người dùng chạm vào trang
function waitTap() { addEventListener("pointerup", sync, { once: true }); addEventListener("keydown", sync, { once: true }); }

export const music = {
  subscribe(f: () => void) { subs.add(f); return () => { subs.delete(f); }; },
  on: () => on,
  start() {
    try { on = localStorage.getItem(KEY) === "1"; } catch {}
    tell(); if (on) sync();
    const see = () => { if (document.hidden) audio?.pause(); else sync(); };
    document.addEventListener("visibilitychange", see);
    return () => document.removeEventListener("visibilitychange", see);
  },
  setTheme(t: Theme) { if (t === theme) return; theme = t; if (on || held) sync(); },
  toggle() { on = !on; try { localStorage.setItem(KEY, on ? "1" : "0"); } catch {} tell(); sync(); },
  /** Phát tạm trong lúc mở thư, đóng thư thì về như cũ. Trả về hàm dừng. */
  hold(which?: Theme) { held++; only = which; sync(); return () => { held--; only = undefined; sync(); }; },
  /** Im lặng khi đang dùng nguồn nhạc khác, ví dụ YouTube */
  mute() { quiet++; sync(); return () => { quiet--; sync(); }; },
};
