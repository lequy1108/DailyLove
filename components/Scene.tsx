import type { CSSProperties } from "react";

/* Cảnh làng tuyết phía sau cùng. Màu đổi theo giờ qua data-sky, xem phần "Làng tuyết" trong globals.css. Khung đất 1600 x 600. */
const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const n1 = (n: number) => Math.round(n * 10) / 10;
const stars = (() => { const r = rnd(41); return [0, 1, 2].map(() => Array.from({ length: 26 }, () => { const x = n1(r() * 1600), y = n1(r() * 520), s = n1(0.8 + r() * 1.7); return `M${x - s} ${y}a${s} ${s} 0 1 0 ${s * 2} 0a${s} ${s} 0 1 0 ${-s * 2} 0`; }).join("")); })();
const row = (seed: number, y: (x: number) => number, gap: number, lo: number, hi: number) => { const r = rnd(seed); let d = ""; for (let x = -20; x < 1620; x += gap * (0.55 + r() * 0.9)) { const h = lo + r() * (hi - lo), w = h * 0.3, b = y(x) + 6; d += `M${n1(x)} ${n1(b - h)}l${n1(w * 0.62)} ${n1(h * 0.42)}h${n1(-w * 0.24)}l${n1(w * 0.62)} ${n1(h * 0.58)}h${n1(-w * 2)}l${n1(w * 0.62)} ${n1(-h * 0.58)}h${n1(-w * 0.24)}Z`; } return d; };
const hill1 = (x: number) => 372 + 26 * Math.sin(x / 210) + 12 * Math.sin(x / 71 + 1), hill2 = (x: number) => 430 + 24 * Math.sin(x / 260 + 2.4) + 8 * Math.sin(x / 93);
const line = (f: (x: number) => number) => { let d = "M-10 620"; for (let x = -10; x <= 1610; x += 30) d += `L${x} ${n1(f(x))}`; return d + "L1610 620Z"; };
const FOREST1 = row(7, hill1, 26, 34, 66), FOREST2 = row(23, hill2, 74, 58, 104), HILL1 = line(hill1), HILL2 = line(hill2);
/** Đường cong mềm đi qua các điểm */
const soft = (p: number[][], start = "M") => { let d = `${start}${n1(p[0][0])} ${n1(p[0][1])}`; for (let i = 1; i < p.length - 1; i++) d += `Q${n1(p[i][0])} ${n1(p[i][1])} ${n1((p[i][0] + p[i + 1][0]) / 2)} ${n1((p[i][1] + p[i + 1][1]) / 2)}`; const e = p[p.length - 1]; return d + `L${n1(e[0])} ${n1(e[1])}`; };
/** Ngọn núi đỉnh tròn, sườn lượn, một bên nắng một bên bóng, chóp tuyết chảy thành múi. x, đỉnh, nửa bề ngang, độ nghiêng của sống núi */
const peak = (seed: number, [x, y, w, lean]: number[], base: number) => {
  const r = rnd(seed * 977 + 13), a = r() * 6, b = r() * 6, c = r() * 6, h = base - y, T = Array.from({ length: 15 }, (_, i) => (i / 14) ** 1.25);
  const wide = (t: number, q: number) => w * (0.17 * Math.sqrt(t) + 0.53 * t + 0.3 * t * t + 0.035 * Math.sin(t * 9 + q) * Math.min(1, t * 5));
  const L = (t: number) => x - wide(t, a), R = (t: number) => x + wide(t, b), S = (t: number) => x + w * (lean * t + 0.05 * Math.sin(t * 13 + c) * Math.min(1, t * 4)), Y = (t: number) => y + h * t;
  const side = (f: (t: number) => number, to = 1) => T.map((t) => [f(t * to), Y(t * to)]);
  // mép tuyết: các múi dài ngắn khác nhau, u chạy từ sườn trái (0) sang sườn phải (1)
  const n = 7 + Math.floor(r() * 2), drip = Array.from({ length: n * 2 + 1 }, (_, i) => (i % 2 ? 0.45 + r() * 0.13 : 0.33 + r() * 0.05)), at = (u: number, t: number) => [L(t) + (R(t) - L(t)) * u, Y(t)];
  const hem = drip.map((t, i) => at(i / (n * 2), t)), mid = (S(0.38) - L(0.38)) / (R(0.38) - L(0.38)), k = Math.ceil(mid * n * 2);
  const top = (f: (t: number) => number, t: number) => side(f, t);
  return { body: soft([...side(L).reverse(), ...side(R)]) + "Z", shade: soft(side(S)) + soft(side(R).reverse(), "L") + "Z",
    cap: soft([...top(L, drip[0]).reverse(), ...top(R, drip[n * 2])]) + soft([...hem].reverse(), "L") + "Z",
    dim: soft([...top(S, 0.36), ...hem.slice(k)]) + soft(top(R, drip[n * 2]).reverse(), "L") + "Z" };
};
const range = (seed: number, base: number, l: number[][]) => l.map((p, i) => peak(seed + i, p, base));
const FAR = range(3, 430, [[110, 150, 250, 0.1], [1500, 138, 270, -0.06], [700, 158, 250, 0.08], [390, 84, 300, 0.12], [1095, 66, 330, 0.06]]);
const NEAR = range(21, 450, [[-10, 246, 220, 0.1], [905, 236, 230, 0.12], [570, 262, 210, 0.04], [1330, 250, 215, 0.1], [232, 212, 250, 0.08], [1590, 206, 250, -0.04]]);
const Range = ({ of, k }: { of: typeof FAR; k: 1 | 2 }) => <g className={`nui n${k}`}>{of.map((p, i) => <g key={i}><path className="than" d={p.body} /><path className="bong" d={p.shade} /><path className="tuyet" d={p.cap} /><path className="tuyet-bong" d={p.dim} /></g>)}</g>;

