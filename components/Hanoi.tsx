"use client";
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

/* Hà Nội đêm giao thừa: Hồ Gươm, Tháp Rùa, cầu Thê Húc, phố cổ, cầu Long Biên. Khung đất 1600 x 600, bờ xa ở y = 384, bờ gần ở y = 535.
   Màu đổi theo giờ qua data-sky, xem phần "Hà Nội" trong globals.css. */
export const rnd = (seed: number) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
export const n1 = (n: number) => Math.round(n * 10) / 10;
export const late = (s: number): CSSProperties => ({ animationDelay: `${n1(-s)}s` });
/** Màu vật thể, tối dần theo --toi khi trời về đêm */
export const c = (hex: string, k = 1): CSSProperties => ({ fill: `color-mix(in srgb, ${hex}, var(--bong) calc(var(--toi) * ${k}))` });
export const s = (hex: string, k = 1): CSSProperties => ({ stroke: `color-mix(in srgb, ${hex}, var(--bong) calc(var(--toi) * ${k}))` });
const stars = (() => { const r = rnd(97); return [0, 1, 2].map(() => Array.from({ length: 24 }, () => { const x = n1(r() * 1600), y = n1(r() * 430), q = n1(0.8 + r() * 1.5); return `M${x - q} ${y}a${q} ${q} 0 1 0 ${q * 2} 0a${q} ${q} 0 1 0 ${-q * 2} 0`; }).join("")); })();

// ---------- Nhà cao tầng phía xa ----------
const TOWERS = (() => {
  const r = rnd(33); let d = "", w = "";
  const lit = (x: number, y: number, W: number, H: number) => { for (let b = y + 7; b < y + H - 8; b += 9) for (let a = x + 4; a < x + W - 4; a += 7) if (r() < 0.42) w += `M${n1(a)} ${n1(b)}h3v4h-3Z`; };
  for (let x = -30; x < 1640; x += 24 + r() * 34) { const W = 24 + r() * 26, H = 46 + r() * 88 + (x > 1100 || x < 420 ? 22 : 0), y = 384 - H; d += r() < 0.3 ? `M${n1(x)} 390V${n1(y + 9)}L${n1(x + W / 2)} ${n1(y - 5)}L${n1(x + W)} ${n1(y + 9)}V390Z` : `M${n1(x)} 390V${n1(y)}H${n1(x + W)}V390Z`; lit(x, y + 6, W, H); }
  // hai tòa cao dễ nhận ra: một tháp vát đỉnh, một tháp giật cấp có cột thu lôi
  d += "M352 390V196Q356 168 392 158V390ZM1118 390V214H1128V180H1160V214H1170V390ZM1142 180V146H1146V180Z"; lit(354, 196, 36, 150); lit(1120, 214, 48, 130); lit(1129, 182, 30, 34);
  return { d, w };
})();

// ---------- Cầu Long Biên ----------
const TRUSS = (() => {
  let top = "", web = ""; const deck = 318;
  for (let i = 0; i < 6; i++) { const x = 440 + i * 116, m = x + 58; top += `M${x} ${deck}V${deck - 16}Q${x + 20} ${deck - 20} ${m - 14} ${deck - 48}H${m + 14}Q${x + 96} ${deck - 20} ${x + 116} ${deck - 16}`; for (let k = 0; k <= 6; k++) { const a = x + 10 + k * 16, h = 16 + 32 * Math.max(0, 1 - Math.abs(a - m) / 48); web += `M${n1(a)} ${deck}V${n1(deck - h)}`; if (k < 6) web += `M${n1(a)} ${n1(deck - h)}L${a + 16} ${deck}`; } }
  return { top, web };
})();

