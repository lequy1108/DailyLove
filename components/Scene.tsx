import { House, type Kind } from "./Houses";
import { Santa } from "./Santa";

/* Cảnh làng tuyết phía sau cùng. Màu đổi theo giờ qua data-sky, xem phần "Làng tuyết" trong globals.css. Khung đất 1600 x 600. */
const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const n1 = (n: number) => Math.round(n * 10) / 10;
const stars = (() => { const r = rnd(41); return [0, 1, 2].map(() => Array.from({ length: 26 }, () => { const x = n1(r() * 1600), y = n1(r() * 520), s = n1(0.8 + r() * 1.7); return `M${x - s} ${y}a${s} ${s} 0 1 0 ${s * 2} 0a${s} ${s} 0 1 0 ${-s * 2} 0`; }).join("")); })();
const line = (f: (x: number) => number, gap = 30) => { let d = "M-20 640"; for (let x = -20; x <= 1620; x += gap) d += `L${x} ${n1(f(x))}`; return d + "L1620 640Z"; };
const hill1 = (x: number) => 392 + 20 * Math.sin(x / 235 + 0.6) + 9 * Math.sin(x / 97 + 1), hill2 = (x: number) => 444 + 22 * Math.sin(x / 290 + 2.6) + 7 * Math.sin(x / 118);
const front = (x: number) => 512 + 14 * Math.sin(x / 330 + 4.4) + 5 * Math.sin(x / 140);

/* Dãy núi liền một dải: đỉnh nhọn vừa phải, sườn võng thoải dần, hai bên không đều. Mỗi đỉnh: x, cao, bề rộng trái, bề rộng phải */
type Top = [number, number, number, number];
const ridge = (tops: Top[], base: number, q: number) => (x: number) => {
  let m = 0; for (const [cx, h, l, r] of tops) { const d = Math.abs(x - cx) / (x < cx ? l : r); m += (h / (1 + 0.9 * d ** 1.25 + d ** 3)) ** 5; }
  return base - m ** 0.2 - 2.6 * Math.sin(x / 31 + q) - 1.5 * Math.sin(x / 13 + q * 2);
};
/** Mảng tuyết bám sườn trái của đỉnh, mép dưới xơ thành vệt */
const patch = (f: (x: number) => number, [cx, h, l]: Top, seed: number) => {
  const r = rnd(seed * 811 + 5), long = Math.min(l * 0.8, h * 0.85), n = 7; let d = `M${cx + 2} ${n1(f(cx + 2))}`;
  for (let i = 1; i <= 12; i++) { const x = cx - (long * i) / 12; d += `L${n1(x)} ${n1(f(x) - 0.4 + (i > 9 ? (i - 9) * 1.5 : 0))}`; }
  for (let i = 0; i < n; i++) { // quay về đỉnh, răng dài răng ngắn chúi theo sườn dốc
    const u = 1 - (i + 0.55) / n, x = cx - long * u, y = f(x), deep = h * (0.09 + 0.2 * Math.sin(Math.PI * Math.min(1, (1 - u) * 1.15))) * (0.75 + r() * 0.5);
    d += `L${n1(x - 5 - r() * 6)} ${n1(y + deep)}L${n1(x + long * 0.045)} ${n1(y + deep * (0.5 + r() * 0.16))}`;
  }
  return d + `L${cx + 5} ${n1(f(cx) + h * 0.1)}Z`;
};
const XA: Top[] = [[150, 176, 120, 170], [420, 92, 90, 90], [600, 146, 110, 140], [985, 128, 170, 90], [1148, 214, 170, 230], [1500, 150, 150, 150]];
const GIUA: Top[] = [[-10, 128, 150, 150], [330, 104, 150, 130], [790, 120, 170, 160], [1330, 132, 150, 170], [1620, 118, 130, 100]];
const fXa = ridge(XA, 356, 1), fGiua = ridge(GIUA, 398, 4), RXA = line(fXa, 8), RGIUA = line(fGiua, 8), TXA = XA.map((t, i) => patch(fXa, t, i + 2)).join(""), TGIUA = GIUA.map((t, i) => patch(fGiua, t, i + 20)).join("");
const near = (x: number) => 366 + 22 * Math.sin(x / 190 + 3.4) + 10 * Math.sin(x / 83), RGAN = line(near, 16);

