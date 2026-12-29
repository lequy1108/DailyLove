"use client";
import { useRef } from "react";
import { late, n1, rnd } from "./Hanoi";
import { near, useBeat } from "./Que";

/* Công viên của map sinh nhật, vẽ kiểu tranh màu bột: năm lớp cùng tông, xa thì nhạt, gần thì đậm (--t1 tới --t5), chỉ có ánh đèn (--den) và một màu nhấn (--nhan) là nổi.
   Khung đất 1600 x 600, mép sân ở y = 486. Bảng màu theo giờ và theo người có sinh nhật nằm ở globals.css. */
const stars = (() => { const r = rnd(91); return [0, 1, 2].map(() => Array.from({ length: 26 }, () => { const x = n1(r() * 1600), y = n1(r() * 400), q = n1(0.6 + r() * 1.1); return `M${x - q} ${y}a${q} ${q} 0 1 0 ${q * 2} 0a${q} ${q} 0 1 0 ${-q * 2} 0`; }).join("")); })();
/** Đường ray: các đỉnh và đáy, nối bằng cung cong nằm ngang ở mỗi điểm. Đổi ở đây thì đổi cả offset-path của .toa trong globals.css */
const RAY = [[-90, 436], [150, 214], [372, 428], [600, 176], [838, 424], [1076, 196], [1310, 432], [1530, 218], [1720, 380]];
const track = RAY.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = RAY[i - 1], m = n1((a + x) / 2); return `C${m} ${b} ${m} ${y} ${x} ${y}`; }).join("");
const railY = (x: number) => { const i = Math.max(1, RAY.findIndex(([v]) => v >= x)), [x0, y0] = RAY[i - 1], [x1, y1] = RAY[i]; let lo = 0, hi = 1; for (let k = 0; k < 18; k++) { const t = (lo + hi) / 2, m = (x0 + x1) / 2, px = (1 - t) ** 3 * x0 + 3 * (1 - t) ** 2 * t * m + 3 * (1 - t) * t * t * m + t ** 3 * x1; if (px < x) lo = t; else hi = t; } const t = lo; return (1 - t) ** 3 * y0 + 3 * (1 - t) ** 2 * t * y0 + 3 * (1 - t) * t * t * y1 + t ** 3 * y1; };
/** Giàn gỗ: cột mảnh, giằng chéo, giằng ngang */
const lattice = (() => { const step = 17, xs = Array.from({ length: 100 }, (_, i) => -70 + i * step); let posts = "", cross = ""; xs.forEach((x, i) => { const y = railY(x); if (y < 440) posts += `M${x} ${n1(y)}V480`; const q = xs[i + 1]; if (q === undefined) return; const y2 = railY(q); for (let v = 200; v < 470; v += 34) if (v > Math.max(y, y2) + 4) cross += `M${x} ${v}H${q}${(i + v / 34) % 2 < 1 ? `M${x} ${v}L${q} ${v + 34}` : `M${q} ${v}L${x} ${v + 34}`}`; }); return { posts, cross }; })();
/** Dây đèn võng giữa các cột */
const WIRE = [[-40, 316], [250, 286], [486, 322], [800, 270], [1114, 322], [1236, 300], [1640, 268]];
const wires = WIRE.slice(1).map(([x, y], i) => { const [a, b] = WIRE[i], sag = (x - a) * 0.2; return { d: `M${a} ${b}Q${(a + x) / 2} ${n1((b + y) / 2 + sag)} ${x} ${y}`, lamps: Array.from({ length: Math.round((x - a) / 26) - 1 }, (_, k) => { const t = (k + 1) / Math.round((x - a) / 26); return { x: n1(a + (x - a) * t), y: n1((1 - t) ** 2 * b + 2 * t * (1 - t) * ((b + y) / 2 + sag) + t * t * y) }; }) }; });
const cypress = (x: number, y: number, h: number) => `M${x} ${y}C${n1(x - h * 0.13)} ${y} ${n1(x - h * 0.12)} ${n1(y - h * 0.52)} ${x} ${y - h}C${n1(x + h * 0.12)} ${n1(y - h * 0.52)} ${n1(x + h * 0.13)} ${y} ${x} ${y}Z`;
const crowd = (() => { const r = rnd(33); let d = ""; for (let i = 0; i < 46; i++) { const x = n1(r() * 1640 - 20), h = n1(20 + r() * 9), y = n1(487 + r() * 9), w = n1(h * 0.17); d += `M${x - w} ${y}L${n1(x - w * 1.1)} ${n1(y - h * 0.62)}Q${x} ${n1(y - h * 0.92)} ${n1(x + w * 1.1)} ${n1(y - h * 0.62)}L${x + w} ${y}ZM${n1(x - h * 0.1)} ${n1(y - h * 0.9)}a${n1(h * 0.1)} ${n1(h * 0.12)} 0 1 0 ${n1(h * 0.2)} 0a${n1(h * 0.1)} ${n1(h * 0.12)} 0 1 0 ${n1(-h * 0.2)} 0`; } return d; })();
const blades = (x0: number, n: number, seed: number) => { const r = rnd(seed); let d = ""; for (let i = 0; i < n; i++) { const x = x0 + r() * 210, h = 34 + r() * 62, b = (r() - 0.5) * 46; d += `M${n1(x - 3)} 606Q${n1(x + b * 0.3)} ${n1(606 - h * 0.6)} ${n1(x + b)} ${n1(606 - h)}Q${n1(x + b * 0.4 + 4)} ${n1(606 - h * 0.5)} ${n1(x + 3)} 606Z`; } return d; };
/** Vệt đèn hắt xuống mặt sân ướt */
const streak = (x: number, w: number, h: number, seed: number) => { const r = rnd(seed); let d = ""; for (let y = 500, i = 0; y < 500 + h; y += 7 + i * 0.8, i++) { const q = w * (0.35 + r() * 0.65) * (1 - (y - 500) / (h * 1.5)), o = (r() - 0.5) * w * 0.3; d += `M${n1(x + o - q)} ${n1(y)}Q${n1(x + o)} ${n1(y - 2)} ${n1(x + o + q)} ${n1(y)}Q${n1(x + o)} ${n1(y + 2.4)} ${n1(x + o - q)} ${n1(y)}Z`; } return d; };
const REFLECT = { ngua: streak(0, 104, 92, 4), so: streak(0, 48, 74, 9), du: streak(0, 34, 66, 14) };

