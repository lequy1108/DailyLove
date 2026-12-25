import type { Theme } from "./dates";
import { boom, ground, type Burst, type Shot } from "./scene";
import { petalFloor } from "./petals";
import { drawRoll } from "./roll";

/** Hiệu ứng theo chủ đề, vẽ bằng canvas: thứ rơi trên trời (nằm sau nội dung), lớp tuyết ở đáy và các trò bấm nút (nằm trước). */
type Kind = "tuyet" | "canh" | "giay" | "tim";
const FALL: Partial<Record<Theme, Kind>> = { noel: "tuyet", tet: "canh", hoa: "canh", nammoi: "giay", sinhnhat: "giay", valentine: "tim", kyniem: "tim" };
export const actions: Record<Theme, string> = {
  noel: "Dọn tuyết", tet: "Đốt pháo", nammoi: "Bắn pháo hoa", valentine: "Thả tim bay", kyniem: "Thả tim bay", hoa: "Gọi gió", sinhnhat: "Bắn pháo giấy", thuong: "Gọi mèo",
};
type Flake = { x: number; y: number; z: number; r: number; a: number; spin: number; p: number; c: string; star: boolean; land?: number };
type Bit = { x: number; y: number; vx: number; vy: number; g: number; drag: number; r: number; life: number; max: number; a: number; spin: number; c: string; k: "bui" | "vun" | "tia" | "giay" | "canh" | "tim" | "qua" | "sao"; flutter?: number; floor?: number };
const R = Math.random, between = (a: number, b: number) => a + R() * (b - a), pick = <T,>(l: T[]) => l[Math.floor(R() * l.length)];
const PETAL = "M0-8C7-4 6 5 0 8-6 5-7-4 0-8Z", HEART = "M0 8C-12-1-9-9-3.500-9-1-9 0-7 0-6 0-7 1-9 3.500-9 9-9 12-1 0 8Z", KEY = "tuyet-day";
const FULL_AWAY = 6 * 3600, FULL_OPEN = 200; // giây để tuyết đầy: khi đóng app, khi đang mở