/** Cây thông nhiều tầng, cành rủ, mép lá xơ */
const pine = (x: number, b: number, h: number, r: () => number) => {
  const n = h > 70 ? 6 : 5, w = h * (0.25 + r() * 0.05), R: string[] = [], L: string[] = [];
  for (const [side, out] of [[1, R], [-1, L]] as const) {
    let ix = 0;
    for (let i = 1; i <= n; i++) { const u = i / n, ox = w * u ** 0.85 * (0.9 + r() * 0.2), oy = -h * (1 - u * 0.93) + r() * h * 0.02, nx = ox * 0.56; out.push(`Q${n1(x + side * (ix + (ox - ix) * 0.3))} ${n1(b + oy - h * 0.045)} ${n1(x + side * ox)} ${n1(b + oy)}`); out.push(i < n ? `L${n1(x + side * (ox * 0.72))} ${n1(b + oy - h * 0.012)}L${n1(x + side * nx)} ${n1(b + oy - h * 0.03)}` : `L${n1(x + side * ox * 0.55)} ${n1(b + oy + h * 0.022)}L${n1(x + side * h * 0.028)} ${n1(b + oy)}L${n1(x + side * h * 0.028)} ${n1(b + 4)}`); ix = nx; }
  }
  return `M${n1(x)} ${n1(b - h)}${R.join("")}L${n1(x)} ${n1(b + 4)}ZM${n1(x)} ${n1(b - h)}${L.join("")}L${n1(x)} ${n1(b + 4)}Z`;
};
/** Rừng mọc thành cụm: giữa cụm cây cao, rìa cụm cây con, giữa các cụm là khoảng trống */
const wood = (seed: number, y: (x: number) => number, clumps: [number, number][], gap: number, lo: number, hi: number) => {
  const r = rnd(seed); let d = "";
  for (const [c, half] of clumps) for (let x = c - half; x <= c + half; x += gap * (0.55 + r() * 0.75)) { const mid = 1 - Math.abs(x - c) / half, h = lo + (hi - lo) * Math.min(1, 0.12 + mid * 0.6 + (r() < 0.45 ? 0.35 : 0) * r() + r() * 0.16); d += pine(x, y(x) + 5, h, r); }
  return d;
};
const RUNG1 = wood(7, hill1, [[60, 120], [300, 60], [480, 90], [745, 130], [1030, 90], [1235, 70], [1450, 170]], 19, 20, 60), RUNG2 = wood(29, hill2, [[10, 80], [300, 95], [566, 46], [1106, 78], [1600, 60]], 33, 34, 104);
const HILL1 = line(hill1), HILL2 = line(hill2), FRONT = line(front);
const LANG1: [number, number, string, Kind, boolean?][] = [[486, 0.6, "#c9705a", "cot"], [846, 0.56, "#e2a04f", "lau", true], [984, 0.6, "#b5654a", "chop"], [1310, 0.72, "#e9dfd0", "xay"], [1458, 0.6, "#6f8fb5", "cot", true]];
const LANG2: [number, number, number, string, Kind, boolean?][] = [[116, 12, 1, "#d9775f", "quan"], [196, 26, 0.86, "#e05a4c", "nam"], [420, 14, 0.94, "#8b5a3c", "chop", true], [662, 14, 0.98, "#6f93bd", "lau"], [770, 26, 0.9, "#b98052", "go"], [915, 12, 1, "#f0e4d2", "tho", true], [1215, 18, 0.94, "#e2a04f", "cot"], [1400, 14, 0.96, "#a9764f", "go", true], [1512, 24, 0.98, "#c9605a", "lau", true]];

/** `quiet`: chỉ vẽ cảnh tĩnh, dùng khi tắt cảnh động */
export function Scene({ quiet }: { quiet?: boolean }) {
  return (
    <div className={quiet ? "scene still" : "scene"} aria-hidden="true">
      <svg className="stars" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMin slice">{stars.map((d, i) => <path key={i} d={d} fill="#fff" className="d-blink" style={{ animationDelay: `${-i * 0.9}s` }} />)}</svg>
      <i className="aurora" /><i className="aurora two" />
      <i className="orb" />
      <Santa />
      <svg className="land" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <radialGradient id="den-nha"><stop offset="0" stopColor="#ffd35c" /><stop offset="1" stopColor="#ffd35c" stopOpacity="0" /></radialGradient>
        <linearGradient id="n-xa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--nui1)" /><stop offset=".62" stopColor="var(--suong)" /></linearGradient><linearGradient id="n-giua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--nui2)" /><stop offset=".5" stopColor="var(--suong)" /></linearGradient><linearGradient id="n-gan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--nui3)" /><stop offset=".4" stopColor="var(--suong)" /></linearGradient>
        <linearGradient id="d-1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--doi1)" /><stop offset=".5" stopColor="var(--bg)" /></linearGradient><linearGradient id="d-2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--doi2)" /><stop offset=".5" stopColor="var(--bg)" /></linearGradient>
        <path d={RXA} fill="url(#n-xa)" /><path d={TXA} fill="var(--chop)" opacity=".85" /><path d={RGIUA} fill="url(#n-giua)" /><path d={TGIUA} fill="var(--chop)" opacity=".8" /><path d={RGAN} fill="url(#n-gan)" />
        <path d={RUNG1} fill="var(--rung1)" /><path d={HILL1} fill="url(#d-1)" />
        {LANG1.map(([x, s, c, kind, flip], i) => <House key={x} x={x} y={Math.round(hill1(x)) + 7} s={s} c={c} k={i * 0.7} kind={kind} flip={flip} drift="var(--doi1)" />)}
        <path d={RUNG2} fill="var(--rung2)" /><path d={HILL2} fill="url(#d-2)" />
        {LANG2.map(([x, dy, s, c, kind, flip], i) => <House key={x} x={x} y={Math.round(hill2(x)) + dy} s={s} c={c} k={i} kind={kind} flip={flip} drift="var(--doi2)" />)}
        <path d={FRONT} fill="var(--bg)" />
      </svg>
    </div>);
}