const HORSE = "M-31-6C-35-17-26-24-14-22-4-20 4-21 10-27 13-36 18-44 25-49L26-56 31-50C37-47 43-41 47-35 48-31 45-29 41-30 37-32 34-32 32-31 31-23 30-15 25-9 32-8 38-9 44-14L52-7 48-3 43-8C36-2 28 0 21-1L25 12 33 20 29 23 19 14 13 0C4 2-5 2-12-1-14 7-20 11-25 13L-24 24-29 25-31 11C-27 7-25 3-25-2-32 4-38 6-44 5L-49 13-53 10-47 0C-41 0-35-2-31-6Z", TAIL = "M-31-14C-44-20-50-8-60-7-52-2-40-2-30-8Z", MANE = "M26-51C15-51 10-40 5-27 13-28 21-32 23-42Z";
const PONY = ["var(--ngua1)", "var(--ngua2)", "var(--ngua3)", "var(--ngua1)", "var(--ngua2)", "var(--ngua3)"];
const Ring = ({ back }: { back?: boolean }) => <>{PONY.map((f, i) => <g key={i} className={back ? "ngua sau" : "ngua"} style={late(i * 2)}><g transform={`translate(0 -40)${back ? " scale(-1 1)" : ""}`}><path d="M0-84V38" stroke="var(--den)" strokeWidth="1.600" opacity=".8" /><g className="ngua-nhun" style={late(i * 0.7)}><g transform="scale(.74)"><path d={TAIL} fill="var(--t4)" /><path d={HORSE} fill={f} /><path d={MANE} fill="var(--t4)" /><path d="M-10-23Q0-16 9-26L11-12Q0-6-11-12Z" fill="var(--nhan)" /></g></g></g></g>)}</>;
/** Vòng xoay: tán thanh mảnh, ánh đèn ấm hắt từ bên trong */
const Carousel = () => <g data-cham="ngua"><ellipse cy="-70" rx="190" ry="140" fill="url(#v-quang)" className="v-sang to" />
  <path d="M-118-8Q0 16 118-8L112 6Q0 32-112 6Z" fill="var(--t5)" /><path d="M-118-8Q0 16 118-8 60-24 0-24T-118-8Z" fill="var(--t4)" /><path d="M-104-12Q0-40 104-12V-144H-104Z" fill="url(#v-trong)" />
  <Ring back /><path d="M-15-14V-146H15V-14Q0-8-15-14Z" fill="var(--t3)" /><path d="M-9-24V-138M0-20V-138M9-24V-138" stroke="var(--den)" strokeWidth="1.200" opacity=".6" /><Ring />
  <path d="M-128-142C-92-160-34-184-6-228L0-240 6-228C34-184 92-160 128-142Q0-112-128-142Z" fill="var(--t4)" /><path d="M-86-133C-62-152-22-184-4-230L0-240V-122Q-46-123-86-133ZM46-126C40-160 16-196 2-232L6-228C30-184 70-158 98-135Q74-129 46-126Z" fill="var(--nhan)" opacity=".85" /><path d="M-128-142Q0-112 128-142V-131Q112-116 96-126 80-108 64-119 48-103 32-115 16-100 0-113-16-100-32-115-48-103-64-119-80-108-96-126-112-116-128-131Z" fill="var(--t5)" /><path d="M-128-142Q0-112 128-142" fill="none" stroke="var(--den)" strokeWidth="2" />
  {[-112, -80, -48, -16, 16, 48, 80, 112].map((x, i) => <circle key={x} className="den-day d-blink" cx={x} cy={n1(-117 - 13 * (x / 128) ** 2 + 4)} r="2.600" style={late(i * 0.6)} />)}<path d="M0-238V-262" stroke="var(--t4)" strokeWidth="2.500" /><circle cy="-264" r="4" fill="var(--den)" /></g>;