function House({ x, y, s, c, k, far }: { x: number; y: number; s: number; c: string; k: number; far?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} data-cham="nha">
      <g className="smoke">{[0, 1, 2].map((i) => <circle key={i} cx="21" cy="-74" r="6" style={{ animationDelay: `${-(i * 10 + Math.round(k * 5)) / 6}s` }} />)}</g>
      <rect x="15" y="-74" width="12" height="26" fill="#7d4a3a" /><path d="M12-76h18v6q-9 5-18 0Z" fill="#fff" />
      <path d="M-34-40h68V2h-68Z" fill={c} /><path d="M-34-40h68v7h-68Z" fill="#0002" />
      <path d="M-46-36 0-76l46 40q3 5-4 6-6-4-10 0-7-6-13 0-6 4-10-1-8 6-13 0-6 4-11 0-8 5-12 0-5 4-11 0-6 3-8-5Z" fill="var(--mai)" />
      <circle className="lamp" cx="-16" cy="-15" r="44" fill="url(#den-nha)" /><rect className="win" x="-26" y="-25" width="19" height="17" rx="2" /><path d="M-16.500-25v17M-26-16.500h19" stroke="#0003" strokeWidth="1.500" /><rect x="6" y="-25" width="17" height="27" rx="3" fill="#4a2c22" /><circle cx="19" cy="-11" r="1.500" fill="#ffd34e" />
      <path d="M-40 4q14-10 32-5t42 1q8 1 8 8h-82Z" fill={far ? "var(--doi1)" : "var(--doi2)"} />
    </g>);
}
const Deer = ({ x }: { x: number }) => <g transform={`translate(${x} 0)`}><path d="M0 26q2-9 14-8l14-1q4-10 10-13l10 3q2 4-3 5l-5 1q-1 9-6 12l2 9 7 6M10 26l-3 9-6 5M4 24l-5 8 1 8M27 26l6 7-1 7" fill="none" stroke="currentColor" strokeWidth="3.500" strokeLinejoin="round" strokeLinecap="round" /><path d="M2 25q4-8 16-7l12 0q4 7-3 10H8Q2 30 2 25Z" fill="currentColor" /><path d="M39 4q-6-8-2-13M36-3l-7-3M41 4q2-7 8-9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></g>;

