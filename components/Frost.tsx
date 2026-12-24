"use client";
import { useEffect, useRef } from "react";

type Seg = { x: number; y: number; X: number; Y: number; w: number; t: number; haze?: number };
const IDLE = 30000, GROW = 15;
const R = Math.random, between = (a: number, b: number) => a + R() * (b - a);

/** Để yên thì băng mọc từ viền vào, phủ kín màn hình. Chà để lau, chạm để làm nứt. Cú chạm đầu khi băng đã dày không bấm vào nút bên dưới. */
export function Frost() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!, g = c.getContext("2d")!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0, h = 0, segs: Seg[] = [], done = 0, p = 0, last = 0, raf = 0, idle = 0, state: "trong" | "moc" | "du" | "tan" = "trong", px = -1, py = -1;

    const plan = () => {
      const k = Math.max(0.72, Math.min(1.25, Math.min(w, h) / 760)); segs = [];
      const fern = (x: number, y: number, a: number, len: number, t0: number, lw: number, deep: number) => {
        const step = 7 * k; let made = 0, bend = (R() - 0.5) * 0.05;
        while (made < len) {
          a += bend; const X = x + Math.cos(a) * step, Y = y + Math.sin(a) * step, f = made / len, t = t0 + (made / (190 * k)) * 0.6;
          segs.push({ x, y, X, Y, w: Math.max(0.5, lw * (1 - f * 0.75)), t }); x = X; y = Y; made += step;
          if (deep < 2 && made > step * 1.5) for (const s of [-1, 1]) if (R() < 0.8) fern(x, y, a + s * 1.047, (len - made) * (deep ? 0.32 : 0.46), t + 0.02, lw * 0.62, deep + 1);
        }
      };
      const reach = (d: number) => 118 * k * Math.exp(-d / (120 * k)); // góc trên mọc sâu, cạnh chỉ viền mỏng
      const seed = (x: number, y: number, a: number, d: number) => { const r = reach(d); segs.push({ x, y, X: 0, Y: 0, w: 34 * k + r * 0.95, t: R() * 0.5, haze: 0.3 }); fern(x, y, a + (R() - 0.5) * 0.9, 12 * k + R() * 16 * k + r * (0.55 + R() * 0.6), R() * 0.3, 1.7, 0); };
      for (let x = 0; x < w; x += 19 * k) seed(x, -2, Math.PI / 2, Math.min(x, w - x));
      for (let y = 10; y < h * 0.86; y += 21 * k) { seed(-2, y, 0, y); seed(w + 2, y, Math.PI, y); }
      // phần giữa: sương dày dần rồi hoa băng, chỗ càng xa viền càng đóng sau
      const near = (x: number, y: number) => Math.min(1, Math.min(x, w - x, y, h - y) / (Math.min(w, h) / 2)), gap = 46 * k;
      for (let y = gap / 2; y < h + gap; y += gap) for (let x = gap / 2; x < w + gap; x += gap) {
        const X = x + (R() - 0.5) * gap, Y = y + (R() - 0.5) * gap, t = 0.12 + near(X, Y) * 0.5 + R() * 0.12;
        segs.push({ x: X, y: Y, X: 0, Y: 0, w: gap * (1.5 + R() * 0.7), t, haze: 0.34 });
        if (R() < 0.62) { const a = R() * 6.28, len = (26 + R() * 62) * k; for (let i = 0, n = R() < 0.3 ? 6 : 2; i < n; i++) fern(X, Y, a + (i * 6.283) / n, n > 2 ? len * 0.55 : len, t + 0.06, 1.4, n > 2 ? 1 : 0); }
      }
      segs.sort((a, b) => a.t - b.t);
    };
    const haze = document.createElement("canvas"); haze.width = haze.height = 64; { const q = haze.getContext("2d")!, d = q.createRadialGradient(32, 32, 0, 32, 32, 32); d.addColorStop(0, "#eaf5fc"); d.addColorStop(0.5, "#eaf5fc88"); d.addColorStop(1, "#eaf5fc00"); q.fillStyle = d; q.fillRect(0, 0, 64, 64); }
    const size = () => { const nw = innerWidth, nh = c.clientHeight || innerHeight; if (nw === w && nh === h) return; w = nw; h = nh; const k = Math.min(devicePixelRatio || 1, 1.5); c.width = Math.round(w * k); c.height = Math.round(h * k); g.setTransform(k, 0, 0, k, 0, 0); g.lineCap = "round"; state = "trong"; };
    const busy = () => document.hidden || "gau" in document.documentElement.dataset || !!document.querySelector('dialog[open],.yt-box,.ring,.gift-card,.case,.bear[class*=" "],video,textarea:focus,input:focus');
    const grow = (now: number) => {
      if (last && now - last < 48) { raf = requestAnimationFrame(grow); return; } // 20 hình mỗi giây là đủ mượt
      p += last ? Math.min(0.1, (now - last) / 1000) / GROW : 0; last = now;
      for (; done < segs.length && segs[done].t <= p; done++) {
        const s = segs[done]; if (s.haze) { g.globalAlpha = s.haze; g.drawImage(haze, s.x - s.w, s.y - s.w, s.w * 2, s.w * 2); continue; }
        g.globalAlpha = 0.28; g.strokeStyle = "#7fa9c4"; g.lineWidth = s.w + 0.8; g.beginPath(); g.moveTo(s.x + 0.7, s.y + 0.9); g.lineTo(s.X + 0.7, s.Y + 0.9); g.stroke();
        g.globalAlpha = 0.9; g.strokeStyle = "#fff"; g.lineWidth = s.w; g.beginPath(); g.moveTo(s.x, s.y); g.lineTo(s.X, s.Y); g.stroke();
      }
      g.globalAlpha = 1; if (done < segs.length) raf = requestAnimationFrame(grow); else state = "du";
    };
    const freeze = () => {
      if (busy()) { wait(5000); return; }
      size(); g.clearRect(0, 0, w, h); plan(); done = p = last = 0; c.style.transition = "none"; c.style.opacity = "1"; state = "moc"; raf = requestAnimationFrame(grow);
    };
    const wait = (ms = IDLE) => { clearTimeout(idle); idle = window.setTimeout(freeze, ms); };
    const melt = (slow: boolean) => { if (state !== "moc" && state !== "du") return; cancelAnimationFrame(raf); state = "tan"; c.style.transition = slow ? "opacity 9s ease-in 4s" : "opacity 2.4s ease-in .5s"; c.style.opacity = "0"; };
    const crack = (x: number, y: number) => {
      const lines: number[][][] = []; for (let i = 0, n = 9; i < n; i++) { let a = (i / n) * 6.283 + (R() - 0.5) * 0.5, X = x, Y = y; const l = [[X, Y]]; for (let m = 0, len = between(0.25, 0.7) * Math.max(w, h); m < len;) { const s = between(18, 60); a += (R() - 0.5) * 0.7; X += Math.cos(a) * s; Y += Math.sin(a) * s; m += s; l.push([X, Y]); if (R() < 0.3) { const b = a + (R() < 0.5 ? -1 : 1) * between(0.5, 1), q = between(20, 90); lines.push([[X, Y], [X + Math.cos(b) * q, Y + Math.sin(b) * q]]); } } lines.push(l); }
      for (const [mode, color, lw, o] of [["destination-out", "#000", 3.2, 0], ["source-over", "#ffffff", 1.2, 2]] as const) { g.globalCompositeOperation = mode; g.strokeStyle = color; g.lineWidth = lw; g.globalAlpha = 0.95; for (const l of lines) { g.beginPath(); l.forEach(([X, Y], i) => (i ? g.lineTo(X + o, Y + o) : g.moveTo(X + o, Y + o))); g.stroke(); } }
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1;
    };
    const wipe = (x: number, y: number) => {
      if (state === "trong") { px = x; py = y; return; }
      const ox = Math.hypot(x - px, y - py) < 160 && px >= 0 ? px : x, oy = ox === px ? py : y;
      g.globalCompositeOperation = "destination-out";
      for (const [lw, a] of [[78, 0.35], [58, 0.6], [44, 1]]) { g.globalAlpha = a; g.lineWidth = lw; g.beginPath(); g.moveTo(ox, oy); g.lineTo(x + 0.01, y); g.stroke(); }
      g.globalCompositeOperation = "source-over"; g.globalAlpha = 1; px = x; py = y;
    };
    let guard = false;
    const poke = () => { melt(false); wait(); }, rub = () => { melt(true); wait(); };
    const press = (e: PointerEvent) => { guard = (state === "moc" || state === "du") && p > 0.45; if (guard && e.pointerType === "mouse") { crack(e.clientX, e.clientY); poke(); } else if (!guard) poke(); };
    // chạm lúc băng dày: chỉ làm nứt băng, không lọt xuống nút bên dưới
    const click = (e: MouseEvent) => { if (!guard || !e.detail) return; guard = false; e.preventDefault(); e.stopPropagation(); if (state === "moc" || state === "du") { crack(e.clientX, e.clientY); poke(); } };
    const mouse = (e: PointerEvent) => { if (e.pointerType === "touch" || (e.clientX === px && e.clientY === py)) return; wipe(e.clientX, e.clientY); rub(); };
    const touch = (e: TouchEvent) => { const t = e.touches[0]; if (!t) return; if (e.type === "touchstart") { px = t.clientX; py = t.clientY; return; } if (state !== "trong" && Math.hypot(t.clientX - px, t.clientY - py) < 5) return; guard = false; wipe(t.clientX, t.clientY); rub(); }, lift = () => { px = py = -1; };
    const seen = () => { if (document.hidden) { clearTimeout(idle); cancelAnimationFrame(raf); if (state === "moc") state = "du"; } else wait(); };
    const o = { passive: true };
    addEventListener("pointermove", mouse, o); addEventListener("touchstart", touch, o); addEventListener("touchmove", touch, o); addEventListener("touchend", lift, o); addEventListener("scroll", poke, o); addEventListener("keydown", poke); addEventListener("pointerdown", press, o); addEventListener("click", click, true); addEventListener("resize", size); document.addEventListener("visibilitychange", seen);
    size(); wait();
    return () => { clearTimeout(idle); cancelAnimationFrame(raf); removeEventListener("pointermove", mouse); removeEventListener("touchstart", touch); removeEventListener("touchmove", touch); removeEventListener("touchend", lift); removeEventListener("scroll", poke); removeEventListener("keydown", poke); removeEventListener("pointerdown", press); removeEventListener("click", click, true); removeEventListener("resize", size); document.removeEventListener("visibilitychange", seen); };
  }, []);
  return <canvas ref={ref} className="frost" aria-hidden="true" />;
}
