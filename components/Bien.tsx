"use client";
import { useRef } from "react";
import { c, late, n1, rnd, s } from "./Hanoi";
import { near, useBeat } from "./Que";

/* Bãi biển Valentine. Khung đất 1600 x 600: chân trời ở y = 318, mép nước quanh y = 462, từ đó xuống là cát.
   Trăng, vệt sáng trên biển và trái tim nến thẳng hàng nhau; hai chỗ đứng khác nhau cho máy tính và điện thoại nằm trong biến --trang, --nen, --dao, --ca ở globals.css. */
const HEART = "M0 8C-12-1-9-9-3.500-9-1-9 0-7 0-6 0-7 1-9 3.500-9 9-9 12-1 0 8Z";
const stars = (() => { const r = rnd(77); return [0, 1, 2].map(() => Array.from({ length: 34 }, () => { const x = n1(r() * 1600), y = n1(r() * 470), q = n1(0.8 + r() * 1.6); return `M${x - q} ${y}a${q} ${q} 0 1 0 ${q * 2} 0a${q} ${q} 0 1 0 ${-q * 2} 0`; }).join("")); })();
/** Gợn sóng: xa thì ngắn và khít, gần thì dài và thưa */
const ripples = (seed: number) => { const r = rnd(seed); let d = ""; for (let i = 0; i < 46; i++) { const u = r() ** 1.4, y = 326 + u * 118, w = 8 + u * 46; d += `M${n1(r() * 1640 - 20)} ${n1(y)}q${n1(w / 4)} ${n1(-1 - u * 3)} ${n1(w / 2)} 0t${n1(w / 2)} 0`; } return d; };
const RIP = [ripples(3), ripples(8)];
/** Vệt trăng: những lát sáng rộng hẹp khác nhau, càng gần bờ càng rộng */
const GLOW = (() => { const r = rnd(12); return Array.from({ length: 15 }, (_, i) => { const y = 323 + i * 8.6, w = (16 + i * 4.4) * (0.6 + r() * 0.7), x = (r() - 0.5) * (6 + i * 1.6), h = 1.3 + i * 0.16; return `M${n1(x - w)} ${n1(y)}Q${n1(x)} ${n1(y - h * 2)} ${n1(x + w)} ${n1(y)}Q${n1(x)} ${n1(y + h * 2)} ${n1(x - w)} ${n1(y)}Z`; }); })();
const wave = (y: number, amp: number, seed: number) => { const r = rnd(seed); let d = `M-60 ${y}`; for (let x = -60; x < 1660; x += 172) d += `q43 ${n1(-amp * (0.6 + r()))} 86 0t86 0`; return d; };
const SHORE = [wave(456, 9, 2), wave(464, 11, 5)];
/** Hai mươi bốn ngọn nến xếp thành trái tim nằm trên cát */
const CANDLES = (() => { // chia đều theo độ dài đường viền, nếu không nến dồn cục ở hai đầu nhọn
  const pts = Array.from({ length: 721 }, (_, i) => { const t = (i / 720) * Math.PI * 2; return [16 * Math.sin(t) ** 3 * 8, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 3.5]; }), len = [0]; for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], (pts[i][1] - pts[i - 1][1]) * 1.7));
  return Array.from({ length: 24 }, (_, i) => { const at = pts[len.findIndex((l) => l >= (i / 24) * len[720])]; return { x: n1(at[0]), y: n1(at[1]), i }; }).sort((a, b) => a.y - b.y); })();
const SCATTER = (() => { const r = rnd(19); return Array.from({ length: 26 }, () => ({ x: n1((r() - 0.5) * 300), y: n1((r() < 0.4 ? -22 + r() * 12 : 16 + r() * 32)), a: Math.round(r() * 360), k: n1(0.7 + r() * 0.5), f: r() < 0.5 ? "#e8336d" : "#ff8fa8" })); })();