// ---------- Nhà ống phố cổ ----------
type Tube = { x: number; w: number; h: number; c: string; r: number };
const WALL = ["#f2c55c", "#f4e2b8", "#e9a95a", "#d98b6b", "#f0d28a", "#a9cbb8", "#efb7a0", "#e6c06a"], SHUT = ["#2f8272", "#3b6f8f", "#8a4a34", "#2f8272", "#4d7f4f"];
const tubes = (from: number, to: number, lo: number, hi: number, seed: number): Tube[] => { const r = rnd(seed), l: Tube[] = []; let last = -1; for (let x = from; x < to;) { const w = 25 + Math.round(r() * 12); let k = Math.floor(r() * 8); if (k === last) k = (k + 3) % 8; last = k; l.push({ x, w, h: Math.round(lo + r() * (hi - lo)), c: WALL[k], r: Math.floor(r() * 60) }); x += w + (r() < 0.16 ? 16 : 1); } return l; };
const HOUSES = [...tubes(-14, 372, 58, 104, 5), ...tubes(392, 688, 34, 52, 11), ...tubes(908, 1206, 34, 52, 17), ...tubes(1376, 1600, 56, 100, 41)];
function House({ x, w, h, c: wall, r }: Tube) {
  const y = 384 - h, floors = Math.max(1, Math.floor((h - 16) / 21)), two = w > 29, shut = SHUT[r % 5], roof = r % 3;
  const ws = Array.from({ length: floors }, (_, f) => (two ? [w * 0.13, w * 0.56] : [w * 0.28]).map((a) => [n1(x + a), n1(y + 8 + f * 21)])).flat();
  return (
    <g data-cham="nha">
      <path d={`M${x} 386V${y}h${w}V386Z`} style={c(wall)} /><path d={`M${n1(x + w * 0.78)} 386V${y}h${n1(w * 0.22)}V386Z`} fill="#0000001c" />
      {roof === 0 ? <><path d={`M${x - 3} ${y + 2}L${x + 3} ${y - 11}H${x + w - 3}L${x + w + 3} ${y + 2}Z`} style={c("#b9502f")} /><path d={`M${x - 3} ${y + 1}h${w + 6}`} strokeWidth="2.500" style={s("#8a3820")} /></>
        : roof === 1 ? <><path d={`M${x - 2} ${y + 3}v-6h${w + 4}v6Z`} style={c("#fff3d6")} /><path d={`M${n1(x + w / 2 - 8)} ${y - 3}a8 8 0 0 1 16 0Z`} style={c("#fff3d6")} /></>
        : <><path d={`M${x - 1} ${y + 1}h${w + 2}`} strokeWidth="3" style={s("#8d7a63")} /><path d={`M${x + 4} ${y}v-9h11v9Z`} style={c("#8fa7b5")} /></>}
      <circle className="lamp" cx={x + w / 2} cy={y + h * 0.5} r={n1(h * 0.55)} fill="url(#hn-den)" />
      {ws.map(([a, b], i) => <g key={i}><rect className="win" x={a} y={b} width={n1(w * 0.3)} height="11" /><path d={`M${n1(a - 2.2)} ${b}v11M${n1(a + w * 0.3 + 2.2)} ${b}v11`} strokeWidth="3" style={s(shut)} /></g>)}
      {floors > 1 && <path d={`M${x + 1} ${y + 26}h${w - 2}M${x + 1} ${y + 21}h${w - 2}M${x + 5} ${y + 21}v5M${n1(x + w / 2)} ${y + 21}v5M${x + w - 5} ${y + 21}v5`} strokeWidth="1.200" style={s("#5b4636")} />}
      <rect className="win" x={x + 3} y="372" width={w - 6} height="13" /><path d={`M${x - 1} 371h${w + 2}l2 6h${-w - 6}Z`} style={c(["#d63a30", "#2f8272", "#e08a2c"][r % 3])} />
    </g>);
}

