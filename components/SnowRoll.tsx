"use client";
import { useEffect, useRef } from "react";
import { shoot } from "@/lib/scene";
import { drawRoll } from "@/lib/roll";

type Ball = { x: number; r: number; v: number; a: number; held: number | null; idle: number; stay?: boolean };
type Ledge = { el: Element; c: HTMLCanvasElement; g: CanvasRenderingContext2D; hit: HTMLDivElement; w: number; x: number; y: number; round: number; th: Float32Array; full: Float32Array; drip: Float32Array; balls: Ball[]; dirty: boolean; refill: number };
const STEP = 3, PAD = 44, UP = 86, DOWN = 40, BIG = 36, CARDS = "main :is(.card,.next,.mails):not(.gift-card)", R = Math.random;

/** Tuyết đọng trên mép thẻ. Kéo ngang thì cuộn thành quả cầu, để lại vệt trống; tuyết đầy lại dần. */
export function SnowRoll() {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement, layer = box.current!, kept = new WeakMap<Element, Ledge>(), live = new Set<Ledge>();
    let raf = 0, last = 0, snow = -1, dark = false, checked = 0, invited = false; root.dataset.roll = "";

    // ---------- Dựng mép tuyết cho từng thẻ ----------
    const shape = (l: Ledge, w: number) => {
      const n = Math.ceil(w / STEP) + 1, s = R() * 40, old = l.th; l.w = w; l.th = new Float32Array(n); l.full = new Float32Array(n); l.drip = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const x = i * STEP, e = Math.max(0, Math.min(1, (Math.min(x, w - x) - 5) / 30)), k = Math.sqrt(e * (2 - e));
        l.full[i] = k * (12.5 + 2.6 * Math.sin(x / 37 + s) + 1.8 * Math.sin(x / 15 + s * 2) + 1.6 * Math.sin(x / 83 + s));
        l.drip[i] = k * (3.6 + 2.2 * Math.sin(x / 21 + s * 3) + 1.5 * Math.sin(x / 9.5 + s));
        l.th[i] = old.length ? Math.min(l.full[i], old[Math.min(i, old.length - 1)]) : l.full[i];
      }
    };
    const make = (el: Element): Ledge => {
      const c = document.createElement("canvas"), hit = document.createElement("div"); hit.className = "roll-hit";
      const l: Ledge = { el, c, g: c.getContext("2d")!, hit, w: 0, x: 0, y: 0, round: Math.min(40, parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0), th: new Float32Array(0), full: new Float32Array(0), drip: new Float32Array(0), balls: [], dirty: true, refill: 0 };
      grab(l); kept.set(el, l); return l;
    };
    /** Xếp lại vị trí theo thẻ. Trả về true nếu có gì vừa đổi. */
    const sync = () => {
      let moved = false; const seen = new Set<Ledge>(), sx = scrollX, sy = scrollY, s = parseFloat(root.style.getPropertyValue("--snow") || "1"), night = root.dataset.sky === "dem";
      if (Math.abs(s - snow) > 0.012 || night !== dark) { snow = s; dark = night; live.forEach((l) => { l.dirty = true; }); }
      document.querySelectorAll(CARDS).forEach((el) => {
        if (el.parentElement?.closest(".card")) return;
        const r = el.getBoundingClientRect(); if (r.width < 60 || r.bottom < -500 || r.top > innerHeight + 500) return;
        const l = kept.get(el) ?? make(el), w = Math.round(r.width), x = Math.round(r.left + sx), y = Math.round(r.top + sy); seen.add(l);
        if (!live.has(l)) { live.add(l); layer.append(l.c, l.hit); l.dirty = true; moved = true; }
        if (w !== l.w) {
          shape(l, w); const k = Math.min(2, devicePixelRatio || 1); l.c.width = (w + PAD * 2) * k; l.c.height = (UP + DOWN) * k; l.c.style.width = `${w + PAD * 2}px`; l.c.style.height = `${UP + DOWN}px`; l.hit.style.width = `${w}px`; l.g.setTransform(k, 0, 0, k, 0, 0); l.dirty = moved = true;
          l.balls = l.balls.filter((b) => b.x < w);
          // một quả cầu nhỏ nằm sẵn như lời mời
          if (!invited && !location.pathname.startsWith("/thu") && w > 200) { invited = true; l.balls.push({ x: w * 0.8, r: 10, v: 0, a: 0.6, held: null, idle: 0, stay: true }); }
        }
        if (x !== l.x || y !== l.y) { l.x = x; l.y = y; l.c.style.transform = `translate(${x - PAD}px,${y - UP}px)`; l.hit.style.transform = `translate(${x}px,${y - 18}px)`; moved = true; }
      });
      live.forEach((l) => { if (!seen.has(l)) { live.delete(l); l.c.remove(); l.hit.remove(); } });
      return moved;
    };

    // ---------- Vẽ ----------
    const sag = (l: Ledge, x: number) => { const q = l.round, d = Math.min(x, l.w - x); return d >= q ? 0 : q - Math.sqrt(Math.max(0, q * q - (q - Math.max(0, d)) ** 2)); }; // mặt thẻ cong xuống ở góc
    const at = (l: Ledge, x: number) => l.th[Math.max(0, Math.min(l.th.length - 1, Math.round(x / STEP)))] * snow;
    const rest = (l: Ledge, b: Ball) => UP + sag(l, b.x) - at(l, b.x) * 0.55 - b.r + 1;
    const draw = (l: Ledge) => {
      const g = l.g, n = l.th.length; l.dirty = false; g.clearRect(0, 0, l.w + PAD * 2, UP + DOWN); g.save(); g.translate(PAD, 0);
      if (snow > 0.02) {
        g.beginPath();
        for (let i = 0; i < n; i++) { const x = Math.min(l.w, i * STEP), y = UP + sag(l, x) - l.th[i] * snow; g[i ? "lineTo" : "moveTo"](x, y); }
        for (let i = n - 1; i >= 0; i--) { const x = Math.min(l.w, i * STEP), t = l.th[i] * snow; g.lineTo(x, UP + sag(l, x) + l.drip[i] * Math.min(1, t / 7)); }
        g.closePath(); const d = g.createLinearGradient(0, UP - 15, 0, UP + 8);
        for (const [o, c] of (dark ? [[0, "#f2f7ff"], [0.6, "#d9e5f5"], [1, "#a9bddb"]] : [[0, "#ffffff"], [0.6, "#f6fafc"], [1, "#c3d8e5"]]) as [number, string][]) d.addColorStop(o, c);
        g.fillStyle = d; g.fill();
      }
      for (const b of l.balls) { const y = rest(l, b); g.globalAlpha = 0.22; g.fillStyle = "#23405c"; g.beginPath(); g.ellipse(b.x, y + b.r - 1, b.r * 0.8, Math.max(1.2, b.r * 0.13), 0, 0, 7); g.fill(); g.globalAlpha = 1; drawRoll(g, b.x, y, b.r, b.a, dark); }
      g.restore();
    };

    // ---------- Lăn ----------
    const eat = (l: Ledge, b: Ball, from: number, to: number) => {
      const lo = Math.max(0, Math.floor((Math.min(from, to) - b.r * 0.35) / STEP)), hi = Math.min(l.th.length - 1, Math.ceil((Math.max(from, to) + b.r * 0.35) / STEP)); let got = 0;
      for (let i = Math.max(0, lo - 6); i <= Math.min(l.th.length - 1, hi + 6); i++) {
        const out = Math.max(lo - i, i - hi, 0), crumbs = Math.max(0, 2.1 * Math.sin(i * 0.31) * Math.sin(i * 0.083 + 1) - 0.3), keep = out ? l.full[i] * (out / 7) ** 0.7 : Math.min(l.full[i], crumbs); // hai bên vết xúc dốc thoải
        if (l.th[i] > keep) { got += l.th[i] - keep; l.th[i] = keep; }
      }
      if (!got) return; l.refill = 6; b.r = Math.min(BIG, Math.sqrt(b.r * b.r + got * STEP * snow * 0.17));
      if (R() < 0.35) shoot({ k: "van", x: l.x - scrollX + to, y: l.y - scrollY - 6, v: Math.sign(to - from) * 90 });
    };
    const drop = (l: Ledge, b: Ball, vy = 0) => { l.balls.splice(l.balls.indexOf(b), 1); shoot({ k: "lan", x: l.x - scrollX + b.x, y: l.y - scrollY + rest(l, b) - UP, r: b.r, vx: b.v, vy, a: b.a }); };
    const step = (l: Ledge, dt: number) => {
      let busy = false;
      for (const b of [...l.balls]) {
        const was = b.x;
        if (b.held !== null) { const d = Math.max(-1500 * dt, Math.min(1500 * dt, (b.held - b.x) * Math.min(1, dt * 22))); b.x += d; b.v = b.v * 0.7 + (d / dt) * 0.3; b.idle = 0; busy = true; }
        else if (b.v) { if (b.x < 12) b.v -= 260 * dt; else if (b.x > l.w - 12) b.v += 260 * dt; b.v *= Math.exp(-dt * 1.25); if (Math.abs(b.v) < 7) b.v = 0; b.x += b.v * dt; busy = true; }
        else if (!b.stay && (b.idle += dt) > 25) { b.r -= dt * 3; if (b.r < 4) l.balls.splice(l.balls.indexOf(b), 1); busy = true; }
        if (b.x !== was) { b.a += (b.x - was) / b.r; eat(l, b, was, b.x); b.stay = false; }
        if (b.x < 1 || b.x > l.w - 1) { drop(l, b); busy = true; }
      }
      // hai quả chạm nhau thì dính thành một
      for (const b of [...l.balls]) for (const o of l.balls) if (o !== b && l.balls.includes(b) && o.held === null && Math.abs(o.x - b.x) < (o.r + b.r) * 0.8) { b.r = Math.min(BIG, Math.cbrt(b.r ** 3 + o.r ** 3)); l.balls.splice(l.balls.indexOf(o), 1); busy = true; break; }
      if (l.refill > 0) { l.refill -= dt; } // vừa lăn xong thì chờ vài giây rồi tuyết mới đầy lại
      else for (let i = 0; i < l.th.length; i++) if (l.th[i] < l.full[i]) { l.th[i] = Math.min(l.full[i], l.th[i] + dt * 0.42); l.dirty = true; }
      if (busy) l.dirty = true; return busy;
    };
    const grab = (l: Ledge) => {
      let ball: Ball | null = null, x0 = 0, y0 = 0, went = 0, py = 0, vy = 0, pt = 0;
      const X = (e: PointerEvent) => e.clientX + scrollX - l.x;
      l.hit.addEventListener("pointerdown", (e) => {
        if (e.button || ball) return; const x = X(e); x0 = e.clientX; y0 = py = e.clientY; went = vy = 0; pt = e.timeStamp;
        ball = l.balls.find((b) => Math.abs(b.x - x) < b.r + 16) ?? null;
        if (!ball && snow > 0.15 && at(l, x) > 2.5) { ball = { x, r: 5, v: 0, a: 0, held: null, idle: 0 }; if (l.balls.length > 2) l.balls.shift(); l.balls.push(ball); }
        if (ball) { l.hit.setPointerCapture(e.pointerId); ball.held = ball.x; l.hit.classList.add("on"); wake(); }
      });
      l.hit.addEventListener("pointermove", (e) => {
        if (!ball) return; went = Math.max(went, Math.hypot(e.clientX - x0, e.clientY - y0)); if (ball.held !== null) ball.held = X(e);
        const d = Math.max(1, e.timeStamp - pt); vy = vy * 0.6 + ((e.clientY - py) / d) * 400; py = e.clientY; pt = e.timeStamp;
        if (!l.balls.includes(ball)) ball = null; // đã rơi khỏi mép
      });
      const up = (e: PointerEvent) => {
        l.hit.classList.remove("on"); const b = ball; ball = null; if (!b) return; b.held = null;
        if (went < 5 && b.r <= 5) { l.balls = l.balls.filter((o) => o !== b); l.dirty = true; }
        else if (e.type === "pointerup" && vy < -420 && e.timeStamp - pt < 90 && l.balls.includes(b)) drop(l, b, Math.max(-1100, vy)); // hất lên thì ném đi
        else b.v = Math.max(-900, Math.min(900, b.v)); wake();
      };
      l.hit.addEventListener("pointerup", up); l.hit.addEventListener("pointercancel", up);
      // chạm mà không kéo: chuyển cho nút hay liên kết nằm bên dưới
      l.hit.addEventListener("click", (e) => { if (went >= 5) return; const under = document.elementsFromPoint(e.clientX, e.clientY).find((n) => !layer.contains(n)); under?.closest<HTMLElement>("a,button,label")?.click(); });
    };

    const frame = (now: number) => {
      const dt = last ? Math.min(0.25, (now - last) / 1000) : 0.016; last = now; let busy = false;
      if (now - checked > 250) { checked = now; if (sync()) checked = 0; }
      live.forEach((l) => { if (step(l, dt)) busy = true; if (l.dirty) draw(l); });
      raf = 0; if (busy || !checked) wake(); else { clearTimeout(nap); nap = window.setTimeout(wake, 180); }
    };
    let nap = 0; const wake = () => { clearTimeout(nap); if (!raf && !document.hidden) { if (performance.now() - last > 900) last = 0; raf = requestAnimationFrame(frame); } };
    // khi rảnh chỉ thức 5 lần mỗi giây, bù thời gian để tuyết vẫn đầy lại đúng nhịp
    const see = () => { if (!document.hidden) wake(); }, now = () => { checked = 0; wake(); };
    addEventListener("resize", now); addEventListener("scroll", wake, { passive: true }); document.addEventListener("visibilitychange", see); wake();
    return () => { cancelAnimationFrame(raf); clearTimeout(nap); removeEventListener("resize", now); removeEventListener("scroll", wake); document.removeEventListener("visibilitychange", see); layer.replaceChildren(); delete root.dataset.roll; };
  }, []);
  return <div ref={box} className="roll" aria-hidden="true" />;
}
