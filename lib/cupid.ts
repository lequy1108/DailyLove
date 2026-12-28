import { ding } from "./scene";

/** Trò Cupid bắn tim, vẽ bằng canvas. Kéo dây cung ra sau rồi thả; chạm nhẹ thì tên bay thẳng tới chỗ chạm. */
export const ROUND = 45;
export type Kind = "hong" | "vang" | "doi" | "vo";
export const POINTS: Record<Kind, number> = { hong: 10, vang: 30, doi: 50, vo: -20 };
export type State = { score: number; left: number; combo: number };
type Target = { k: Kind; x: number; y: number; vx: number; vy: number; r: number; p: number; amp: number };
type Arrow = { x: number; y: number; vx: number; vy: number; hit: number };
type Bit = { x: number; y: number; vx: number; vy: number; r: number; a: number; life: number; c: string };
type Word = { x: number; y: number; t: string; c: string; life: number };
const R = Math.random, between = (a: number, b: number) => a + R() * (b - a), G = 260, FAST = 980;
/** Hệ số nhân theo chuỗi trúng liên tiếp */
export const times = (combo: number) => (combo >= 12 ? 4 : combo >= 7 ? 3 : combo >= 3 ? 2 : 1);

export function startCupid(cv: HTMLCanvasElement, names: [string, string], tell: (s: State) => void, over: (score: number, best: number) => void) {
  const c = cv.getContext("2d")!, heart = new Path2D("M0 9.500C-13.500-1-10-10.500-4-10.500-1.200-10.500 0-8 0-7 0-8 1.200-10.500 4-10.500 10-10.500 13.500-1 0 9.500Z"), font = getComputedStyle(document.body).fontFamily, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0, h = 0, raf = 0, last = 0, left = ROUND, score = 0, combo = 0, top = 0, next = 0, wait = 0, shake = 0, clock = 0, done = false, said = "";
  let aim = { a: -Math.PI / 2, p: 0 }, pull: { x: number; y: number; px: number; py: number; id: number } | null = null, targets: Target[] = [], arrows: Arrow[] = [], bits: Bit[] = [], words: Word[] = [];
  const size = () => { const r = cv.getBoundingClientRect(), k = Math.min(2, devicePixelRatio || 1); w = r.width; h = r.height; cv.width = Math.round(w * k); cv.height = Math.round(h * k); c.setTransform(k, 0, 0, k, 0, 0); };
  const base = () => ({ x: w / 2, y: h - 62 }), say = () => { const s = { score, left: Math.ceil(left), combo }, key = `${s.score}|${s.left}|${s.combo}`; if (key !== said) { said = key; tell(s); } };
  const spawn = () => {
    const go = 1 - left / ROUND, d = R(), k: Kind = d < 0.09 ? "doi" : d < 0.22 ? "vang" : d < 0.36 + go * 0.08 ? "vo" : "hong", side = R() < 0.5 ? -1 : 1, r = { hong: between(19, 25), vang: 15, doi: 27, vo: 22 }[k];
    const speed = (k === "vang" ? 150 : k === "doi" ? 62 : 82) * (1 + go * 0.7) * between(0.85, 1.2) * Math.min(1.15, 0.72 + w / 1600);
    if (k === "hong" && R() < 0.45) targets.push({ k, x: between(30, w - 30), y: h * 0.72, vx: between(-14, 14), vy: -speed * 0.8, r, p: R() * 6, amp: between(12, 28) }); // bay từ dưới lên như bóng
    else targets.push({ k, x: side > 0 ? -40 : w + 40, y: between(h * 0.12, h * 0.56), vx: side * speed, vy: 0, r, p: R() * 6, amp: between(6, 20) });
  };
  const fire = (a: number, p: number) => { if (done || wait > 0) return; const b = base(), v = FAST * (0.45 + 0.55 * p); arrows.push({ x: b.x + Math.cos(a) * 46, y: b.y - 14 + Math.sin(a) * 46, vx: Math.cos(a) * v, vy: Math.sin(a) * v, hit: 0 }); wait = 0.24; ding(0); };
  /** Góc bắn để tên rơi đúng chỗ chạm, có tính trọng lực */
  const toward = (x: number, y: number) => { const b = base(), dx = x - b.x, dy = y - b.y + 14, t = Math.hypot(dx, dy) / FAST; return Math.atan2(dy - 0.5 * G * t * t, dx); };
  const clampA = (a: number) => { let q = a; if (q > Math.PI / 2) q -= Math.PI * 2; return Math.max(-Math.PI + 0.12, Math.min(-0.12, q)); };
  const at = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  const down = (e: PointerEvent) => { if (e.button || pull) return; const p = at(e); pull = { ...p, px: p.x, py: p.y, id: e.pointerId }; cv.setPointerCapture(e.pointerId); };
  const move = (e: PointerEvent) => {
    const p = at(e); if (!pull) { if (e.pointerType === "mouse") aim = { a: clampA(toward(p.x, p.y)), p: 0 }; return; }
    if (e.pointerId !== pull.id) return; pull.px = p.x; pull.py = p.y; const dx = pull.x - p.x, dy = pull.y - p.y, n = Math.hypot(dx, dy); if (n > 12) aim = { a: clampA(Math.atan2(dy, dx)), p: Math.min(1, n / 120) };
  };
  const up = (e: PointerEvent) => { if (!pull || e.pointerId !== pull.id) return; const n = Math.hypot(pull.x - pull.px, pull.y - pull.py), p = pull; pull = null; if (e.type === "pointercancel") { aim.p = 0; return; } if (n > 12) fire(aim.a, aim.p); else { aim = { a: clampA(toward(p.x, p.y)), p: 0 }; fire(aim.a, 1); } aim.p = 0; };
  const keys = new Set<string>(), kd = (e: KeyboardEvent) => { if (["ArrowLeft", "ArrowRight", " "].includes(e.key)) { e.preventDefault(); if (e.key === " " && !e.repeat) fire(aim.a, 1); else keys.add(e.key); } }, ku = (e: KeyboardEvent) => keys.delete(e.key);

  const pop = (t: Target, a: Arrow) => {
    a.hit++; if (t.k === "vo") { combo = 0; shake = calm ? 0 : 0.35; } else { combo++; top = Math.max(top, combo); }
    const got = t.k === "vo" ? POINTS.vo : (POINTS[t.k] + (a.hit > 1 ? 10 * (a.hit - 1) : 0)) * times(combo); score = Math.max(0, score + got); // một mũi tên xuyên nhiều tim được cộng thêm
    ding(t.k === "vo" ? 0 : Math.min(5, 1 + (combo % 5))); words.push({ x: t.x, y: t.y - t.r, t: `${got > 0 ? "+" : ""}${got}`, c: t.k === "vo" ? "#ffd2d2" : t.k === "vang" ? "#ffe07a" : "#fff", life: 1 });
    const col = { hong: ["#ff5f8a", "#ff9db4"], vang: ["#ffd34e", "#fff0b0"], doi: ["#ff5f8a", "#ffd34e", "#fff"], vo: ["#7d6a86", "#a897b0"] }[t.k]; for (let i = 0; i < (t.k === "doi" ? 26 : 13); i++) { const q = R() * 6.28, v = between(40, 210); bits.push({ x: t.x, y: t.y, vx: Math.cos(q) * v, vy: Math.sin(q) * v - 40, r: between(0.25, 0.6), a: R() * 6, life: 1, c: col[i % col.length] }); }
  };
  const bow = () => {
    const b = base(), a = aim.a, back = aim.p * 20; c.save(); c.translate(b.x, b.y);
    // đám mây của Cupid
    c.fillStyle = "#fff"; c.globalAlpha = 0.95; c.beginPath(); for (const [x, y, r] of [[-44, 40, 20], [-20, 32, 25], [10, 30, 28], [38, 38, 22], [0, 48, 30]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.3); } c.fill(); c.globalAlpha = 1;
    const flap = Math.sin(clock * 9) * 0.16; for (const m of [-1, 1]) { c.save(); c.scale(m, 1); c.translate(13, 6); c.rotate(-0.25 + flap); c.fillStyle = "#fff6fa"; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(12, -26, 38, -20); c.quadraticCurveTo(36, -10, 28, -6); c.quadraticCurveTo(28, 2, 18, 4); c.quadraticCurveTo(12, 10, 0, 8); c.fill(); c.restore(); }
    c.fillStyle = "#ffd9bd"; c.beginPath(); c.roundRect(-14, -2, 28, 30, 13); c.fill(); c.fillStyle = "#ff7d9c"; c.beginPath(); c.roundRect(-15, 14, 30, 16, 8); c.fill();
    c.fillStyle = "#ffd9bd"; c.beginPath(); c.arc(0, -20, 20, 0, 6.3); c.fill(); c.fillStyle = "#e0a54a"; c.beginPath(); for (const [x, y, r] of [[-15, -31, 8], [-6, -38, 9], [5, -39, 9], [15, -32, 8], [-19, -22, 5], [19, -22, 5]]) { c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.3); } c.fill();
    c.fillStyle = "#2a1d18"; for (const x of [-7, 7]) { c.beginPath(); c.ellipse(x + Math.cos(a) * 1.6, -19 + Math.sin(a) * 1.2, 2.3, 3, 0, 0, 6.3); c.fill(); } c.fillStyle = "#ff8f86aa"; for (const x of [-12, 12]) { c.beginPath(); c.ellipse(x, -13, 3.4, 2.1, 0, 0, 6.3); c.fill(); } c.strokeStyle = "#a4473c"; c.lineWidth = 1.7; c.lineCap = "round"; c.beginPath(); c.arc(0, -14, 3.4, 0.35, 2.8); c.stroke();
    c.translate(0, -14); c.rotate(a); c.strokeStyle = "#ffd9bd"; c.lineWidth = 8; c.lineCap = "round"; c.beginPath(); c.moveTo(20, 7); c.lineTo(56, 2); c.stroke(); c.translate(30, 0); c.strokeStyle = "#ffe0b0"; c.lineWidth = 1.6; c.beginPath(); c.moveTo(14, -30); c.lineTo(12 - back, 0); c.lineTo(14, 30); c.stroke(); c.strokeStyle = "#c9702f"; c.lineWidth = 5; c.beginPath(); c.moveTo(14, -30); c.quadraticCurveTo(24, -20, 30, 0); c.quadraticCurveTo(24, 20, 14, 30); c.stroke();
    if (wait <= 0.08) { c.translate(12 - back, 0); shaft(); } c.fillStyle = "#ffd9bd"; c.beginPath(); c.arc(wait <= 0.08 ? 0 : 12, 0, 4.6, 0, 6.3); c.fill(); c.restore();
  };
  const shaft = () => { c.strokeStyle = "#fff3dc"; c.lineWidth = 3; c.lineCap = "round"; c.beginPath(); c.moveTo(0, 0); c.lineTo(38, 0); c.stroke(); c.fillStyle = "#ff3f74"; c.save(); c.translate(42, 0); c.rotate(-Math.PI / 2); c.scale(0.62, 0.62); c.rotate(Math.PI); c.fill(heart); c.restore(); c.strokeStyle = "#ffb3c4"; c.lineWidth = 2.4; c.beginPath(); for (const x of [0, 5, 10]) { c.moveTo(x, 0); c.lineTo(x - 5, -5); c.moveTo(x, 0); c.lineTo(x - 5, 5); } c.stroke(); };
  const drawHeart = (x: number, y: number, k: number, f: string, rot = 0) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(k, k); c.fillStyle = f; c.fill(heart); c.fillStyle = "#ffffff70"; c.beginPath(); c.ellipse(-5, -5.5, 2.2, 1.4, -0.7, 0, 6.3); c.fill(); c.restore(); };
  const drawTarget = (t: Target) => {
    const y = t.y, k = t.r / 10, rot = Math.sin(t.p) * 0.12;
    if (t.k === "doi") { drawHeart(t.x - 15, y, k * 0.92, "#ff6b92", -0.18); drawHeart(t.x + 15, y + 3, k * 0.92, "#e8336d", 0.18); c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; for (const [i, n] of names.entries()) { let z = 15; c.font = `900 ${z}px ${font}`; while (z > 8 && c.measureText(n).width > 34) c.font = `900 ${--z}px ${font}`; c.fillText(n, t.x + (i ? 17 : -17), y + (i ? 2 : -1)); } return; }
    if (t.k === "vang") { c.save(); c.globalAlpha = 0.35 + 0.15 * Math.sin(t.p * 3); c.fillStyle = "#ffe9a0"; c.beginPath(); c.arc(t.x, y, t.r * 1.7, 0, 6.3); c.fill(); c.restore(); }
    drawHeart(t.x, y, k, t.k === "vang" ? "#ffc02e" : t.k === "vo" ? "#75627f" : "#ff5f8a", rot);
    if (t.k === "vo") { c.save(); c.translate(t.x, y); c.rotate(rot); c.scale(k, k); c.strokeStyle = "#e9dff0"; c.lineWidth = 1.5; c.lineJoin = "round"; c.beginPath(); c.moveTo(0.5, -7.5); c.lineTo(-2.4, -3); c.lineTo(2, -0.5); c.lineTo(-1.4, 3.4); c.lineTo(0, 8.4); c.stroke(); c.restore(); }
  };
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame); const dt = Math.min(0.04, (now - (last || now)) / 1000); last = now; clock += dt;
    if (!done) { left = Math.max(0, left - dt); next -= dt; if (next <= 0) { spawn(); next = between(0.42, 0.85) * (0.6 + 0.4 * (left / ROUND)); } if (keys.has("ArrowLeft")) aim.a = clampA(aim.a - dt * 1.9); if (keys.has("ArrowRight")) aim.a = clampA(aim.a + dt * 1.9); }
    wait = Math.max(0, wait - dt); shake = Math.max(0, shake - dt);
    c.clearRect(0, 0, w, h); c.save(); if (shake) c.translate(between(-5, 5) * shake * 3, between(-5, 5) * shake * 3);
    for (const t of targets) { t.p += dt * 2.2; t.x += t.vx * dt + (t.vy ? Math.cos(t.p) * t.amp * dt : 0); t.y += t.vy * dt + (t.vy ? 0 : Math.cos(t.p) * t.amp * dt * 1.6); if (t.vy && t.y > h * 0.62) { c.globalAlpha = Math.max(0, Math.min(1, (h * 0.72 - t.y) / (h * 0.08))); } drawTarget(t); c.globalAlpha = 1; }
    if (aim.p > 0.02 && !done) { const b = base(), v = FAST * (0.45 + 0.55 * aim.p); c.fillStyle = "#fff"; for (let i = 1; i < 13; i++) { const t = i * 0.045, x = b.x + Math.cos(aim.a) * (46 + v * t), y = b.y - 14 + Math.sin(aim.a) * (46 + v * t) + 0.5 * G * t * t; c.globalAlpha = 0.85 * (1 - i / 14); c.beginPath(); c.arc(x, y, 3, 0, 6.3); c.fill(); } c.globalAlpha = 1; }
    arrows = arrows.filter((a) => {
      const n = 3; for (let i = 0; i < n; i++) { a.vy += (G * dt) / n; a.x += (a.vx * dt) / n; a.y += (a.vy * dt) / n; const q = Math.hypot(a.vx, a.vy) || 1, tx = a.x + (a.vx / q) * 30, ty = a.y + (a.vy / q) * 30; targets = targets.filter((t) => { if (done || Math.abs(tx - t.x) > (t.k === "doi" ? t.r * 1.55 : t.r * 1.12) || Math.abs(ty - t.y) > t.r * 1.12) return true; pop(t, a); return false; }); }
      c.save(); c.translate(a.x, a.y); c.rotate(Math.atan2(a.vy, a.vx)); shaft(); c.restore();
      const gone = a.x < -60 || a.x > w + 60 || a.y > h + 40 || a.y < -h * 0.6; if (gone && !a.hit) combo = 0; return !gone; // bắn trượt thì đứt chuỗi
    });
    targets = targets.filter((t) => (t.vy ? t.y > -40 : t.vx > 0 ? t.x < w + 60 : t.x > -60));
    bits = bits.filter((b) => { b.life -= dt * 1.5; b.vy += 320 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += dt * 4; if (b.life <= 0) return false; c.globalAlpha = b.life; drawHeart(b.x, b.y, b.r, b.c, b.a); c.globalAlpha = 1; return true; });
    bow();
    words = words.filter((q) => { q.life -= dt * 1.1; q.y -= dt * 42; if (q.life <= 0) return false; c.globalAlpha = Math.min(1, q.life * 2); c.font = `900 24px ${font}`; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 5; c.lineJoin = "round"; c.strokeStyle = "#5a1236"; c.strokeText(q.t, q.x, q.y); c.fillStyle = q.c; c.fillText(q.t, q.x, q.y); c.globalAlpha = 1; return true; });
    c.restore(); if (!done) say();
    if (left <= 0 && !done) { done = true; pull = null; aim.p = 0; setTimeout(() => over(score, top), 900); }
  };
  const pause = () => { last = 0; }; // rời tab thì đồng hồ dừng theo
  size(); const ro = new ResizeObserver(size); ro.observe(cv); raf = requestAnimationFrame(frame);
  cv.addEventListener("pointerdown", down); cv.addEventListener("pointermove", move); cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up); cv.addEventListener("keydown", kd); cv.addEventListener("keyup", ku); document.addEventListener("visibilitychange", pause);
  return () => { cancelAnimationFrame(raf); ro.disconnect(); cv.removeEventListener("pointerdown", down); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerup", up); cv.removeEventListener("pointercancel", up); cv.removeEventListener("keydown", kd); cv.removeEventListener("keyup", ku); document.removeEventListener("visibilitychange", pause); };
}