// ---------- Công trình ----------
const Opera = () => (
  <g data-cham="nha" transform="translate(798 386)">
    <path d="M-92 0V-46H92V0Z" style={c("#f3cf74")} /><path d="M-54 0V-58H54V0Z" style={c("#f7da8c")} /><path d="M-92-46h38v-6h-38ZM54-46h38v-6H54Z" style={c("#fff3d6")} />
    <path d="M-90-52Q-88-74-73-76-58-74-56-52ZM56-52Q58-74 73-76 88-74 90-52Z" style={c("#7f93a0")} /><path d="M-44-64Q-34-90 0-92 34-90 44-64Z" style={c("#7f93a0")} /><path d="M-58-57h116l-6-8H-52Z" style={c("#fff3d6")} /><path d="M0-92v-13M-73-76v-8M73-76v-8" strokeWidth="2.500" style={s("#d8a33a")} />
    <circle className="lamp" cy="-30" r="86" fill="url(#hn-den)" />
    {[-44, -26, -8, 10, 28].map((x) => <path key={x} className="win" d={`M${x} 0V-34a8 8 0 0 1 16 0V0Z`} />)}{[-84, -68, 62, 78].map((x) => <path key={x} className="win" d={`M${x} -8V-30a5 5 0 0 1 10 0v22Z`} />)}
    <path d="M-48 0V-46M-30 0V-46M-12 0V-46M6 0V-46M24 0V-46M42 0V-46M49 0V-46" strokeWidth="4" style={s("#fff6df")} /><path d="M-54-46H54M-60 0H60" strokeWidth="3" style={s("#fff3d6")} />
  </g>);
/** Bưu điện bên hồ, đồng hồ chạy giờ thật */
function PostOffice() {
  const [now, setNow] = useState(() => Date.now()); useEffect(() => { const id = setInterval(() => setNow(Date.now()), 10000); return () => clearInterval(id); }, []);
  const m = (now / 6e4 + 420) % 720, face = (r: number, y: number) => <><circle cy={y} r={r} fill="#fff8e2" strokeWidth="3" style={s("#8a7a62", 0.6)} />{[0, 90, 180, 270].map((a) => <path key={a} d={`M0 ${y - r + 2}v3.500`} stroke="#4a3b2c" strokeWidth="1.800" transform={`rotate(${a} 0 ${y})`} />)}<path d={`M0 ${y}V${y - r * 0.5}`} stroke="#2a1d18" strokeWidth="2.800" strokeLinecap="round" transform={`rotate(${n1(m / 2)} 0 ${y})`} /><path d={`M0 ${y}V${n1(y - r * 0.76)}`} stroke="#2a1d18" strokeWidth="1.800" strokeLinecap="round" transform={`rotate(${n1((m % 60) * 6)} 0 ${y})`} /><circle cy={y} r="1.800" fill="#d63a30" /></>;
  return (
    <g data-cham="nha" transform="translate(1316 386)">
      <path d="M-56 0V-52H56V0Z" style={c("#d9cdb4")} /><path d="M-60-52h120v-7H-60Z" style={c("#efe6d2")} /><path d="M-22 0V-150H22V0Z" style={c("#e6dbc4")} /><path d="M10 0V-150H22V0Z" fill="#0000001a" /><path d="M-26-150h52v-7h-52Z" style={c("#fff6e2")} /><path d="M-17-157v-15h34v15Z" style={c("#d9cdb4")} /><path d="M-21-172h42L6-184H-6Z" style={c("#8d6a52")} /><path d="M0-184v-14" strokeWidth="2.500" style={s("#8d6a52")} />
      <circle className="lamp" cy="-122" r="50" fill="url(#hn-den)" />{face(18, -124)}
      {[-46, -32, 27, 41].map((x) => <g key={x}><rect className="win" x={x - 4} y="-43" width="9" height="13" /><rect className="win" x={x - 4} y="-22" width="9" height="13" /></g>)}{[-92, -72, -52].map((y) => <path key={y} className="win" d={`M-11 ${y}h7v13h-7ZM4 ${y}h7v13H4Z`} />)}<path d="M-9 0v-22a9 9 0 0 1 18 0V0Z" style={c("#6b4a3a")} />
      <path d="M-20-101h40" strokeWidth="2" style={s("#b7a98c")} />
    </g>);
}
const FlagTower = () => (
  <g transform="translate(1232 386)"><path d="M-34 0V-16H34V0ZM-26-16V-32H26V-16Z" style={c("#b98a68")} /><path d="M-34-16h68M-26-32h52" strokeWidth="2.500" style={s("#d6ab88")} /><path d="M-13-32-9-92H9L13-32Z" style={c("#c99a76")} /><path d="M3-32 4-92H9L13-32Z" fill="#0000001c" /><path d="M-12-92h24v-7h-24ZM-8-99v-13H8v13Z" style={c("#d6ab88")} /><path d="M-2-46v-8a2 2 0 0 1 4 0v8ZM-2-68v-8a2 2 0 0 1 4 0v8Z" fill="#3a2a22" /><path d="M0-112v-58" strokeWidth="2.200" style={s("#8a7a6a")} />
    <g className="co-bay"><path d="M0-170q11-5 22 0t22 0v27q-11 5-22 0t-22 0Z" fill="#da251d" /><path d="m22-165 2.300 7 7.400 0-6 4.400 2.300 7-6-4.300-6 4.300 2.300-7-6-4.400 7.400 0Z" fill="#ffde2a" /></g></g>);