/** Đu quay dây: mỗi ghế văng ra ngoài theo vòng quay */
const Seat = ({ back }: { back?: boolean }) => <>{Array.from({ length: 8 }, (_, i) => <g key={i} className={back ? "ghe sau" : "ghe"} style={late(i * 1.125)}><path d="M0 0V72" stroke="var(--day-du)" strokeWidth="1" /><path d="M-4 72H4L3 80H-3Z" fill="var(--nhan)" /><path d="M-2.500 71Q-3 62 0 60 3 62 2.500 71ZM-1.500 80-3 90M1.500 80 3 90" fill="var(--t5)" stroke="var(--t5)" strokeWidth="1.600" /><circle cy="57" r="2.800" fill="var(--t5)" /></g>)}</>;
const Swings = () => <g data-cham="ngua"><ellipse cy="-150" rx="120" ry="80" fill="url(#v-quang)" className="v-sang" /><g transform="translate(0 -182)"><Seat back /></g><path d="M-7 0-4-196H4L7 0Q0 4-7 0Z" fill="var(--t4)" /><path d="M-24 0Q0-22 24 0 0 8-24 0Z" fill="var(--t5)" /><path d="M-62-180Q-40-204-5-212L0-226 5-212Q40-204 62-180 0-160-62-180Z" fill="var(--t4)" /><path d="M-34-172Q-22-200-3-212L0-226V-168Q-18-168-34-172ZM34-172Q22-200 3-212 20-200 58-178 48-174 34-172Z" fill="var(--nhan)" opacity=".85" /><path d="M-62-180Q0-160 62-180" fill="none" stroke="var(--den)" strokeWidth="1.800" /><g transform="translate(0 -178)"><Seat /></g></g>;
const Tent = ({ x, y, k }: { x: number; y: number; k: number }) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d="M-70 0-64-54H64L70 0Z" fill="var(--t3)" /><path d="M-42 0-38-54H-13L-14 0ZM14 0 13-54H38L42 0Z" fill="var(--t2)" /><path d="M-13 0Q-10-34 0-44 10-34 13 0Z" fill="var(--den)" opacity=".75" /><path d="M-84-50C-46-62-12-94 0-136 12-94 46-62 84-50Q0-34-84-50Z" fill="var(--t4)" /><path d="M-50-44C-28-62-6-96 0-136V-42Q-28-42-50-44ZM22-43C18-72 8-106 0-136 14-96 34-66 56-45Q40-43 22-43Z" fill="var(--nhan)" opacity=".7" /><path d="M0-134V-158Q14-160 22-152 12-148 0-148" fill="var(--nhan)" stroke="var(--t4)" strokeWidth="1.600" /></g>;
const Cart = ({ i }: { i: number }) => <g className="toa" style={{ animationDelay: `${(i * 0.3).toFixed(2)}s` }}><g transform="translate(0 -11)"><path d={i ? "M-14-5Q-15 6-10 7H11Q15 5 14-5Z" : "M-14-5Q-15 6-10 7H14Q24 5 26-1 18-4 13-6Z"} fill="var(--t5)" /><path d="M-13-1H14" stroke="var(--nhan)" strokeWidth="2.400" />{[-6, 6].map((x) => <g key={x}><path d={`M${x - 3}-5Q${x}-15 ${x + 3}-5Z`} fill="var(--t5)" /><circle cx={x} cy="-14" r="3" fill="var(--t5)" /><path d={`M${x - 2}-10 ${x - 5}-21M${x + 2}-10 ${x + 4}-21`} stroke="var(--t5)" strokeWidth="1.600" strokeLinecap="round" /></g>)}</g></g>;
const Loose = ({ x, y, k, f, d }: { x: number; y: number; k: number; f: string; d: number }) => <g transform={`translate(${x} ${y}) scale(${k})`} className={near(x)}><g className="bong-bay" style={late(d)}><path d="M0 22Q-5 46 2 74" fill="none" stroke="var(--day-bong)" strokeWidth="1" /><path d="M-3 25h6L0 19Z" fill={f} /><ellipse rx="17" ry="20" fill={f} /><path d="M0-20A17 20 0 0 0 0 20 26 26 0 0 1 0-20Z" fill="#1a1030" opacity=".16" /></g></g>;