/** `quiet`: chỉ vẽ cảnh tĩnh, dùng khi tắt cảnh động */
export function Scene({ quiet }: { quiet?: boolean }) {
  return (
    <div className={quiet ? "scene still" : "scene"} aria-hidden="true">
      <svg className="stars" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMin slice">{stars.map((d, i) => <path key={i} d={d} fill="#fff" className="d-blink" style={{ animationDelay: `${-i * 0.9}s` }} />)}</svg>
      <i className="aurora" /><i className="aurora two" />
      <i className="orb" />
      <svg className="santa" viewBox="0 0 270 70" data-cham="noel"><path d="M66 34 110 38M116 36l52 2" stroke="currentColor" strokeWidth="1.500" /><path d="M8 26q3 20 14 22h34q10-2 12-18l-9 2q-3 7-10 6l-22-2q-8-12-19-10Z" fill="#c4332a" /><path d="M8 58h56q8-1 8-8M20 48v10M52 48v10" fill="none" stroke="#e9b949" strokeWidth="3" strokeLinecap="round" /><path d="M14 26q-6-16 8-18 12 2 10 22Z" fill="#8a5a34" /><circle cx="46" cy="28" r="11" fill="#c4332a" /><circle cx="48" cy="14" r="6.500" fill="#f7c9a4" /><path d="M43 17q5 9 12 1l1 8q-9 5-14-1Z" fill="#fff" /><path d="M41 11q4-11 14-3l-10-10q-9 2-6 13Z" fill="#c4332a" /><circle cx="42" cy="-1" r="0" /><path d="M41 11h14" stroke="#fff" strokeWidth="3" strokeLinecap="round" /><Deer x={106} /><Deer x={164} /><Deer x={216} /><circle className="d-blink" cx="265" cy="8" r="3" fill="#ff4d3d" /></svg>
      <svg className="land" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <radialGradient id="den-nha"><stop offset="0" stopColor="#ffd35c" /><stop offset="1" stopColor="#ffd35c" stopOpacity="0" /></radialGradient>
        <linearGradient id="suong-nui" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--doi1)" stopOpacity="0" /><stop offset="1" stopColor="var(--doi1)" /></linearGradient>
        <Range of={FAR} k={1} /><path d="M-400 230H2000V440H-400Z" fill="url(#suong-nui)" opacity=".75" /><Range of={NEAR} k={2} /><path d="M-400 300H2000V450H-400Z" fill="url(#suong-nui)" opacity=".6" />
        <path d={FOREST1} fill="var(--rung1)" /><path d={HILL1} fill="var(--doi1)" />
        {([[352, 0.62, "#a8505a"], [598, 0.55, "#c98a4b"], [742, 0.6, "#5b7fa0"], [884, 0.56, "#b0574a"], [1196, 0.62, "#5b7fa0"], [1290, 0.54, "#c98a4b"]] as const).map(([x, s, c], i) => <House key={x} x={x} y={Math.round(hill1(x)) + 8} s={s} c={c} k={i * 0.7} far />)}
        <path d={FOREST2} fill="var(--rung2)" /><path d={HILL2} fill="var(--doi2)" />
        {([[92, 446, 1.05, "#b0574a"], [214, 470, 0.85, "#5b7fa0"], [668, 452, 0.8, "#c98a4b"], [820, 440, 1, "#b0574a"], [962, 462, 0.82, "#5b7fa0"], [1392, 462, 0.9, "#c98a4b"], [1512, 444, 1.08, "#a8505a"]] as const).map(([x, y, s, c], i) => <House key={x} x={x} y={y} s={s} c={c} k={i} />)}
        <path d="M-10 620V500q180-40 420-12t520-8 690 10v130Z" fill="var(--bg)" style={{ opacity: 0.92 } as CSSProperties} />
      </svg>
    </div>);
}