const Wheel = () => (
  <g data-cham="du" transform="translate(118 262)"><path d="M0 0-38 124M0 0 38 124" strokeWidth="5" style={s("#7d8ba6")} />
    <g className="du-quay"><circle r="78" fill="none" strokeWidth="4" style={s("#eef2fb", 0.7)} /><circle r="66" fill="none" strokeWidth="2" style={s("#c8d3ea", 0.7)} />
      {Array.from({ length: 12 }, (_, i) => <g key={i} transform={`rotate(${i * 30})`}><path d="M0 0V-78" strokeWidth="1.600" style={s("#c8d3ea", 0.7)} /><circle className="d-blink" style={late(i * 0.4)} cy="-66" r="2.600" fill={["#ffd34e", "#ff7a59", "#6fe0d2"][i % 3]} /><circle cy="-80" r="8.500" style={c(["#e8452f", "#ffb627", "#1fa596", "#ff8fb0"][i % 4], 0.35)} /><circle cy="-80" r="4" fill="#fff6c9" /></g>)}
      <circle r="9" style={c("#e8452f", 0.4)} /></g></g>);
const Turtle = () => { // Tháp Rùa, đáy ở (0, 0)
  const arch = (x: number, y: number, w: number, h: number) => <path key={`${x}${y}`} d={`M${x - w / 2} ${y}v${-h + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0v${h - w / 2}Z`} className="vom" />;
  const eave = (y: number, w: number) => <path d={`M${-w - 7} ${y - 5}Q${-w + 2} ${y + 1} ${-w + 9} ${y - 3}L${-w + 13} ${y - 8}H${w - 13}L${w - 9} ${y - 3}Q${w - 2} ${y + 1} ${w + 7} ${y - 5}L${w - 1} ${y + 3}H${-w + 1}Z`} style={c("#8f8570", 0.6)} />;
  return <>
    <path d="M-46 0V-32H46V0Z" style={c("#d8cfb6", 0.5)} /><path d="M26 0V-32H46V0Z" fill="#0000001c" />{[-33, -11, 11, 33].map((x) => arch(x, -4, 13, 22))}{eave(-32, 48)}
    <path d="M-34-38V-64H34V-38Z" style={c("#d8cfb6", 0.5)} /><path d="M18-38V-64H34V-38Z" fill="#0000001c" />{[-21, 0, 21].map((x) => arch(x, -41, 11, 18))}{eave(-64, 37)}
    <path d="M-20-70V-92H20V-70Z" style={c("#d8cfb6", 0.5)} /><path d="M10-70V-92H20V-70Z" fill="#0000001c" /><circle cy="-81" r="6" className="vom" /><path d="M-29-95Q-20-90-15-96L-8-110H8L15-96Q20-90 29-95L23-88H-23Z" style={c("#8f8570", 0.6)} /><path d="M0-110v-9" strokeWidth="3" style={s("#8f8570", 0.6)} />
  </>;
};
const TREE = (x: number, y: number, r: number, k = 0) => <path key={`${x}-${y}`} d={`M${x - r} ${y}q${-r * 0.35} ${-r * 0.7} ${r * 0.35} ${-r * 0.85}q${r * 0.1} ${-r * 0.75} ${r * 0.75} ${-r * 0.6}q${r * 0.75} ${-r * 0.2} ${r * 0.8} ${r * 0.6}q${r * 0.6} ${r * 0.2} ${r * 0.15} ${r * 0.85}Z`} style={c(["#4f9468", "#3f8159", "#6aa671"][k % 3])} />;
const Bridge = () => { // cầu Thê Húc
  const y = (x: number) => 440 - 24 * Math.sin((Math.PI * (x - 14)) / 214), xs = Array.from({ length: 17 }, (_, i) => 14 + (i * 214) / 16), top = (d: number) => xs.map((x, i) => `${i ? "L" : "M"}${n1(x)} ${n1(y(x) + d)}`).join("");
  return <g>
    <path d={xs.filter((_, i) => i % 2).map((x) => `M${n1(x)} ${n1(y(x))}V462`).join("")} strokeWidth="4" style={s("#a82a1f", 0.7)} /><path d={xs.slice(1, -2).filter((_, i) => i % 2 === 0).map((x) => `M${n1(x)} ${n1(y(x) + 12)}H${n1(x + 26.7)}`).join("")} strokeWidth="2.500" style={s("#a82a1f", 0.7)} />
    <path d={top(0)} fill="none" strokeWidth="7" style={s("#e23b2a", 0.45)} /><path d={xs.map((x) => `M${n1(x)} ${n1(y(x))}v-17`).join("")} strokeWidth="3" style={s("#e23b2a", 0.45)} /><path d={top(-15) + top(-8)} fill="none" strokeWidth="2.600" style={s("#e23b2a", 0.45)} />
    <path d={top(3)} fill="none" stroke="#ffd34e" strokeWidth="1.600" strokeDasharray="1.500 9" strokeLinecap="round" />
    {[1, 5, 11, 15].map((i) => <g key={i}><circle className="lamp" cx={xs[i]} cy={y(xs[i]) - 22} r="16" fill="url(#hn-den)" /><circle cx={n1(xs[i])} cy={n1(y(xs[i]) - 21)} r="3.200" fill="#ffd34e" /></g>)}
  </g>; };
