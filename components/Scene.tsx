import type { CSSProperties } from "react";

/* Cảnh làng tuyết phía sau cùng. Màu đổi theo giờ qua data-sky, xem phần "Làng tuyết" trong globals.css. Khung đất 1600 x 600. */
const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const n1 = (n: number) => Math.round(n * 10) / 10;
const stars = (() => { const r = rnd(41); return [0, 1, 2].map(() => Array.from({ length: 26 }, () => { const x = n1(r() * 1600), y = n1(r() * 520), s = n1(0.8 + r() * 1.7); return `M${x - s} ${y}a${s} ${s} 0 1 0 ${s * 2} 0a${s} ${s} 0 1 0 ${-s * 2} 0`; }).join("")); })();
const row = (seed: number, y: (x: number) => number, gap: number, lo: number, hi: number) => { const r = rnd(seed); let d = ""; for (let x = -20; x < 1620; x += gap * (0.55 + r() * 0.9)) { const h = lo + r() * (hi - lo), w = h * 0.3, b = y(x) + 6; d += `M${n1(x)} ${n1(b - h)}l${n1(w * 0.62)} ${n1(h * 0.42)}h${n1(-w * 0.24)}l${n1(w * 0.62)} ${n1(h * 0.58)}h${n1(-w * 2)}l${n1(w * 0.62)} ${n1(-h * 0.58)}h${n1(-w * 0.24)}Z`; } return d; };
const hill1 = (x: number) => 372 + 26 * Math.sin(x / 210) + 12 * Math.sin(x / 71 + 1), hill2 = (x: number) => 430 + 24 * Math.sin(x / 260 + 2.4) + 8 * Math.sin(x / 93);
const line = (f: (x: number) => number) => { let d = "M-10 620"; for (let x = -10; x <= 1610; x += 30) d += `L${x} ${n1(f(x))}`; return d + "L1610 620Z"; };
const FOREST1 = row(7, hill1, 26, 34, 66), FOREST2 = row(23, hill2, 74, 58, 104), HILL1 = line(hill1), HILL2 = line(hill2);
/** Đỉnh núi kèm chóp tuyết */
const peaks = (l: [number, number, number][], base: number) => l.map(([x, y, w]) => ({ body: `M${x - w} ${base}L${x - w * 0.45} ${y + (base - y) * 0.42}L${x - w * 0.3} ${y + (base - y) * 0.36}L${x} ${y}L${x + w * 0.26} ${y + (base - y) * 0.3}L${x + w * 0.42} ${y + (base - y) * 0.36}L${x + w} ${base}Z`,
  cap: `M${x} ${y}L${n1(x + w * 0.26)} ${n1(y + (base - y) * 0.3)}l${n1(-w * 0.1)} -8l${n1(-w * 0.08)} 18l${n1(-w * 0.1)} -14l${n1(-w * 0.1)} 20l${n1(-w * 0.07)} -16l${n1(-w * 0.09)} 12Z` }));
const FAR = peaks([[120, 128, 250], [430, 70, 300], [760, 112, 270], [1060, 52, 330], [1400, 96, 290]], 420), NEAR = peaks([[-20, 212, 230], [270, 190, 240], [600, 222, 230], [905, 182, 260], [1230, 206, 240], [1570, 176, 260]], 440);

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
        {FAR.map((p, i) => <g key={i}><path d={p.body} fill="var(--nui1)" /><path d={p.cap} fill="var(--chop)" opacity=".75" /></g>)}
        {NEAR.map((p, i) => <g key={i}><path d={p.body} fill="var(--nui2)" /><path d={p.cap} fill="var(--chop)" /></g>)}
        <path d={FOREST1} fill="var(--rung1)" /><path d={HILL1} fill="var(--doi1)" />
        {([[352, 0.62, "#a8505a"], [598, 0.55, "#c98a4b"], [742, 0.6, "#5b7fa0"], [884, 0.56, "#b0574a"], [1196, 0.62, "#5b7fa0"], [1290, 0.54, "#c98a4b"]] as const).map(([x, s, c], i) => <House key={x} x={x} y={Math.round(hill1(x)) + 8} s={s} c={c} k={i * 0.7} far />)}
        <path d={FOREST2} fill="var(--rung2)" /><path d={HILL2} fill="var(--doi2)" />
        {([[92, 446, 1.05, "#b0574a"], [214, 470, 0.85, "#5b7fa0"], [668, 452, 0.8, "#c98a4b"], [820, 440, 1, "#b0574a"], [962, 462, 0.82, "#5b7fa0"], [1392, 462, 0.9, "#c98a4b"], [1512, 444, 1.08, "#a8505a"]] as const).map(([x, y, s, c], i) => <House key={x} x={x} y={y} s={s} c={c} k={i} />)}
        <path d="M-10 620V500q180-40 420-12t520-8 690 10v130Z" fill="var(--bg)" style={{ opacity: 0.92 } as CSSProperties} />
      </svg>
    </div>);
}