const Candle = ({ x, y, i }: { x: number; y: number; i: number }) => <g transform={`translate(${x} ${y})`}><circle className="nen-quang" cy="-14" r="26" fill="url(#b-nen)" /><path d="M-4.500 0V-11h9V0Q0 2.500-4.500 0Z" style={c("#fff3ea", 0.35)} /><path d="M-4.500-11h9v3q-2 3-4 0-2 3-5 0Z" style={c("#ffd9e0", 0.3)} /><g className="nen-lua" style={{ transitionDelay: `${i * 45}ms` }}><path className="d-flame" style={late(i * 0.41)} d="M0-11c-4-3-2.600-7 0-11 2.600 4 4 8 0 11Z" fill="#ffb03a" /><path d="M0-11.500c-1.800-1.600-1.200-3.600 0-5.500 1.200 1.900 1.800 3.900 0 5.500Z" fill="#fff3c4" /></g></g>;

/** Tán dừa: mỗi tàu lá là một cung cong có răng cưa */
const FROND = [[-168, 1, 0], [-140, 1.05, 1], [-112, 0.9, 1], [-64, 0.92, 0], [-38, 1.06, 1], [-8, 1, 0], [18, 0.8, 1]];
const frond = (a: number, k: number) => { const t = (a * Math.PI) / 180, L = 118 * k, up = 34, tip: [number, number] = [Math.cos(t) * L, Math.sin(t) * L * 0.62 + 34 * k], mid: [number, number] = [Math.cos(t) * L * 0.5, Math.sin(t) * L * 0.62 - up * k], at = (u: number): [number, number] => [2 * u * (1 - u) * mid[0] + u * u * tip[0], 2 * u * (1 - u) * mid[1] + u * u * tip[1]];
  let top = "", low = ""; const n = 11; for (let i = 1; i <= n; i++) { const [x, y] = at(i / n), w = Math.sin((i / n) * Math.PI * 0.86 + 0.32) * 15 * k; top += `L${n1(x)} ${n1(y - w * 0.32)}`; low = `L${n1(x - Math.cos(t) * 4)} ${n1(y + 1)}L${n1(x - Math.cos(t) * 2)} ${n1(y + w)}` + low; } return `M0 0${top}${low}Z`; };
const LEAVES = FROND.map(([a, k, f]) => ({ d: frond(a, k), f }));
export const Palm = ({ lights = true }: { lights?: boolean }) => <g data-cham="dua">
  <path d="M-15 4C-10-70 2-150 34-226L46-222C26-150 16-70 17 4Z" style={c("#a9764c", 0.55)} /><path d="M3 4C8-70 18-150 42-223L46-222C26-150 16-70 17 4Z" fill="#0000001a" />
  <path d="M-13-22q15 7 29 0M-10-52q13 7 26 0M-6-82q12 6 24 0M-1-112q11 6 22 0M6-142q10 5 20 0M15-172q9 5 18 0M25-200q8 4 15 0" fill="none" strokeWidth="2.200" style={s("#7e5433", 0.55)} />
  {lights && <><path d="M-13-10Q4-14 16-26M-10-40Q6-46 16-58M-5-72Q8-78 18-92M1-106Q12-110 22-124M9-140Q17-146 27-156" fill="none" stroke="#fff6" strokeWidth="1.300" />{[[-8, -11], [6, -17], [15, -25], [-5, -42], [8, -49], [16, -57], [0, -74], [11, -82], [18, -91], [5, -107], [15, -115], [22, -123], [13, -142], [21, -149]].map(([x, y], i) => <circle key={i} className="den-day d-blink" cx={x} cy={y} r="2.600" style={late(i * 0.7)} />)}</>}
  <g transform="translate(40 -224)"><g className="tan-dua">{LEAVES.map(({ d, f }, i) => <path key={i} d={d} style={c(f ? "#5fae6d" : "#3f8f5b", 0.62)} />)}<circle cx="-7" cy="7" r="8" style={c("#8a5a38", 0.5)} /><circle cx="8" cy="9" r="8" style={c("#9c6a43", 0.5)} /><circle cx="1" cy="15" r="8" style={c("#7a4d2f", 0.5)} /></g></g></g>;