const Temple = () => (
  <g><path d="M214 462Q226 438 262 436t96 6q26 6 34 20Z" style={c("#5d9a63")} />{TREE(250, 440, 22, 1)}{TREE(344, 442, 28, 0)}{TREE(302, 432, 26, 2)}
    <g data-cham="nha"><path d="M268 446v-24h56v24Z" style={c("#e9c98c")} /><path d="M254 426q12 1 18-9l6-9h36l6 9q6 10 18 9l-8 6h-68Z" style={c("#b04a30")} /><path d="M276 408q8 0 11-7l3-6h12l3 6q3 7 11 7l-5 4h-30Z" style={c("#c55a3a")} /><circle className="lamp" cx="296" cy="434" r="34" fill="url(#hn-den)" /><path d="M289 446v-15h14v15Z" className="win" /><path d="M275 430h8v10h-8ZM309 430h8v10h-8Z" className="win" /><path d="M285 446v-20M307 446v-20" strokeWidth="2.500" style={s("#c0392b")} /></g>
    {[262, 330].map((x) => <g key={x}><path d={`M${x} 426v7`} stroke="#ffd34e" strokeWidth="1" /><ellipse cx={x} cy="437" rx="5" ry="4.500" fill="#ff4d3a" /></g>)}</g>);

// ---------- Người qua đường ----------
const Spin = ({ x, r }: { x: number; r: number }) => <g transform={`translate(${x} ${-r})`}><g className="banh-xe"><circle r={r - 1.5} fill="none" stroke="#2f333d" strokeWidth="3" /><path d={`M${-r + 2} 0H${r - 2}M0 ${-r + 2}V${r - 2}`} stroke="#9aa3b2" strokeWidth="1.200" /></g></g>;
const Rider = ({ x, y, shirt }: { x: number; y: number; shirt: string }) => <g transform={`translate(${x} ${y})`}><path d="M-6 0Q-8-20 2-24l8 4Q8-8 6 0Z" style={c(shirt, 0.45)} /><path d="M4-19 20-9" strokeWidth="5" strokeLinecap="round" style={s(shirt, 0.45)} /><path d="M0-2Q14-2 10 14" fill="none" strokeWidth="6" strokeLinecap="round" style={s("#3a4562", 0.4)} /><circle cx="6" cy="-32" r="8" style={c("#f7c9a4", 0.25)} /><path d="M-10-34Q6-52 22-34Q6-29-10-34Z" style={c("#e6cf96", 0.35)} /></g>;
export const FlowerBike = () => <g><Spin x={0} r={14} /><Spin x={52} r={14} /><path d="M0-14 16-34H42L52-14M16-34 26-12 42-34M26-12H0M42-34l-2-10h8" fill="none" strokeWidth="3" strokeLinejoin="round" style={s("#c0392b", 0.4)} /><Rider x={18} y={-38} shirt="#5c7fb8" /><path d="M-24-34H8l-5 18h-22Z" style={c("#c79a5a", 0.45)} />{[[-22, -38, "#ff8fb0"], [-12, -44, "#ffd34e"], [-2, -46, "#ff6b5e"], [6, -38, "#fff"], [-15, -36, "#ff6b5e"], [-5, -37, "#ff8fb0"]].map(([x, y, f], i) => <g key={i}><path d={`M${x} ${y}l2 9`} stroke="#4d8b57" strokeWidth="2" /><circle cx={x as number} cy={y as number} r="6" style={c(f as string, 0.3)} /><circle cx={x as number} cy={y as number} r="2" fill="#fff6c9" /></g>)}</g>;
const Cyclo = () => <g><Spin x={0} r={15} /><Spin x={62} r={12} /><Spin x={74} r={12} /><path d="M0-15 14-40M0-15H40M14-40H34L42-18" fill="none" strokeWidth="3" style={s("#2f8272", 0.4)} /><Rider x={12} y={-42} shirt="#d8a33a" /><path d="M36-16H80l-3-14H58l-4-18H38Z" style={c("#c0392b", 0.4)} /><path d="M36-46Q42-72 72-66l2 7Q56-62 50-46Z" style={c("#e2503f", 0.4)} /><path d="M38-16H82" strokeWidth="3" style={s("#d8a33a", 0.4)} /><g transform="translate(61 -31)"><path d="M-6 3Q-6-12 3-13T10 3Z" style={c("#ffe0e8", 0.3)} /><circle cx="3" cy="-19" r="7" style={c("#f7c9a4", 0.25)} /><path d="M-5-17Q-6-28 4-27T10-20Q2-23-2-20L-3-10Z" style={c("#3a2620", 0.3)} /></g></g>;
/** Khinh khí cầu: các múi vải cùng chụm ở đỉnh và miệng, k là bề ngang của múi so với quả bóng */
const gore = (k: number) => { const x = (v: number) => n1(v * k); return `M0-112C${x(30)}-112 ${x(47)}-92 ${x(47)}-68 ${x(47)}-46 ${x(24)}-32 ${x(12)}-16H${x(-12)}C${x(-24)}-32 ${x(-47)}-46 ${x(-47)}-68 ${x(-47)}-92 ${x(-30)}-112 0-112Z`; };
const Balloon = ({ a, b }: { a: string; b: string }) => <>
  <path d="M-10-14-8 6M10-14 8 6M-3-13-2.500 6M3-13 2.500 6" strokeWidth="1.200" style={s("#7a5238", 0.6)} /><path className="lamp" d="M0-22q7 9 0 15-7-6 0-15Z" fill="#ffd34e" />
  {[1, 0.78, 0.5, 0.18].map((k, i) => <path key={k} d={gore(k)} style={c(i % 2 ? b : a, 0.4)} />)}
  <path d="M0-112C30-112 47-92 47-68 47-46 24-32 12-16H4C18-34 34-46 34-68 34-90 22-106 0-112Z" fill="#00000017" /><path d="M-30-88Q-26-99-15-104" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".5" />
  <path d="M-12-17h24l-2 6h-20Z" style={c("#8a4a34", 0.5)} /><circle cy="-112" r="2.500" style={c("#8a4a34", 0.5)} />
  <circle cx="-4.500" cy="1" r="3.600" style={c("#ffd9bd", 0.3)} /><path d="M-8.200 1.200a3.700 3.700 0 0 1 7.400-.6q-3.700-1.600-7.400.6Z" style={c("#2b2320", 0.3)} /><circle cx="4.500" cy="1.500" r="3.400" style={c("#ffd9bd", 0.3)} /><path d="M1 3.500V1a3.500 3.500 0 0 1 7 0v2.500l-1.200-2.500q-3-1.200-4.600 0Z" style={c("#4a2c22", 0.3)} />
  <path d="M-11 5H11L9.500 18q-.3 2-2.500 2H-7q-2.200 0-2.500-2Z" style={c("#c08a4e", 0.5)} /><path d="M-10.200 11H10.200M-9.600 16H9.600M-4 6v13M4 6v13" strokeWidth="1" style={s("#8f5f30", 0.5)} /><path d="M-12 5H12" strokeWidth="3" strokeLinecap="round" style={s("#8f5f30", 0.5)} />
