import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "@/lib/dates";
import { Flower } from "./SideDecor";

/* Đồ trang trí ngồi trên thanh dock. Khung 452 x 80, mép trên của thanh ở y = 60. */
type P = [number, number];
/** Nối các điểm bằng đường cong có tiếp tuyến ngang, nên mép luôn mềm, không bị gãy góc */
const wave = (l: P[]) => l.slice(1).map(([x, y], i) => { const [a, b] = l[i], m = (a + x) / 2; return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join("");
const blob = (top: P[], low: P[]) => `M-5 64C-7 54 2 ${top[0][1]} ${top[0].join(" ")}${wave(top)}C438 ${top.at(-1)![1]} 447 54 445 64C445 ${low[0][1] - 3} 440 ${low[0][1]} ${low[0].join(" ")}${wave(low)}C4 ${low.at(-1)![1]} -4 ${low.at(-1)![1]} -5 64Z`;
const SNOW_LOW: P[] = [[428, 74], [404, 65], [376, 72], [344, 64], [312, 75], [282, 65], [254, 71], [222, 63.500], [190, 74], [158, 65], [130, 70], [100, 63.500], [68, 75], [40, 66], [18, 72]];
const SNOW = blob([[16, 49], [58, 42], [108, 48], [164, 39], [222, 46], [284, 38], [340, 46], [390, 41], [426, 49]], SNOW_LOW);
const ICING_LOW: P[] = [[430, 72], [414, 64], [398, 75], [380, 64], [354, 69], [330, 63], [312, 76], [294, 64], [266, 70], [240, 63], [222, 75], [204, 64], [178, 68], [150, 63], [132, 76], [114, 64], [88, 70], [62, 63], [44, 75], [28, 64], [14, 71]];
const ICING = blob([[14, 53], [80, 50], [150, 53], [220, 49.500], [300, 53], [370, 50], [428, 53]], ICING_LOW);
const HEART = "M0 30C-44 2-34-32-13-32-4-32 0-24 0-19 0-24 4-32 13-32 34-32 44 2 0 30Z", STAR = "M0-14 3-3 14 0 3 3 0 14-3 3-14 0-3-3Z";
const late = (n: number): CSSProperties => ({ animationDelay: `${-n}s` });
const Leaf = ({ x, y, r, s = 1, c = "#5a9c66" }: { x: number; y: number; r: number; s?: number; c?: string }) => <path d="M0 0C-10-8-9-24 0-32 9-24 10-8 0 0Z" fill={c} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />;
const Heart = ({ x, y, s, r = 0, c }: { x: number; y: number; s: number; r?: number; c: string }) => <path d={HEART} fill={c} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} />;
const Sprinkles = () => <>{[[34, 57, 20], [70, 56, -40], [104, 58, 70], [146, 57, 10], [186, 56, -60], [236, 57, 35], [278, 58, -15], [322, 56, 60], [360, 57, -35], [404, 57, 15]].map(([x, y, r], i) => <rect key={x} x="-4.500" y="-1.600" width="9" height="3.200" rx="1.600" fill={`var(--o${(i % 3) + 1})`} transform={`translate(${x} ${y}) rotate(${r})`} />)}</>;

const TOP: Record<Theme, (year: number) => ReactNode> = {
  noel: () => <>
    <defs><linearGradient id="dk-snow" x2="0" y2="1"><stop stopColor="#fff" /><stop offset=".55" stopColor="#fafdff" /><stop offset="1" stopColor="#d5e4ee" /></linearGradient><filter id="dk-soft" x="-5%" y="-40%" width="110%" height="200%"><feGaussianBlur stdDeviation="2.600" /></filter><clipPath id="dk-clip"><path d={SNOW} /></clipPath></defs>
    <path d={SNOW} fill="#050d0b" opacity=".45" transform="translate(0 4)" filter="url(#dk-soft)" />
    <g className="dock-snow"><path d={SNOW} fill="url(#dk-snow)" />
      <g clipPath="url(#dk-clip)"><path d={`M${SNOW_LOW[0].join(" ")}${wave(SNOW_LOW)}`} fill="none" stroke="#a9c6d8" strokeWidth="5" opacity=".55" filter="url(#dk-soft)" />
        {[[60, 47, 34], [166, 44, 40], [286, 43, 42], [392, 46, 30]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r} ry="4.500" fill="#fff" filter="url(#dk-soft)" />)}</g></g>
    {[[88, 55], [206, 53], [330, 54]].map(([x, y], i) => <path key={x} className="d-blink" style={late(i)} d={STAR} transform={`translate(${x} ${y}) scale(.3)`} fill="#8fc3e0" />)}
  </>,
  nammoi: (year) => <>
    <path d="M4 60Q58 80 112 60T220 60 328 60 436 60" fill="none" stroke="#ffd34e" strokeWidth="5" strokeDasharray="1.500 5" strokeLinecap="round" />
    {[[4, 60], [58, 69], [112, 60], [328, 60], [382, 51], [436, 60]].map(([x, y], i) => <path key={x} className="d-blink" style={late(i * 0.7)} d={STAR} transform={`translate(${x} ${y}) scale(${i % 2 ? 0.75 : 1})`} fill={`var(--o${(i % 3) + 1})`} />)}
    {String(year).split("").map((n, i) => <g key={i} className="d-float dock-float" style={late(i * 1.7)}><text x={169 + i * 34} y="54" textAnchor="middle" fontSize="50" fontWeight="900" fill="#ffd34e" stroke="#a8780c" strokeWidth="2" paintOrder="stroke">{n}</text></g>)}
  </>,
  tet: () => <>
    <path d="M-4 68C30 62 60 56 96 58S160 46 196 50M62 58C74 48 82 40 98 36M128 56c10 4 22 8 34 6" fill="none" stroke="#5a2a1c" strokeWidth="6" strokeLinecap="round" />
    {[[20, 58, 0.62], [58, 50, 0.78], [98, 34, 0.6], [92, 60, 0.5], [130, 49, 0.72], [166, 62, 0.46], [172, 45, 0.55], [200, 49, 0.42]].map(([x, y, s], i) => <Flower key={i} x={x} y={y} s={s} n={5} c="#ff9dba" m="#ffe08a" />)}
    {[[348, -14], [392, 9]].map(([x, r], i) => <g key={x} transform={`translate(${x} 66) rotate(${r})`}><rect x="-17" y="-46" width="34" height="48" rx="5" fill={i ? "#ff5146" : "#ef3b30"} stroke="#ffd23c" strokeWidth="2" /><path d="M-17-34Q0-22 17-34" fill="none" stroke="#ffd23c" strokeWidth="2" /><circle cy="-18" r="7.500" fill="#ffd23c" /><path d="M0-22v8M-4-18h8" stroke="#ef3b30" strokeWidth="2" strokeLinecap="round" /></g>)}
    {[[322, 60], [418, 61], [370, 63]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="8" fill="#ffd23c" stroke="#c98a10" strokeWidth="2" /><rect x={x - 2.500} y={y - 2.500} width="5" height="5" fill="#c98a10" /></g>)}
  </>,
  valentine: () => <>
    <path d={ICING} fill="#ff9fb2" /><path d="M20 55Q120 51 220 54T420 55" fill="none" stroke="#ffd5dd" strokeWidth="3" strokeLinecap="round" />
    {[[40, 44, 0.5, -14, 1], [70, 50, 0.3, 12, 2], [212, 50, 0.32, -10, 2], [238, 42, 0.56, 9, 1], [268, 51, 0.28, -16, 1], [376, 50, 0.3, -12, 2], [402, 42, 0.52, 12, 1]].map(([x, y, s, r, c]) => <Heart key={x} x={x} y={y} s={s} r={r} c={`var(--o${c})`} />)}
  </>,
  hoa: () => <>
    <path d="M6 61Q110 55 220 61T434 60" fill="none" stroke="#4d8b57" strokeWidth="5" strokeLinecap="round" />
    {[[22, -50], [52, 20], [92, -30], [138, 38], [182, -44], [226, 10], [268, -28], [310, 42], [352, -18], [398, 34], [424, 58]].map(([x, r], i) => <Leaf key={x} x={x} y={61} r={r} s={0.72 + (i % 3) * 0.12} c={i % 2 ? "#5a9c66" : "#77b37c"} />)}
    {[[34, 52, 0.7, "#ea5f92"], [72, 58, 0.48, "#fff"], [116, 54, 0.62, "#f7b32b"], [160, 58, 0.5, "#f48a6a"], [204, 52, 0.68, "#fff"], [246, 57, 0.5, "#ea5f92"], [290, 53, 0.64, "#f48a6a"], [332, 58, 0.48, "#f7b32b"], [376, 52, 0.7, "#ea5f92"], [414, 58, 0.52, "#fff"]].map(([x, y, s, c]) => <Flower key={x as number} x={x as number} y={y as number} s={s as number} c={c as string} m={c === "#f7b32b" ? "#b5651d" : "#ffd34e"} />)}
  </>,
  sinhnhat: () => <>
    {[88, 176, 264, 352].map((x, i) => <g key={x}><rect x={x - 5} y="26" width="10" height="32" rx="4" fill={i % 2 ? "#3d7f8a" : "#c8553f"} /><path d={`M${x - 5} 36l10-6M${x - 5} 46l10-6`} stroke="#fff" strokeWidth="2.500" /><path className="d-flame" style={late(i * 0.4)} d={`M${x} 6c8 9 7 17 0 18-7-1-8-9 0-18Z`} fill="#ff8a1f" /><path className="d-flame" style={late(i * 0.4)} d={`M${x} 13c4 5 3 9 0 10-3-1-4-5 0-10Z`} fill="#ffe27a" /></g>)}
    <path d={ICING} fill="#f3dfc3" /><path d="M20 55Q120 51 220 54T420 55" fill="none" stroke="#fff6e4" strokeWidth="3" strokeLinecap="round" /><path d="M70 62h0M150 66h0M236 63h0M318 66h0M392 62h0" stroke="#c8553f" strokeWidth="6" strokeLinecap="round" /><path d="M110 67h0M196 65h0M278 67h0M356 64h0" stroke="#e0a13c" strokeWidth="5" strokeLinecap="round" />
  </>,
  kyniem: () => <>
    <path d="M4 60Q58 78 112 60T220 60 328 60 436 60" fill="none" stroke="#ffb79a" strokeWidth="2.500" />
    {[[31, 67], [85, 67], [355, 53.500], [409, 53.500]].map(([x, y], i) => <g key={x}><circle className="d-blink" style={late(i * 0.8)} cx={x} cy={y + 5} r="12" fill="#ffd0a8" opacity=".35" /><circle className="d-blink" style={late(i * 0.8)} cx={x} cy={y + 5} r="5.500" fill="#ffe3c4" /></g>)}
    <g transform="translate(220 49) scale(.88)"><path d="M-6 4-27 17l11 1 2 8L4 8ZM6 4 27 17l-11 1-2 8L-4 8Z" fill="#e8485e" /><path d="M0 0C-16-26-52-30-54-12-56 8-22 14 0 4 22 14 56 8 54-12 52-30 16-26 0 0Z" fill="#ff5f73" /><path d="M-10-3C-22-16-40-18-42-10-42 0-24 4-10 1ZM10-3C22-16 40-18 42-10 42 0 24 4 10 1Z" fill="#c9364c" /><rect x="-9" y="-10" width="18" height="19" rx="7" fill="#ff8a98" /></g>
  </>,
  thuong: () => <>
    <g className="cat-nap"><path d="M330 60c-2-26 22-38 48-36 30 2 42 18 42 36Z" fill="#ffb84d" /><path d="M366 26l4 12M384 25l2 13M401 31l-2 11" stroke="#eda035" strokeWidth="5" strokeLinecap="round" /></g>
    <path d="M414 54c12 2 14 12 9 22" fill="none" stroke="#ffb84d" strokeWidth="9" strokeLinecap="round" /><path d="M425 68q0 5-2 8" stroke="#eda035" strokeWidth="9" strokeLinecap="round" fill="none" />
    <path d="M313 44l-3-15q0-4 4-2l10 7h14l10-7q4-2 4 2l-3 15c4 12-6 18-18 18s-22-6-18-18Z" fill="#ffc266" /><path d="M320 47q4 4 8 0M334 47q4 4 8 0" fill="none" stroke="#1c1c1e" strokeWidth="2.200" strokeLinecap="round" /><path d="M329 51h5l-2.500 3Z" fill="#ff6b5e" /><rect x="334" y="54" width="26" height="9" rx="4.500" fill="#ffc266" />
    {[[296, 30, 11], [284, 18, 14], [270, 4, 17]].map(([x, y, s], i) => <text key={x} className="zzz" style={{ animationDelay: `${i * 0.5}s` }} x={x} y={y + 12} fontSize={s} fontWeight="900" fill="var(--quiet)">z</text>)}
    <Leaf x={40} y={52} r={-34} s={0.8} /><Leaf x={42} y={52} r={6} s={1} c="#77b37c" /><Leaf x={44} y={52} r={42} s={0.75} /><path d="M26 44h32l-4 16q-1 3-4 3H34q-3 0-4-3Z" fill="#ff8a6b" /><rect x="23" y="41" width="38" height="8" rx="4" fill="#ff9d82" />
  </>,
};
export function DockTop({ theme, today }: { theme: Theme; today: string }) {
  const year = Number(today.slice(0, 4)) + (today.slice(5) > "06-30" ? 1 : 0);
  return <svg className="dock-top" key={theme} viewBox="-6 0 452 80" aria-hidden="true">{TOP[theme](year)}</svg>;
}