const Dolphin = () => <g><path d="M-46 12C-34-20 14-30 44-2 47 2 58 3 60 7 52 12 42 10 36 10 10 14-14 10-32 22-34 32-46 36-52 34-48 26-48 20-46 12Z" style={c("#6f9fc4", 0.5)} /><path d="M36 10C10 14-14 10-32 22-6 24 24 24 44 8Z" style={c("#eaf4fb", 0.45)} /><path d="M-4-17Q-4-36-20-38-18-26-18-12Z" style={c("#5b8ab0", 0.5)} /><path d="M10 12Q6 28-8 30-8 20-4 13Z" style={c("#5b8ab0", 0.5)} /><circle cx="36" cy="0" r="2.600" fill="#1d2430" /><circle cx="28" cy="5" r="3.200" fill="#ff9fb0" opacity=".7" /></g>;
const Dolphins = () => <g className="ca-heo" data-cham="ca">{[-1, 1].map((m) => <g key={m} transform={`scale(${m} 1)`}><g className="ca-nhay"><g transform="scale(.52 -.52)"><Dolphin /></g></g></g>)}<path className="ca-tim" d={HEART} transform="translate(0 -62) scale(1.300)" fill="#ff5f86" /></g>;

const Crab = ({ f }: { f: string }) => <g className="cua-lac"><path d="M-15-9-23-3M-17-13-26-10M15-9 23-3M17-13 26-10" strokeWidth="3.200" strokeLinecap="round" style={s(f, 0.5)} /><path d="M-7-22v-8M7-22v-8" strokeWidth="2.600" style={s(f, 0.5)} /><path d="M-18-13C-18-27 18-27 18-13 14-3-14-3-18-13Z" style={c(f, 0.42)} /><circle cx="-7" cy="-32" r="4.600" fill="#fff" /><circle cx="7" cy="-32" r="4.600" fill="#fff" /><circle cx="-6" cy="-32" r="2.300" fill="#2a1d18" /><circle cx="8" cy="-32" r="2.300" fill="#2a1d18" /><path d="M-4-12q4 4 8 0" fill="none" stroke="#7d1f1f" strokeWidth="1.800" strokeLinecap="round" /><circle cx="-11" cy="-13" r="2.600" fill="#ff9d86" /><circle cx="11" cy="-13" r="2.600" fill="#ff9d86" />
  <g className="cang"><path d="M-16-17q-9-3-10-13" fill="none" strokeWidth="3.600" strokeLinecap="round" style={s(f, 0.5)} /><path d="M-26-29q-9-3-6-13 3 5 6 5 1-4 5-6 4 10-5 14Z" style={c(f, 0.42)} /></g><g className="cang phai"><path d="M16-17q9-3 10-13" fill="none" strokeWidth="3.600" strokeLinecap="round" style={s(f, 0.5)} /><path d="M26-29q9-3 6-13-3 5-6 5-1-4-5-6-4 10 5 14Z" style={c(f, 0.42)} /></g></g>;