</>;

const STREAKS = (() => { const r = rnd(71); return Array.from({ length: 46 }, (_, i) => ({ x: n1(-10 + i * 35.5 + r() * 18), y: n1(390 + r() * 12), h: n1(16 + r() * 58), f: ["#ffd34e", "#ffb35c", "#ff7a59", "#ffe9a8", "#6fe0d2"][Math.floor(r() * 5)], k: r() * 6 })); })();
const RIPPLE = (() => { const r = rnd(19); return Array.from({ length: 34 }, () => { const y = 402 + r() ** 0.8 * 122, w = 14 + (y - 400) * 0.3 + r() * 20; return `M${n1(r() * 1600)} ${n1(y)}h${n1(w)}`; }).join(""); })();

export function Hanoi({ quiet }: { quiet?: boolean }): ReactNode {
  return (
    <div className={quiet ? "scene still" : "scene"} aria-hidden="true">
      <svg className="stars" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMin slice">{stars.map((d, i) => <path key={i} d={d} fill="#fff" className="d-blink" style={late(i * 0.9)} />)}</svg>
      <i className="orb" />
      <svg className="land hn" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <radialGradient id="hn-den"><stop offset="0" stopColor="#ffd35c" /><stop offset="1" stopColor="#ffd35c" stopOpacity="0" /></radialGradient>
        <linearGradient id="hn-xa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--xa1)" /><stop offset="1" stopColor="var(--xa2)" /></linearGradient>
        <linearGradient id="hn-ho" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--ho1)" /><stop offset="1" stopColor="var(--ho2)" /></linearGradient>
        <clipPath id="hn-cau"><path d="M426 280h724v60H426Z" /></clipPath><clipPath id="hn-nuoc"><path d="M1180 380h200v114h-200Z" /></clipPath>
        {([[250, 150, 0.72, "#e8452f", "#ffd34e", 0], [1490, 118, 0.9, "#1fa596", "#fff3d6", 7]] as const).map(([x, y, q, a, b, k]) => <g key={x} transform={`translate(${x} ${y}) scale(${q})`}><g className="khinh" style={late(k)} data-cham="khinh"><g className="lac"><Balloon a={a} b={b} /></g></g></g>)}
        <path d={TOWERS.d} fill="url(#hn-xa)" /><path d={TOWERS.w} className="cua-xa" />
        <Wheel />
        <g><path d="M424 318H1152" strokeWidth="6" style={s("#8d6f62")} /><path d={TRUSS.web} strokeWidth="1.600" fill="none" style={s("#a5867a")} /><path d={TRUSS.top} strokeWidth="4" fill="none" style={s("#8d6f62")} /><path d={Array.from({ length: 7 }, (_, i) => `M${436 + i * 116} 320h8v66h-8Z`).join("")} style={c("#b5a492")} />
          <g clipPath="url(#hn-cau)"><g className="tau"><path d="M0 313v-15q0-4 4-4h40v19ZM48 313v-19h40v19ZM92 313v-19h40v19ZM136 313v-19h30q12 3 14 19Z" style={c("#c0392b", 0.4)} /><path d="M5 298h7v6H5ZM16 298h7v6h-7ZM27 298h7v6h-7ZM53 298h7v6h-7ZM64 298h7v6h-7ZM75 298h7v6h-7ZM97 298h7v6h-7ZM108 298h7v6h-7ZM119 298h7v6h-7ZM141 298h7v6h-7ZM152 298h7v6h-7Z" className="win" /><path d="M0 309h180" stroke="#ffd34e" strokeWidth="1.500" /></g></g></g>
        {HOUSES.map((h) => <House key={h.x} {...h} />)}<Opera /><FlagTower /><PostOffice />
        {[384, 700, 896, 1206, 1258, 1374, 1600].map((x, i) => TREE(x, 387, 13 + (i % 3) * 4, i))}{[430, 520, 610, 980, 1070, 1160, 40, 150, 260, 1450, 1540].map((x, i) => TREE(x, 388, 8 + (i % 3) * 2, i + 1))}
        <path d="M-20 384H1620V392H-20Z" style={c("#c9bda4")} /><path d="M-20 391H1620V560H-20Z" fill="url(#hn-ho)" />
        <g className="bong-den">{STREAKS.map((q, i) => <path key={i} d={`M${q.x} ${q.y}v${q.h}`} stroke={q.f} strokeWidth="5" strokeLinecap="round" strokeDasharray="7 5" className="loang" style={late(q.k)} />)}</g><path d={RIPPLE} className="gon" strokeWidth="1.800" strokeLinecap="round" />
        <Bridge /><Temple />
        <g transform="translate(1420 446)"><g transform="scale(1 -.72)" opacity=".28"><Turtle /></g></g><path d="M1348 446q12-9 34-9h80q24 0 34 9-8 11-74 11t-74-11Z" style={c("#5d9a63")} /><path d="M1352 449q28 9 70 9t70-9" fill="none" strokeWidth="3" style={s("#b7a98c")} /><g transform="translate(1420 444)"><circle className="lamp" cy="-52" r="92" fill="url(#hn-den)" /><Turtle /></g>{TREE(1366, 446, 11, 1)}{TREE(1476, 447, 13, 2)}
        <g data-cham="rua"><g clipPath="url(#hn-nuoc)"><g className="cu-rua"><path d="M1236 500c2-24 24-36 46-36s42 14 44 36Z" style={c("#5f7f4e", 0.5)} /><path d="M1258 474l12 12 16-14 16 14 10-10M1270 486v14M1302 486v14" fill="none" strokeWidth="2.500" style={s("#46623a", 0.5)} /><path d="M1240 500c-6-14-8-24-18-28-12-4-22 4-20 13 1 8 10 11 18 9 4 2 6 4 7 6Z" style={c("#8aa665", 0.45)} /><circle cx="1213" cy="482" r="2.600" fill="#1c1c1e" /><path d="M1204 489q5 3 10 1" fill="none" stroke="#3d5230" strokeWidth="1.800" strokeLinecap="round" /></g></g><path className="gon" d="M1206 495h26M1244 497h88M1218 502h70" strokeWidth="2.200" strokeLinecap="round" /></g>
        {/* bờ gần: lối đi quanh hồ */}
        <path d="M-20 532Q300 520 640 530T1240 528 1620 526V640H-20Z" style={c("#b7a98c")} /><path d="M-20 538Q300 526 640 536T1240 534 1620 532V640H-20Z" fill="var(--bg)" />
        {[60, 330, 600, 1000, 1270, 1540].map((x, i) => <g key={x} transform={`translate(${x} 534)`}><path d="M0 0V-66M0-62Q0-72 9-72M0-62Q0-72-9-72" fill="none" strokeWidth="3" strokeLinecap="round" style={s("#3f4a4a", 0.6)} /><path d="M-5 0h10v-5H-5Z" style={c("#3f4a4a", 0.6)} />{[-10, 10].map((a) => <g key={a}><circle className="lamp" cx={a} cy="-66" r="30" fill="url(#hn-den)" /><circle cx={a} cy="-67" r="5" fill="#fff0bd" /></g>)}{i % 2 === 0 && <g transform="translate(22 0)">{[0, 9, 18, 27].map((a, k) => <g key={a}><path d={`M${a} 0v-9`} stroke="#4d8b57" strokeWidth="2" /><circle cx={a} cy={-11 - (k % 2) * 3} r="4.500" style={c(["#ff6b5e", "#ffd34e", "#ff8fb0", "#fff"][k], 0.35)} /></g>)}</g>}</g>)}
        <g className="xe-qua"><g transform="translate(0 556)"><FlowerBike /></g></g><g className="xe-qua hai"><g transform="translate(0 562)"><Cyclo /></g></g>
      </svg>
    </div>);
}