export function startWeather(sky: HTMLCanvasElement, front: HTMLCanvasElement | null, mover: HTMLElement | null, theme: Theme, reduced: boolean) {
  const kind = FALL[theme], S = sky.getContext("2d")!, G = front?.getContext("2d") ?? null, snowy = theme === "noel" && !!G;
  const css = getComputedStyle(document.documentElement), colors = theme === "tet" ? ["#ff9dba", "#ffc4d4", "#f2668e"] : ["--o1", "--o2", "--o3"].map((v) => css.getPropertyValue(v).trim() || "#fff");
  const petal = new Path2D(PETAL), heart = new Path2D(HEART);
  let w = 0, h = 0, raf = 0, last = 0, t = R() * 100, gust = 0, wind = 0, bits: Bit[] = [], litter: Bit[] = [], flakes: Flake[] = [];
  const floor = theme === "tet" && front ? petalFloor(colors, reduced) : null; let blew = false;
  const later: { at: number; f(): void }[] = [], lights: { x: number; y: number; r: number; life: number }[] = [];

  // ---------- Bông tuyết mềm, vẽ sẵn một lần cho nhẹ máy ----------
  const sprite = (size: number, draw: (c: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d")!; g.translate(size / 2, size / 2); draw(g); return c; };
  const glow = (stops: [number, string][]) => sprite(64, (g) => { const d = g.createRadialGradient(0, 0, 0, 0, 0, 31); stops.forEach(([o, c]) => d.addColorStop(o, c)); g.fillStyle = d; g.fillRect(-32, -32, 64, 64); });
  const near = glow([[0, "#fff"], [0.45, "#fffffff2"], [0.72, "#ffffff80"], [1, "#fff0"]]), far = glow([[0, "#ffffffd9"], [0.4, "#ffffff80"], [1, "#fff0"]]);
  const crystal = sprite(64, (g) => { g.strokeStyle = "#fff"; g.lineCap = "round"; for (let i = 0; i < 6; i++) { g.rotate(Math.PI / 3); g.lineWidth = 3.4; g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -27); g.moveTo(0, -11); g.lineTo(6, -17); g.moveTo(0, -11); g.lineTo(-6, -17); g.moveTo(0, -18); g.lineTo(5, -23); g.moveTo(0, -18); g.lineTo(-5, -23); g.stroke(); } });

  // ---------- Lớp tuyết đọng: một dãy cột cao thấp ----------
  const STEP = 4; let col = new Float32Array(0), shape = new Float32Array(0), cap = new Float32Array(0), glints: { i: number; d: number; p: number }[] = [], dips: { i: number; r: number; k: number }[] = [];
  let depth = 0, shownDepth = -1, plow: { x: number; w: number; heap: number; from: number } | null = null;
  if (snowy) {
    let s = { d: 0.4, t: Date.now() }; try { s = JSON.parse(localStorage.getItem(KEY) ?? "") ?? s; } catch {}
    depth = Math.max(0, Math.min(1, s.d + Math.max(0, Date.now() - s.t) / 1000 / FULL_AWAY)) || 0;
  }
  const save = () => { if (snowy) try { localStorage.setItem(KEY, JSON.stringify({ d: depth, t: Date.now() })); } catch {} };
  const caps = (d: number) => { if (snowy && Math.abs(d - shownDepth) > 0.008) { shownDepth = d; document.documentElement.style.setProperty("--snow", d.toFixed(3)); } };
  const buildGround = () => {
    const n = Math.ceil(w / STEP) + 2, seed = 7.3, old = col; col = new Float32Array(n); shape = new Float32Array(n); cap = new Float32Array(n);
    const dock = Math.min(w - 24, 440) / 2 + 26;
    const high = Math.min(118, h * 0.15, w > 1279 ? Math.max(60, (w - 1040) * 0.25) : 118); // chỉ vùi một phần người tuyết hai bên
    for (let i = 0; i < n; i++) {
      const x = i * STEP; // tổng vài sóng lệch pha cho mặt tuyết gồ ghề tự nhiên
      shape[i] = 0.8 + 0.1 * Math.sin(x / 61 + seed) + 0.07 * Math.sin(x / 23 + seed * 2) + 0.05 * Math.sin(x / 131 + seed * 3);
      const out = Math.max(0, Math.min(1, (Math.abs(x - w / 2) - dock) / 150)), e = out * out * (3 - 2 * out);
      cap[i] = 50 + e * (high - 50); // thấp ở giữa để không che thanh điều hướng
      col[i] = old.length ? old[Math.min(i, old.length - 1)] : cap[i] * depth * shape[i];
    }
    dips = Array.from({ length: Math.round(w / 48) }, () => ({ i: Math.floor(R() * n), r: between(22, 74), k: between(0.35, 0.8) }));
    glints = Array.from({ length: Math.round(w / 26) }, () => ({ i: Math.floor(R() * n), d: between(3, 26), p: R() * 9 }));
  };
  const shade = glow([[0, "#9dbdd059"], [0.6, "#9dbdd026"], [1, "#9dbdd000"]]);
  const grain = snowy ? G!.createPattern(sprite(96, (g) => { for (let i = 0; i < 520; i++) { g.fillStyle = R() < 0.55 ? `rgba(133,168,190,${between(0.05, 0.2)})` : "rgba(255,255,255,.9)"; g.fillRect(between(-48, 48), between(-48, 48), between(0.6, 1.6), between(0.6, 1.4)); } }), "repeat") : null;
  const top = (i: number, heap = true) => {
    let y = col[i] ?? 0;
    if (plow && heap) { const d = i * STEP - plow.x; if (d > -8) y += plow.heap * Math.exp(-(((d - 20) / 27) ** 2)); }
    return y;
  };
  const drawSnow = (g: CanvasRenderingContext2D) => {
    const line = (k: number, plus: number, shift: number) => {
      g.beginPath(); g.moveTo(-9, h + 4); g.lineTo(-9, h - top(shift, !shift) * k - plus);
      for (let i = 0; i < col.length - 1; i++) { const a = h - top(Math.min(col.length - 1, i + shift), !shift) * k - plus, b = h - top(Math.min(col.length - 1, i + 1 + shift), !shift) * k - plus; g.quadraticCurveTo(i * STEP, a, (i + 0.5) * STEP, (a + b) / 2); }
      g.lineTo(w + 9, h + 4); g.closePath();
    };
    let peak = 0; for (let i = 0; i < col.length; i += 6) peak = Math.max(peak, top(i));
    if (peak < 0.6) return; const dark = document.documentElement.dataset.sky === "dem";
    line(1.06, Math.min(7, peak * 0.16), 9); g.fillStyle = dark ? "#8ea6c9" : "#d3e2ec"; g.fill();
    const d = g.createLinearGradient(0, h - peak, 0, h); for (const [o, c] of (dark ? [[0, "#e9f1fc"], [0.35, "#d6e2f4"], [1, "#a3b8d8"]] : [[0, "#fff"], [0.35, "#fbfdfe"], [1, "#dbe8f0"]]) as [number, string][]) d.addColorStop(o, c);
    line(1, 0, 0); g.fillStyle = d; g.fill();
    if (grain) { g.fillStyle = grain; g.fill(); }
    // gờ sáng ở mép và những hõm bóng mềm cho mặt tuyết có khối
    g.save(); g.clip(); for (const q of dips) { const y = top(q.i); if (y > 12) { g.globalAlpha = Math.min(0.5, y / 90); g.drawImage(shade, q.i * STEP - q.r, h - y * q.k - q.r * 0.2, q.r * 2, q.r * 0.5); } } g.restore();
    for (const q of glints) { const y = top(q.i); if (y > q.d + 4) { const a = Math.sin(t * 2.1 + q.p); if (a > 0.35) { g.globalAlpha = (a - 0.35) * 1.3; g.drawImage(crystal, q.i * STEP - 4, h - y + q.d - 4, 8, 8); } } }
    g.globalAlpha = 1;
  };

  // ---------- Thứ đang rơi ----------
  const fresh = (any: boolean): Flake => {
    const z = kind === "tuyet" ? R() ** 1.7 : between(0.35, 1), star = kind === "tuyet" && z > 0.72 && R() < 0.45;
    return { x: between(-60, w + 60), y: any ? between(-20, h) : kind === "tim" ? h + 20 : -20, z, r: kind === "tuyet" ? (star ? between(5.5, 9.5) : 1.1 + z * 4.7) : between(0.55, 1.15), a: R() * 6.3, spin: between(-1.3, 1.3), p: R() * 6.3, c: pick(colors), star };
  };
  let dpr = 1;
  const leaves = floor ? Object.fromEntries(colors.map((c) => [c, sprite(40, (g) => { g.scale(2, 2); g.fillStyle = c; g.fill(petal); })])) : {};
  /** Đóng cánh hoa vẽ sẵn, nhẹ hơn vẽ từng nét */
  const stamp = (x: number, y: number, r: number, a: number, flip: number, c: string, near?: boolean) => { const g = near ? G! : S, p = Math.cos(a) * r * dpr, q = Math.sin(a) * r * dpr; g.setTransform(p, q, -q * flip, p * flip, x * dpr, y * dpr); g.drawImage(leaves[c], -10, -10, 20, 20); };
  const size = () => {
    const nw = innerWidth, nh = sky.clientHeight || innerHeight; if (nw === w && nh === h) return;
    const wide = nw !== w; w = nw; h = nh;
    const k = Math.min(devicePixelRatio || 1, 2, Math.sqrt(4.5e6 / (w * h)));
    dpr = k; for (const [c, g] of [[sky, S], [front, G]] as const) if (c && g) { c.width = Math.round(w * k); c.height = Math.round(h * k); g.setTransform(k, 0, 0, k, 0, 0); }
    floor?.resize(w, h);
    if (wide) { const n = kind === "tuyet" ? Math.min(240, 58 + w / 8) : theme === "tet" ? Math.min(74, 24 + w / 34) : kind ? Math.min(46, 14 + w / 48) : 0; flakes = reduced ? [] : Array.from({ length: Math.round(n) }, () => fresh(true)); }
    if (snowy) buildGround();
  };
  const solid = (g: CanvasRenderingContext2D, k: Kind | Bit["k"], x: number, y: number, s: number, a: number, flip: number, c: string) => {
    g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s * (k === "tim" ? 1 : flip)); g.fillStyle = c;
    if (k === "giay") g.fillRect(-3, -5.5, 6, 11); else g.fill(k === "tim" ? heart : petal);
    g.restore();
  };
  const drawSky = (dt: number) => {
    S.clearRect(0, 0, w, h);
    if (floor) { // Tết: cánh đào đọng dưới đường, cơn gió thổi qua thì bay lên và rụng nhiều hơn
      S.globalAlpha = 0.92; G!.clearRect(0, 0, w, h); G!.globalAlpha = 0.95; floor.draw(dt, stamp); S.setTransform(dpr, 0, 0, dpr, 0, 0); G!.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (floor.gusting !== blew) { blew = floor.gusting; if (blew) for (let i = 0; i < (w > 700 ? 30 : 16); i++) after(0.2 + R() * 2.4, () => bit({ x: between(-40, w * 0.7), y: between(-20, h * 0.35), vx: between(90, 230), vy: between(10, 60), g: 18, drag: 0.22, r: between(0.6, 1.15), c: pick(colors), k: "canh", max: 9, flutter: between(24, 60) })); }
    }
    gust = floor ? floor.force : gust * Math.exp(-dt * 0.5); wind = 14 * Math.sin(t * 0.13) + 9 * Math.sin(t * 0.41 + 2) + gust;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i], up = kind === "tim" ? -1 : 1, v = kind === "tuyet" ? 16 + f.z * 62 : 20 + f.z * 26;
      f.p += dt * (0.7 + f.z); f.a += dt * f.spin * (1 + Math.abs(gust) / 90);
      f.x += dt * (wind * (0.3 + f.z) + Math.sin(f.p) * (kind === "tuyet" ? 9 + f.z * 13 : 24)); f.y += dt * v * up * (1 + 0.16 * Math.sin(f.p * 1.7));
      if (f.x < -70) f.x = w + 60; else if (f.x > w + 70) f.x = -60;
      const n = Math.floor(f.x / STEP), low = snowy ? h - (col[n] ?? 0) : floor ? (f.land ??= floor.spot((f.z - 0.35) / 0.65)) : h + 16;
      if (up > 0 ? f.y > low : f.y < -20) {
        floor?.add(f.x, low, f.r, f.a, f.c);
        if (snowy && f.z > 0.3 && !plow && col[n] < cap[n]) for (let j = -3; j <= 3; j++) if (col[n + j] !== undefined) col[n + j] += 0.5 * f.z * (1 - Math.abs(j) / 4);
        flakes[i] = fresh(false); continue;
      }
      if (kind === "tuyet") {
        const d = f.star ? f.r * 2 : f.r * 2.5; S.globalAlpha = f.star ? 1 : 0.55 + f.z * 0.45;
        if (f.star) { S.save(); S.translate(f.x, f.y); S.rotate(f.a); S.drawImage(crystal, -d / 2, -d / 2, d, d); S.restore(); } else S.drawImage(f.z > 0.4 ? near : far, f.x - d / 2, f.y - d / 2, d, d);
      } else { S.globalAlpha = 0.5 + f.z * 0.4; solid(S, kind!, f.x, f.y, f.r, f.a, Math.cos(f.p * 1.3) * 0.75 + 0.25, f.c); }
    }
    S.globalAlpha = 1;
  };

  // ---------- Trò bấm nút ----------
  const bit = (b: Partial<Bit> & Pick<Bit, "x" | "y" | "k">) => { const max = b.max ?? 1; bits.push({ floor: floor && b.k === "canh" ? floor.spot() : undefined, vx: 0, vy: 0, g: 0, drag: 0.6, r: 1, a: R() * 6.3, spin: between(-6, 6), c: "#fff", ...b, max, life: max }); };
  const after = (s: number, f: () => void) => later.push({ at: t + s, f });
  const HOA = ["#ffd34e", "#ff7a59", "#6fe0d2", "#ff8fc7", "#9db4ff", "#b8f36a"], HOA_NGAY = ["#e8452f", "#f08a00", "#0f9a8a", "#d63384", "#4a5fd0", "#c22b7a"]; // trời sáng thì màu đậm hơn để nhìn rõ
  /** Các điểm tạo thành chữ, gốc ở giữa */
  const letters = (text: string, wide: number) => {
    const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true })!, W = Math.round(wide); let f = Math.min(170, wide * 0.42); const font = () => { g.font = `900 ${f}px "Nunito Variable",sans-serif`; };
    font(); f *= Math.min(1, (wide * 0.94) / g.measureText(text).width); c.width = W; c.height = Math.ceil(f * 1.5); font(); g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(text, W / 2, c.height / 2);
    const d = g.getImageData(0, 0, W, c.height).data, l: number[][] = [], gap = Math.max(4, f / 17); for (let y = 0; y < c.height; y += gap) for (let x = 0; x < W; x += gap) if (d[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 120) l.push([x - W / 2, y - c.height / 2]);
    return l;
  };
  /** Một quả pháo hoa: vệt bay lên rồi nở ở (x, y). p là độ lớn, k là kiểu nở */
  const shell = (x: number, y: number, p = 1, k?: Burst, text = "") => {
    const day = (theme === "nammoi" || theme === "tet") && document.documentElement.dataset.sky === "ngay", pool = day ? HOA_NGAY : HOA, c = pick(pool), c2 = pick(day ? pool : ["#fff", c, "#ffe9a8"]), kind = k ?? pick<Burst>(["cau", "cau", "lieu", "vong", "tim"]);
    for (let i = 0; i < 12; i++) after(i * 0.045, () => bit({ x: x + between(-2, 2), y: h - (h - y) * ((i + 1) / 12) ** 0.7, vy: 30, r: 1.6, c: day ? c : "#ffe9a8", k: "tia", max: 0.35 }));
    after(0.55, () => {
      if (bits.length > 1500 && kind !== "chu") return; lights.push({ x, y, r: 190 * p, life: day ? 0.3 : 1 }); if (theme === "nammoi" || theme === "tet") boom(p);
      const dot = (vx: number, vy: number, o: Partial<Bit>) => bit({ x, y, vx, vy, g: 95, drag: 1.5, r: 2.7, c, k: "tia", max: between(1.1, 1.8), ...o });
      if (kind === "chu") { for (const [a, b] of letters(text, Math.min(w * 0.92, 900))) dot(a * 2.6, b * 2.6, { g: 5, drag: 2.6, r: 3, c: pick([c, c2, "#fff"]), k: "sao", max: between(2.8, 4) }); return; }
      if (kind === "tim") { const n = 84, q = 6.2 * p * (w < 700 ? 0.8 : 1); for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, X = 16 * Math.sin(a) ** 3, Y = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)), m = i % 4 ? 1 : between(0.3, 0.8); dot(X * q * 2.4 * m, Y * q * 2.4 * m, { g: 12, drag: 2.4, r: 3, c: i % 4 ? (day ? "#e0245e" : "#ff5f8f") : "#ffc2d4", k: "sao", max: between(1.7, 2.5) }); } return; }
      const v = between(190, 310) * p, n = Math.round(96 * Math.min(1.5, 0.7 + p * 0.35));
      if (kind === "lieu") for (let i = 0; i < n; i++) { const a = R() * 6.283, s = v * Math.sqrt(R()) * 0.95; dot(Math.cos(a) * s, Math.sin(a) * s - 40, { g: 70, drag: 1.15, r: 2.2, c: day ? "#d98a00" : pick(["#ffcf5c", "#ffe2a0", "#ffb84d"]), max: between(1.9, 3) }); }
      else if (kind === "vong") for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, q = i % 2; dot(Math.cos(a) * v * (q ? 1.05 : 0.5), Math.sin(a) * v * (q ? 0.62 : 0.5), { c: q ? c : c2 }); }
      else for (let i = 0; i < n; i++) { const a = (i / n) * 6.283, s = v * (i % 3 ? between(0.86, 1) : between(0.4, 0.62)); dot(Math.cos(a) * s, Math.sin(a) * s, { c: i % 3 ? c : c2 }); }
    });
  };
  let running = false;
  const act = () => {
    if (reduced) { if (snowy) { depth = 0; col.fill(0); caps(0); save(); frame(); } return; }
    if (theme === "noel" || theme === "thuong") {
      if (running || !mover || !G) return; running = true;
      const mw = mover.offsetWidth || 160; mover.style.visibility = "visible";
      plow = { x: -mw, w: mw, heap: 0, from: depth };
    } else if (theme === "nammoi") for (let i = 0; i < 8; i++) after(i * 0.42 + R() * 0.2, () => shell(between(w * 0.12, w * 0.88), between(h * 0.12, h * 0.46)));
    else if (theme === "tet") {
      const n = 16, gap = Math.min(19, h / 34); // hai dây pháo treo từ trên, nổ từ dưới lên
      for (const x of w > 1279 ? [w * 0.24, w * 0.76] : [w * 0.1, w * 0.9]) strings.push({ x, n, gap, left: n, at: t + 0.5 + R() * 0.2 });
    } else if (theme === "hoa") { gust = 330; for (let i = 0; i < 90; i++) after(R() * 1.8, () => bit({ x: -20, y: between(h * 0.05, h), vx: between(260, 560), vy: between(-90, 30), g: 26, drag: 0.12, r: between(0.6, 1.3), c: pick(colors), k: "canh", max: 6, flutter: between(30, 90) })); for (const l of litter) bit({ ...l, vx: between(220, 480), vy: between(-240, -80), g: 60, drag: 0.2, max: 5, flutter: 50 }); litter = []; }
    else if (theme === "sinhnhat") for (const s of [-1, 1]) for (let k = 0; k < 2; k++) after(k * 0.35, () => { for (let i = 0; i < 75; i++) { const a = between(0.95, 1.42), v = between(0.55, 1.15) * Math.min(1250, h * 1.45); bit({ x: s < 0 ? -6 : w + 6, y: h * 0.92, vx: -s * Math.cos(a) * v, vy: -Math.sin(a) * v, g: 520, drag: 1.25, r: between(0.7, 1.25), c: pick([...colors, "#fff"]), k: "giay", max: 7, flutter: between(20, 60) }); } });
    else for (let i = 0; i < 54; i++) after(R() * 1.5, () => bit({ x: between(0, w), y: h + 20, vy: between(-430, -190), g: -12, drag: 0.22, r: between(0.7, 2.6), a: between(-0.4, 0.4), spin: between(-0.4, 0.4), c: pick(colors), k: "tim", max: 6, flutter: between(20, 60) }));
  };
  // ---------- Cầu tuyết, tuyết rụng từ cây, quà ông già Noel thả ----------
  const balls: { x0: number; y0: number; x: number; y: number; f: number }[] = [], splats: { x: number; y: number; v: number; life: number; dots: number[][] }[] = [];
  const rolls: { x: number; y: number; r: number; vx: number; vy: number; a: number }[] = [];
  const shot = (s: Shot) => {
    if (reduced) return;
    if (s.k === "hoa") { shell(s.x, s.y, s.p, s.s, s.text); return; }
    if (s.k === "tim") { for (let i = 0; i < 9; i++) after(i * 0.06, () => bit({ x: s.x + between(-34, 34), y: s.y, vx: between(-30, 30), vy: between(-190, -90), g: -6, drag: 0.7, r: between(0.7, 1.7), a: between(-0.4, 0.4), spin: between(-0.4, 0.4), c: pick(["#ff5f8f", "#ff8fb0", "#e8452f"]), k: "tim", max: 2.4, flutter: 20 })); return; }
    if (s.k === "dao") { for (let i = 0; i < 34; i++) after(R() * 0.7, () => bit({ x: s.x + between(-s.w, s.w) * 0.5, y: s.y + between(-0.5, 0.4) * s.w, vx: between(-40, 40), vy: between(-30, 40), g: 26, drag: 0.5, r: between(0.5, 0.95), c: pick(colors), k: "canh", max: 5, flutter: between(20, 60) })); return; }
    if (s.k === "lua") { for (let i = 0; i < 26; i++) after(R() * 0.5, () => bit({ x: s.x + between(-22, 22), y: s.y, vx: between(-60, 60), vy: between(-330, -120), g: 60, drag: 1.1, r: between(1.3, 2.4), c: pick(["#ffd34e", "#ff9d2e", "#ff7a2b"]), k: "tia", max: between(0.8, 1.7), flutter: 14 })); return; }
    if (!snowy) return;
    if (s.k === "bong") { if (balls.length < 6) balls.push({ x0: w / 2 + between(-90, 90), y0: h + 40, x: s.x, y: s.y, f: 0 }); }
    else if (s.k === "lan") rolls.push({ ...s });
    else if (s.k === "van") bit({ x: s.x, y: s.y, vx: s.v * between(0.2, 1.4), vy: between(-130, -40), g: 520, r: between(1, 2.8), k: "vun", max: 0.8 });
    else if (s.k === "rung") {
      const n = Math.min(46, 14 + s.w / 6);
      for (let i = 0; i < n; i++) { const q = R(), half = s.w * 0.5 * (0.15 + q * 0.75); bit({ x: s.x + s.w / 2 + between(-half, half), y: s.y + s.h * (0.1 + q * 0.75), vx: between(-26, 26), vy: between(-30, 50), g: 330, drag: 0.8, r: between(1.6, 5), k: "vun", max: 2 }); }
      for (let i = 0; i < 7; i++) bit({ x: s.x + s.w * between(0.2, 0.8), y: s.y + s.h * between(0.3, 0.8), vy: between(14, 50), r: between(14, 30), k: "bui", max: between(0.8, 1.5) });
    } else for (let i = 0; i < 5; i++) after(i * 0.16, () => bit({ x: s.x + i * 9, y: s.y, vx: between(-20, 60), vy: -40, g: 120, drag: 0.5, r: between(0.8, 1.2), c: pick(["#ff6056", "#ffdf69", "#61f9d7"]), spin: between(-1.6, 1.6), a: 0, k: "qua", max: 7, flutter: 26 }));
  };
  const drawBalls = (g: CanvasRenderingContext2D, dt: number) => {
    for (let i = rolls.length - 1; i >= 0; i--) { // cầu tuyết lăn khỏi mép thẻ: rơi xuống nền, vỡ ra và đắp thêm vào lớp tuyết
      const b = rolls[i]; b.vy += 1500 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.a += (b.vx / b.r) * dt;
      const n = Math.floor(b.x / STEP), floor = h - (col[n] ?? 0);
      if (b.x < -60 || b.x > w + 60) { rolls.splice(i, 1); continue; }
      if (b.y + b.r * 0.5 < floor) { drawRoll(g, b.x, b.y, b.r, b.a, document.documentElement.dataset.sky === "dem"); continue; }
      rolls.splice(i, 1); const wide = Math.ceil((b.r * 1.7) / STEP);
      for (let j = -wide; j <= wide; j++) if (col[n + j] !== undefined) col[n + j] = Math.min(150, col[n + j] + b.r * 0.55 * (0.5 + 0.5 * Math.cos((j / wide) * Math.PI)));
      for (let k = 0; k < 10 + b.r; k++) { const a = between(0.25, 2.9), v = between(90, 210 + b.r * 7); bit({ x: b.x, y: floor - 4, vx: Math.cos(a) * v + b.vx * 0.3, vy: -Math.sin(a) * v, g: 760, drag: 0.7, r: between(1.3, 2 + b.r * 0.12), k: "vun", max: 1.5 }); }
      for (let k = 0; k < 4; k++) bit({ x: b.x + between(-b.r, b.r), y: floor - 8, vx: between(-50, 50), vy: between(-40, -12), r: between(14, 16 + b.r * 0.6), k: "bui", max: between(0.7, 1.3) });
    }
    for (let i = balls.length - 1; i >= 0; i--) {
      const b = balls[i]; b.f += dt / 0.4;
      if (b.f < 1) { const f = b.f, x = b.x0 + (b.x - b.x0) * f, y = b.y0 + (b.y - b.y0) * f - Math.sin(f * Math.PI) * 70, r = 34 - 20 * f; g.drawImage(near, x - r, y - r, r * 2, r * 2); continue; }
      balls.splice(i, 1); if (splats.length > 6) splats.shift();
      splats.push({ x: b.x, y: b.y, v: 0, life: 3.4, dots: [[0, 0, 21], ...Array.from({ length: 13 }, () => { const a = R() * 6.3, d = between(8, 30); return [Math.cos(a) * d, Math.sin(a) * d, Math.max(3.5, 15 - d * 0.38)]; })] });
      for (let k = 0; k < 16; k++) { const a = R() * 6.3, v = between(60, 260); bit({ x: b.x, y: b.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, g: 560, drag: 1, r: between(1.2, 4), k: "vun", max: 1.1 }); }
    }
    for (let i = splats.length - 1; i >= 0; i--) {
      const s = splats[i]; s.life -= dt; if (s.life <= 0) { splats.splice(i, 1); continue; }
      if (s.life < 2.8) s.v = Math.min(46, s.v + dt * 26); s.y += s.v * dt; const a = Math.min(1, s.life / 1.2), long = 1 + s.v / 90;
      g.globalAlpha = a * 0.8; g.drawImage(shade, s.x - 36, s.y - 30, 78, 82); g.globalAlpha = a;
      for (const [x, y, r] of s.dots) g.drawImage(near, s.x + x - r, s.y + y * long - r, r * 2, r * 2 * long);
    }
    g.globalAlpha = 1;
  };

  const strings: { x: number; n: number; gap: number; left: number; at: number }[] = [];
  const drawStrings = (g: CanvasRenderingContext2D) => {
    for (let q = strings.length - 1; q >= 0; q--) {
      const s = strings[q], sway = Math.sin(t * 3 + s.x) * 3;
      if (!s.left) { strings.splice(q, 1); continue; }
      g.strokeStyle = "#ffd23c"; g.lineWidth = 2; g.beginPath(); g.moveTo(s.x, 0); g.lineTo(s.x + sway, 60 + s.left * s.gap); g.stroke();
      for (let i = 0; i < s.left; i++) for (const side of [-1, 1]) { g.save(); g.translate(s.x + (sway * i) / s.n, 60 + i * s.gap); g.rotate(side * 0.95); g.fillStyle = "#e8231c"; g.beginPath(); g.roundRect(-4, 2, 8, s.gap + 1, 3); g.fill(); g.fillStyle = "#ffd23c"; g.fillRect(-4, 5, 8, 2.500); g.restore(); }
      if (t >= s.at) {
        s.left--; s.at = t + between(0.07, 0.17); const x = s.x + sway, y = 60 + s.left * s.gap + 8; lights.push({ x, y, r: 74, life: 0.8 });
        for (let i = 0; i < 9; i++) { const a = R() * 6.3, v = between(90, 330); bit({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 160, drag: 2.4, r: 1.7, c: pick(["#ffe9a8", "#ffd23c", "#fff"]), k: "tia", max: between(0.25, 0.55) }); }
        for (let i = 0; i < 6; i++) bit({ x, y, vx: between(-190, 190), vy: between(-230, 40), g: 300, drag: 1.4, r: between(0.45, 0.85), c: pick(["#e8231c", "#ff5146", "#ffb3a8"]), k: "giay", max: 7, flutter: between(15, 45) });
        bit({ x, y, vy: -26, r: 15, c: "#fff", k: "bui", max: 1.3 });
      }
    }
  };
  const drive = (dt: number) => {
    if (!plow || !mover) return;
    const cat = theme === "thuong", p = plow, span = w + p.w * 2.1; p.x += (dt * span) / (cat ? 9 : 11); // số giây chạy hết màn hình
    const nose = p.x, back = nose - p.w; // p.x là mũi lưỡi ủi
    mover.style.transform = `translate3d(${back}px,${cat ? 0 : Math.sin(t * 31) * 0.7}px,0)`;
    if (!cat) {
      const n = Math.floor(nose / STEP); let ate = 0;
      for (let i = Math.max(0, n - 40); i <= Math.min(col.length - 1, n); i++) { const keep = 2 + shape[i] * 2; if (col[i] > keep) { ate += col[i] - keep; col[i] = keep; } }
      p.heap = Math.min(52, p.heap * (1 - dt * 0.35) + ate * 0.035);
      const on = nose > -10 && nose < w + 30, much = 0.35 + p.from;
      if (on) for (let i = 0; i < 5; i++) if (R() < much) bit({ x: nose + between(-6, 14), y: h - between(8, 34 + p.heap * 0.6), vx: between(30, 330), vy: between(-400, -110) * (0.6 + p.from * 0.5), g: 760, drag: 0.5, r: between(1.4, 5), k: "vun", max: 1.7 });
      if (on && R() < 0.75 * much) bit({ x: nose + between(-10, 30), y: h - between(6, 40), vx: between(10, 90), vy: between(-60, -16), r: between(16, 36), k: "bui", max: between(0.8, 1.6) });
      if (nose > 0 && nose < w + p.w) bit({ x: back + p.w * 0.12, y: h - between(4, 18), vx: between(-60, 0), vy: between(-40, -8), g: 60, r: between(1, 2.4), k: "vun", max: 0.5 });
      depth = p.from * (1 - Math.max(0, Math.min(1, nose / w))); caps(depth);
    }
    if (back > w + 20) { mover.style.visibility = "hidden"; plow = null; running = false; if (!cat) { depth = 0; caps(0); save(); } }
  };
  const drawFront = (dt: number) => {
    if (!G) return;
    if (!floor) G.clearRect(0, 0, w, h);
    for (let i = later.length - 1; i >= 0; i--) if (later[i].at <= t) later.splice(i, 1)[0].f();
    for (let i = lights.length - 1; i >= 0; i--) { const l = lights[i]; l.life -= dt * 3.2; if (l.life <= 0) { lights.splice(i, 1); continue; } G.globalAlpha = l.life * 0.5; G.drawImage(near, l.x - l.r, l.y - l.r, l.r * 2, l.r * 2); }
    G.globalAlpha = 1; drive(dt);
    if (snowy) {
      if (!plow) { depth = Math.min(1, depth + dt / FULL_OPEN); caps(depth); }
      for (let i = 0; i < col.length; i++) { const want = cap[i] * depth * shape[i]; if (col[i] < want && !plow) col[i] = Math.min(want, col[i] + dt * 2.4); }
      let a = col[0]; for (let i = 1; i < col.length - 1; i++) { const b = col[i]; col[i] += (a + col[i + 1] - 2 * b) * 0.06; a = b; } // tuyết tự san phẳng
      drawSnow(G);
    }
    for (const l of litter) solid(G, l.k, l.x, l.y, l.r, l.a, 0.45, l.c);
    drawStrings(G); if (snowy) drawBalls(G, dt);
    const keep: Bit[] = [];
    for (const b of bits) {
      b.life -= dt; if (b.life <= 0) continue;
      const d = Math.exp(-b.drag * dt), px = b.x, py = b.y; b.vx *= d; b.vy = b.vy * d + b.g * dt; b.a += b.spin * dt;
      b.x += dt * (b.vx + (b.flutter ? Math.sin(b.life * 4 + b.spin) * b.flutter : 0)); b.y += dt * (b.flutter && b.vy > 90 ? 90 : b.vy);
      if (b.y > h + 30 || b.y < -300 || b.x > w + 200) continue;
      const f = b.life / b.max;
      if (b.k === "bui") { const r = b.r * (1.8 - f * 0.9); G.globalAlpha = f * 0.42; G.drawImage(far, b.x - r, b.y - r, r * 2, r * 2); }
      else if (b.k === "vun") { G.globalAlpha = Math.min(1, f * 2); G.drawImage(near, b.x - b.r, b.y - b.r, b.r * 2, b.r * 2); if (b.vy > 0 && snowy && b.y > h - (col[Math.floor(b.x / STEP)] ?? 0)) continue; }
      else if (b.k === "qua") { G.globalAlpha = Math.min(1, f * 5); G.save(); G.translate(b.x, b.y); G.rotate(Math.sin(b.life * 2 + b.spin) * 0.35); G.scale(b.r, b.r); G.strokeStyle = "#ffffffb0"; G.lineWidth = 1; G.beginPath(); G.moveTo(-9, -9); G.lineTo(-13, -26); G.moveTo(9, -9); G.lineTo(13, -26); G.stroke(); G.fillStyle = "#fff"; G.beginPath(); G.arc(0, -25, 16, Math.PI, 0); G.closePath(); G.fill(); G.fillStyle = b.c; G.fillRect(-9, -9, 18, 18); G.fillStyle = "#fff"; G.fillRect(-2, -9, 4, 18); G.fillRect(-9, -2, 18, 4); G.restore(); if (b.y > h - 14) continue; }
      else if (b.k === "sao") { G.globalAlpha = Math.min(1, f * 2.2) * (f < 0.45 ? 0.55 + 0.45 * Math.sin(b.life * 26 + b.spin * 9) : 1); G.fillStyle = b.c; G.beginPath(); G.arc(b.x, b.y, b.r * (0.5 + f * 0.5), 0, 6.3); G.fill(); }
      else if (b.k === "tia") { G.globalAlpha = Math.min(1, f * 1.6); G.strokeStyle = b.c; G.lineWidth = b.r; G.lineCap = "round"; G.beginPath(); G.moveTo(b.x, b.y); G.lineTo(px - b.vx * 0.075, py - b.vy * 0.075); G.stroke(); }
      else {
        if (floor && b.floor && b.vy > 0 && b.y > b.floor) { floor.add(b.x, b.floor, b.r, b.a, b.c); continue; }
        G.globalAlpha = Math.min(1, f * 4); solid(G, b.k, b.x, b.y, b.r, b.a, b.k === "tim" ? 1 : Math.cos(b.life * 7 + b.spin), b.c);
        if (b.k !== "tim" && b.vy > 0 && b.y > h - 5 && !(theme === "hoa" && gust > 60)) { litter.push({ ...b, y: h - between(2, 13) }); if (litter.length > 170) litter.shift(); continue; }
      }
      keep.push(b);
    }
    bits = keep; G.globalAlpha = 1;
  };

  function frame(now = 0) {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016; last = now; t += dt;
    if (kind && (!reduced || floor)) drawSky(dt);
    drawFront(dt);
    if (!reduced) raf = requestAnimationFrame(frame);
  }
  const onSize = () => { size(); if (reduced) frame(); };
  const onSee = () => { cancelAnimationFrame(raf); last = 0; if (document.hidden) save(); else raf = requestAnimationFrame(frame); };
  if (snowy) ground.at = (x) => col[Math.max(0, Math.min(col.length - 1, Math.round(x / STEP)))] ?? 0;
  size(); caps(depth); raf = requestAnimationFrame(frame);
  addEventListener("resize", onSize); document.addEventListener("visibilitychange", onSee); addEventListener("pagehide", save);
  return {
    act, shot,
    stop() {
      cancelAnimationFrame(raf); save(); floor?.stop(); removeEventListener("resize", onSize); document.removeEventListener("visibilitychange", onSee); removeEventListener("pagehide", save);
      if (mover) mover.style.visibility = "hidden"; if (snowy) { ground.at = () => 0; document.documentElement.style.removeProperty("--snow"); }
    },
  };
}