const Castle = () => <g data-cham="lau"><g className="lau"><path d="M-46 0V-26H46V0Q0 6-46 0Z" style={c("#e8b878", 0.55)} /><path d="M-46-26v-9h9v5h8v-5h9v5h8v-5h9v5h8v-5h9v5h8v-5h9v5h8v-5h10v9Z" style={c("#f1c78c", 0.55)} /><path d="M-22-28V-62H22V-28Z" style={c("#efc286", 0.55)} /><path d="M-22-62v-9h9v5h8v-5h10v5h8v-5h9v9Z" style={c("#f6d29c", 0.55)} /><path d="M10-28V-66H22V-28ZM30 2V-26H46V0Z" fill="#0000001a" /><path d="M-9 2V-12Q0-24 9-12V2Z" style={c("#8a5a3a", 0.5)} /><path d={HEART} transform="translate(0 -46) scale(.9)" style={c("#c97f4a", 0.5)} /><path d="M0-68V-98" strokeWidth="2" style={s("#8a5a3a", 0.5)} /><g className="co-nha"><path d="M0-98 26-90 0-82Z" fill="#e8336d" /></g></g></g>;
const Boat = () => <g className="thuyen-xa"><path d="M-30 0H30L20 11H-20Z" style={c("#b0573f", 0.5)} /><path d="M0-2V-48" strokeWidth="2.200" style={s("#7a4a2a", 0.5)} /><path d="M3-46Q26-26 24-6H3Z" style={c("#fff6ee", 0.4)} /><path d="M-3-40Q-20-24-20-6H-3Z" style={c("#ffc2ce", 0.4)} /><circle className="den-day" cx="-24" cy="-4" r="2.600" /><circle className="den-day" cx="24" cy="-4" r="2.600" /></g>;