export function CongVien({ quiet, age = 0 }: { quiet?: boolean; age?: number }) {
  const moving = useRef<SVGSVGElement>(null); useBeat(moving, 125);
  return (
    <div className={quiet ? "scene still vui" : "scene vui"} aria-hidden="true">
      <svg className="stars" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMin slice">{stars.map((d, i) => <path key={i} d={d} fill="#fff" className="d-blink" style={late(i * 0.9)} />)}</svg>
      <svg className="land bai nen" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <defs>
          {/* nét sơn: mép hơi rung và lốm đốm như màu bột trên giấy */}
          <filter id="v-son" x="-2%" y="-2%" width="104%" height="104%" colorInterpolationFilters="sRGB"><feTurbulence type="fractalNoise" baseFrequency=".028" numOctaves="3" seed="4" result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="4.500" result="p" /><feTurbulence type="fractalNoise" baseFrequency=".62 .5" numOctaves="2" seed="9" /><feColorMatrix values="0 0 0 0 1 0 0 0 0 .95 0 0 0 0 .85 0 0 0 -3.400 1.760" /><feComposite in2="p" operator="in" result="h" /><feComponentTransfer in="h" result="g"><feFuncA type="linear" slope=".17" /></feComponentTransfer><feMerge><feMergeNode in="p" /><feMergeNode in="g" /></feMerge></filter>
          <radialGradient id="v-dia"><stop offset="0" stopColor="var(--dia)" stopOpacity=".6" /><stop offset="1" stopColor="var(--dia)" stopOpacity="0" /></radialGradient>
          <linearGradient id="v-suong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--suong)" stopOpacity="0" /><stop offset="1" stopColor="var(--suong)" /></linearGradient>
          <linearGradient id="v-san" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--san)" /><stop offset="1" stopColor="var(--bg)" /></linearGradient>
        </defs>
        <g className="o-dia"><circle cy="214" r="300" fill="url(#v-dia)" /></g>
        <g className="son">
          <g className="o-dia"><circle cy="214" r="132" fill="var(--dia)" /></g>
          <path d="M1180 262Q1330 236 1560 250 1500 264 1392 264T1180 262ZM1330 178Q1450 160 1640 172 1560 184 1470 183T1330 178ZM120 176Q250 156 420 170 350 182 270 181T120 176ZM620 240Q760 222 960 236 880 250 780 249T620 240Z" fill="var(--may)" />
          <path d="M-20 486V404Q60 380 160 396T360 372 560 392 700 372V330L707 296 714 330V352H736V300L745 250 754 300V346H772V262L784 196 796 262V346H814V300L823 250 832 300V352H854V330L861 296 868 330V374Q980 392 1120 376T1360 388 1620 368V486Z" fill="var(--t1)" />
          <path d={lattice.cross} fill="none" stroke="var(--t2)" strokeWidth="1" opacity=".75" /><path d={lattice.posts} fill="none" stroke="var(--t2)" strokeWidth="2" />
          <path d={track} fill="none" stroke="var(--t3)" strokeWidth="7" /><path d={track} fill="none" stroke="var(--ray)" strokeWidth="2" transform="translate(0 -4)" />
        </g>
        <path d="M-20 340H1620V490H-20Z" fill="url(#v-suong)" />
        <g className="son">
          <path d={[[-8, 490, 150], [26, 492, 190], [214, 490, 128], [448, 492, 168], [478, 490, 132], [700, 490, 118], [900, 490, 150], [1140, 490, 172], [1168, 492, 128], [1222, 490, 160], [1500, 490, 146], [1602, 492, 200]].map(([x, y, h]) => cypress(x, y, h)).join("")} fill="var(--t3)" />
          <path d="M-20 490V470Q40 456 96 468T220 462 340 470 470 460 610 470 760 462 900 470 1040 460 1180 470 1310 462 1460 470 1620 460V490Z" fill="var(--t3)" />
          <Tent x={566} y={492} k={0.92} /><Tent x={1052} y={492} k={0.8} />
          <path d="M-20 488Q400 480 800 486T1620 484V700H-20Z" fill="url(#v-san)" />
          <path d={crowd} fill="var(--t4)" opacity=".62" />
        </g>
        <path d="M-20 520Q500 510 1620 518M-20 556Q600 544 1620 554" fill="none" stroke="var(--t2)" strokeWidth="1.400" opacity=".22" />
      </svg>
      <svg ref={moving} className="land bai" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <radialGradient id="v-quang"><stop offset="0" stopColor="var(--den)" stopOpacity=".7" /><stop offset=".5" stopColor="var(--den)" stopOpacity=".22" /><stop offset="1" stopColor="var(--den)" stopOpacity="0" /></radialGradient>
        <linearGradient id="v-trong" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--den)" stopOpacity=".85" /><stop offset="1" stopColor="var(--den)" stopOpacity=".25" /></linearGradient>
        <path className="chim" d="M0 0Q6-6 11 0 16-6 22 0M34 14Q39 9 43 14 47 9 52 14M56-8Q60-12 64-8 68-12 72-8" fill="none" stroke="var(--t3)" strokeWidth="1.800" strokeLinecap="round" />
        <g data-cham="tau">{[3, 2, 1, 0].map((i) => <Cart key={i} i={i} />)}</g>
        {WIRE.slice(1, -1).map(([x, y]) => <path key={x} className={near(x)} d={`M${x} 498V${y - 6}`} stroke="var(--t4)" strokeWidth="3" />)}
        {wires.map(({ d, lamps }, i) => <g key={i}><path d={d} fill="none" stroke="var(--t4)" strokeWidth="1.200" />{lamps.map((p, k) => <g key={k} className={near(p.x)}><circle className="quang-nho" cx={p.x} cy={p.y + 4} r="9" fill="url(#v-quang)" /><circle className={k % 4 ? "den-day" : "den-day d-blink"} cx={p.x} cy={p.y + 4} r="2.500" style={late(k * 0.7 + i)} /></g>)}</g>)}
        <Loose x={352} y={150} k={0.8} f="#c8553f" d={0} /><Loose x={1262} y={176} k={0.9} f="#e0a13c" d={4} /><Loose x={1322} y={120} k={0.66} f="var(--nhan)" d={8} /><Loose x={676} y={150} k={0.7} f="#d98873" d={6} />
        <g className="vet-san"><g className="o-ngua"><path d={REFLECT.ngua} /></g><g className="o-banh"><path d={REFLECT.so} /></g><g className="o-du"><path d={REFLECT.du} /></g></g>
        <g className="o-du"><g transform="translate(0 506) scale(1.080)"><Swings /></g></g>
        <g className="o-ngua"><g transform="translate(0 514)"><Carousel /></g></g>
        {/* số tuổi ghép bằng bóng đèn */}
        {age > 0 && <g className="o-banh" data-cham="banh"><g transform="translate(0 524) scale(.74)"><ellipse cy="-42" rx="96" ry="78" fill="url(#v-quang)" className="v-sang" /><g className="banh-to"><path d="M-62 0H62V9H-62Z" fill="var(--t5)" /><text textAnchor="middle" fontSize="124" fontWeight="900" letterSpacing="-4" className="so-den" y="1">{age}</text><text textAnchor="middle" fontSize="124" fontWeight="900" letterSpacing="-4" className="so-bong" y="1">{age}</text></g></g></g>}
        <g className="co-gio"><path d={blades(1424, 26, 6)} fill="var(--t5)" className={near(1500)} /></g><g className="co-gio em"><path d={blades(-60, 14, 21)} fill="var(--t5)" className={near(0)} /></g>
      </svg>
    </div>);
}