export function Bien({ quiet, names }: { quiet?: boolean; names?: string }) {
  const moving = useRef<SVGSVGElement>(null); useBeat(moving);
  return (
    <div className={quiet ? "scene still bien" : "scene bien"} aria-hidden="true">
      <svg className="stars" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMin slice">{stars.map((d, i) => <path key={i} d={d} fill="#fff" className="d-blink" style={late(i * 0.9)} />)}</svg>
      <svg className="land bai nen" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <linearGradient id="b-bien" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--ho1)" /><stop offset="1" stopColor="var(--ho2)" /></linearGradient><linearGradient id="b-cat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--cat1)" /><stop offset="1" stopColor="var(--bg)" /></linearGradient>
        <radialGradient id="b-trang"><stop offset="0" stopColor="var(--quang)" stopOpacity=".75" /><stop offset=".45" stopColor="var(--quang)" stopOpacity=".28" /><stop offset="1" stopColor="var(--quang)" stopOpacity="0" /></radialGradient>
        <g className="o-trang"><circle cy="232" r="150" fill="url(#b-trang)" /><circle cy="232" r="52" fill="var(--mat-trang)" /><path className="hang-trang" d="M-22 214a9 9 0 1 0 18 0a9 9 0 1 0-18 0M10 244a13 13 0 1 0 26 0a13 13 0 1 0-26 0M-20 254a6 6 0 1 0 12 0a6 6 0 1 0-12 0" /></g>
        <path d="M-20 322V298Q30 262 74 268 96 226 134 232 168 240 178 274 214 250 246 266 280 286 318 322ZM560 322Q590 290 628 288 648 262 676 270 704 286 716 300 744 294 770 322ZM1080 322Q1104 296 1136 292 1160 262 1186 272 1216 298 1240 322Z" fill="var(--xa1)" />
        <path d="M-20 318H1620V448H-20Z" fill="url(#b-bien)" />
        <path d="M-60 440H1660V700H-60Z" fill="url(#b-cat)" /><path d="M-60 440H1660V476Q1240 488 800 478T-60 482Z" fill="var(--ho2)" opacity=".22" />
        <path d="M-60 530C200 506 420 560 700 544S1240 520 1660 548V700H-60Z" fill="var(--cat2)" opacity=".5" />
        <g transform="translate(384 566)"><path d="M0-9 3-3l7 .6-5.300 4.600L6.500 9 0 5.400-6.500 9l1.800-6.800L-10-2.400-3-3Z" style={c("#ff9a6b", 0.5)} /></g><g transform="translate(1180 572) scale(1.100)"><path d="M0 8C-14 4-12-10 0-10S14 4 0 8Z" style={c("#ffd0d8", 0.5)} /><path d="M0 7V-9M0 7-7-7M0 7 7-7" strokeWidth="1.300" style={s("#e58ba0", 0.5)} /></g><g transform="translate(700 580)"><path d="M0-9 3-3l7 .6-5.300 4.600L6.500 9 0 5.400-6.500 9l1.800-6.800L-10-2.400-3-3Z" style={c("#ff9a6b", 0.5)} /></g>
      </svg>
      <svg ref={moving} className="land bai" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <radialGradient id="b-nen"><stop offset="0" stopColor="#ffb04a" stopOpacity=".6" /><stop offset="1" stopColor="#ff7a5a" stopOpacity="0" /></radialGradient>
        <g className="song"><path d={`${SHORE[0]}V424H-60Z`} fill="var(--ho2)" /></g>
        {RIP.map((d, i) => <path key={i} d={d} className={i ? "gon-song sau" : "gon-song"} />)}
        <g className="o-trang">{GLOW.map((d, i) => <path key={i} d={d} className="vet-trang" style={late((i * 0.53) % 3)} />)}</g>
        <g className="o-dao"><path d="M-62 322Q-40 296-12 294 24 292 58 322Z" style={c("#7d7a96", 0.6)} /><path d="M-15 296-10 226H10L15 296Z" style={c("#fff6f0", 0.45)} /><path d="M-13 272-12 254H12L13 272ZM-11 240-10 226H10L11 240Z" style={c("#e0506e", 0.5)} /><path d="M-13 226H13v-4H-13ZM-8 222v-14H8v14Z" style={c("#6b4a5c", 0.4)} /><path d="M-11 208Q0 194 11 208Z" style={c("#e0506e", 0.5)} /><circle className="den-day" cy="215" r="5" /><g className="tia-den"><path d="M0 215-190 188V236Z" /></g></g>
        <g className="thuyen-di"><g transform="translate(0 336) scale(.86)"><Boat /></g></g>
        <g className="o-ca"><g transform="translate(0 396)"><Dolphins /></g></g>
        <g className="song"><path d={SHORE[0]} className="bot" /></g><g className="song hai"><path d={SHORE[1]} className="bot mong" /></g>
        {[[-6, 540, 1.16, 1], [1590, 536, 1.06, -1], [1010, 520, 0.9, -1]].map(([x, y, k, m]) => <g key={x} className={x === 1010 ? "chi-dt" : near(x)} transform={`translate(${x} ${y}) scale(${k * m} ${k})`}><Palm /></g>)}
        <g className={near(330)} transform="translate(332 536) scale(.86)"><Castle /></g>
        <g className="o-nen" data-cham="nen"><g transform="translate(0 531)"><ellipse cy="6" rx="165" ry="58" className="nen-san" fill="url(#b-nen)" />{SCATTER.map((p, i) => <path key={i} d="M0-8C7-4 6 5 0 8-6 5-7-4 0-8Z" transform={`translate(${p.x} ${p.y}) scale(${p.k} ${n1(p.k * 0.55)}) rotate(${p.a})`} style={c(p.f, 0.35)} />)}{names && <text className="chu-cat" textAnchor="middle" y="6" fontSize={names.length > 14 ? 17 : 24} fontWeight="900">{names}</text>}{CANDLES.map((p) => <Candle key={p.i} {...p} />)}</g></g>
        <g className="cua-di"><g transform="translate(0 599)" data-cham="cua"><Crab f="#ff6b4a" /></g></g><g className="cua-di em"><g transform="translate(0 580) scale(.74)" data-cham="cua"><Crab f="#ff8fa0" /></g></g>
      </svg>
    </div>);
}
/** Khoảnh khắc nhỏ khi chạm vào trái tim nến: tắt hết rồi thắp lại từng ngọn */
export const relight = (el: Element) => { el.classList.add("tat"); setTimeout(() => el.classList.remove("tat"), 420); };
