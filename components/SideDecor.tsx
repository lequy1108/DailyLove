import type { CSSProperties, ReactNode } from "react";
import type { Theme } from "@/lib/dates";
import { newYear } from "@/lib/nam-moi";
import { Couple } from "./Couple";

/* Cảnh trang trí hai bên trên màn hình rộng. Mỗi cảnh vẽ trong khung 320 x 640, chân ở y = 640. */
type At = { x: number; y: number; s?: number };
const at = ({ x, y, s = 1 }: At) => `translate(${x} ${y}) scale(${s})`;
const delay = (n: number) => ({ animationDelay: `${-n}s` }) as CSSProperties;
const HEART = "M0 30C-44 2-34-32-13-32-4-32 0-24 0-19 0-24 4-32 13-32 34-32 44 2 0 30Z";

const Heart = ({ c, r = 0, ...p }: At & { c: string; r?: number }) => <g transform={at(p)}><g className="d-float" style={delay(p.x % 7)}><path d={HEART} fill={c} transform={`rotate(${r})`} /></g></g>;
const Star = ({ c, ...p }: At & { c: string }) => <g transform={at(p)}><path className="d-blink" style={delay(p.x % 5)} d="M0-14 3-3 14 0 3 3 0 14-3 3-14 0-3-3Z" fill={c} /></g>;
const Balloon = ({ c, heart, ...p }: At & { c: string; heart?: boolean }) => (
  <g className="balloon" transform={at(p)}><g className="d-float" style={delay((p.x * 3 + p.y) % 7)}>
    <path d="M0 40q-14 40 2 78t-4 84" fill="none" stroke="var(--line)" strokeWidth="2" />
    {heart ? <path d={HEART} fill={c} transform="scale(1.35)" /> : <><path d="M-5 47 0 39l5 8Z" fill={c} /><ellipse rx="32" ry="40" fill={c} /></>}
    <path d="M-19-12q2-14 13-18" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".6" />
  </g></g>);
const Gift = ({ c, b, w = 90, h = 70, ...p }: At & { c: string; b: string; w?: number; h?: number }) => (
  <g transform={at(p)}><rect y={-h} width={w} height={h} rx="8" fill={c} /><rect x="-5" y={-h - 8} width={w + 10} height="22" rx="7" fill={c} /><path d={`M-5 ${-h + 14}h${w + 10}`} stroke="#0002" strokeWidth="3" />
    <rect x={w / 2 - 7} y={-h - 8} width="14" height={h + 8} fill={b} /><path d={`M${w / 2} ${-h - 8}c-30-2-34-28-18-28 12 0 18 16 18 28 0-12 6-28 18-28 16 0 12 26-18 28Z`} fill={b} /></g>);
export const Flower = ({ c, m = "#ffd34e", n = 6, ...p }: At & { c: string; m?: string; n?: number }) => (
  <g transform={at(p)}>{Array.from({ length: n }, (_, i) => <ellipse key={i} cy="-17" rx="11" ry="16" fill={c} transform={`rotate(${(360 / n) * i})`} />)}<circle r="9" fill={m} /></g>);
const Stem = ({ h, c, k, leaf = "#4d8b57", bend = 14, n = 6, ...p }: At & { h: number; c: string; k: number; leaf?: string; bend?: number; n?: number }) => (
  <g transform={at(p)}><g className="d-sway" style={delay(k)}>
    <path d={`M0 0Q${bend} ${-h / 2} 0 ${-h}`} fill="none" stroke={leaf} strokeWidth="6" strokeLinecap="round" />
    <path d={`M${bend / 2} ${-h * 0.4}q34-34 52-14-18 28-52 14ZM${bend / 2} ${-h * 0.25}q-34-34-52-14 18 28 52 14Z`} fill={leaf} />
    <Flower x={0} y={-h} s={1.7} c={c} n={n} />
  </g></g>);
export const Pine = ({ c, snow = true, ...p }: At & { c: string; snow?: boolean }) => (
  <g transform={at(p)}><rect x="-12" y="-34" width="24" height="34" rx="4" fill="#7a5238" />
    <path d="M0-330C8-300 34-268 52-250q-14 4-24 2c10 24 32 46 54 60q-18 6-32 2c12 26 38 56 66 72-6 14-28 18-46 14 8 26 22 42 40 54-8 14-60 20-110 20s-102-6-110-20c18-12 32-28 40-54-18 4-40 0-46-14 28-16 54-46 66-72q-14 4-32-2c22-14 44-36 54-60q-10 2-24-2C-34-268-8-300 0-330Z" fill={c} />
    {snow && <path d="M0-330c6 24 22 48 38 66-10 8-16-4-24 2s-14 6-20-2-16 4-26-4c14-16 26-38 32-62ZM-66-186q14 14 26 4 14 14 30 2 16 12 30-2 14 12 34-2l28 32q-22 12-34-2-16 16-34 0-20 16-36 0-18 14-34 0-18 12-38 0Z" fill="#fff" opacity=".9" />}</g>);
const Pot = ({ c, ...p }: At & { c: string }) => <g transform={at(p)}><path d="M-52-78H52L40-6q-1 6-8 6h-64q-7 0-8-6Z" fill={c} /><rect x="-60" y="-94" width="120" height="24" rx="9" fill={c} /><path d="M-52-70H52" stroke="#0002" strokeWidth="4" /></g>;
const Lantern = ({ y, x, s = 1, k }: At & { k: number }) => (
  <g transform={`translate(${x} 0)`}><g className="d-hang" style={delay(k)}><path d={`M0-600V${y}`} stroke="#ffd23c" strokeWidth="2" />
    <g transform={`translate(0 ${y}) scale(${s})`}><rect x="-18" width="36" height="10" rx="4" fill="#ffd23c" /><ellipse cy="48" rx="48" ry="42" fill="#ef3b30" /><path d="M0 8v80M-24 12q-20 36 0 72M24 12q20 36 0 72" stroke="#ffd23c" strokeWidth="3" fill="none" /><rect x="-18" y="86" width="36" height="10" rx="4" fill="#ffd23c" /><path d="M-9 96v34M0 96v44M9 96v34" stroke="#ffd23c" strokeWidth="4" strokeLinecap="round" /></g></g></g>);

/** Luống hoa xếp hình số năm */
const YearBed = () => <g>
  <path d="M8 640Q14 604 60 606H250Q300 606 306 640Z" fill="#4f9458" />{Array.from({ length: 22 }, (_, i) => <circle key={i} cx={22 + i * 13} cy={622 + ((i * 7) % 11)} r="6" fill={["#ff6b5e", "#ffd34e", "#fff", "#ff8fb0"][i % 4]} />)}
  {String(newYear()).split("").map((n, i) => <g key={i} className="d-float" style={delay(i * 1.3)}><text x={58 + i * 62} y="606" textAnchor="middle" fontSize="92" fontWeight="900" fill="#ffd34e" stroke="#e8452f" strokeWidth="9" strokeLinejoin="round" paintOrder="stroke">{n}</text></g>)}
</g>;
/** Chùm bóng bay buộc bên hồ */
const Bunch = () => <g transform="translate(292 612)"><g className="d-sway">
  {[[-34, -190, "#e8452f", 0], [2, -214, "#ffd34e", 1], [32, -180, "#1fa596", 0], [-14, -160, "#ff8fb0", 2], [18, -146, "#ffb627", 0]].map(([x, y, f, k], i) => <g key={i}><path d={`M0 0Q${(x as number) * 0.2} ${(y as number) * 0.5} ${x} ${(y as number) + 26}`} fill="none" stroke="#b8a68c" strokeWidth="1.500" /><g transform={`translate(${x} ${y})`}>{k === 1 ? <path d="M0-26 7-9 26-8 11 4 16 22 0 12-16 22-11 4-26-8-7-9Z" fill={f as string} stroke={f as string} strokeWidth="6" strokeLinejoin="round" /> : k === 2 ? <path d={HEART} transform="scale(.8)" fill={f as string} /> : <><ellipse rx="22" ry="26" fill={f as string} /><path d="M-4 25h8l-4-5Z" fill={f as string} /></>}<ellipse cx="-8" cy="-10" rx="4" ry="7" fill="#fff" opacity=".45" transform="rotate(20)" /></g></g>)}
</g></g>;

const L: Record<Theme, ReactNode> = {
  noel: <>
    <path d="M0 596q90-34 190-10 90 20 130 54H0Z" fill="#fff" />
    <g data-cham="cay"><g className="sp-cay"><Pine x={132} y={606} s={1.35} c="#1f6b52" />
    {[[132, 250, "#ffdf69"], [100, 330, "#ff6056"], [168, 372, "#61f9d7"], [92, 440, "#ffa855"], [150, 470, "#ff6056"], [206, 486, "#ffdf69"], [66, 540, "#61f9d7"], [130, 552, "#ffdf69"], [196, 556, "#ff6056"]].map(([x, y, c], i) => <circle key={i} className="d-blink" style={delay(i * 0.7)} cx={x} cy={y} r="10" fill={c as string} />)}
    <path className="d-blink" d="m132 128 9 20 22 2-17 15 5 22-19-12-19 12 5-22-17-15 22-2Z" fill="#ffdf69" /></g></g>
    <Gift x={196} y={620} c="#ff6056" b="#fff" w={84} h={62} /><Gift x={14} y={626} c="#ffa855" b="#ff6056" w={64} h={46} />
  </>,
  nammoi: <>
    <g transform="translate(168 636) scale(1.06)"><Couple /></g>
    <Star x={36} y={300} c="var(--o1)" s={0.8} /><Star x={250} y={250} c="var(--o2)" s={0.6} /><Star x={120} y={180} c="var(--o3)" s={0.7} />
  </>,
  tet: <>
    <Lantern x={56} y={120} k={1} s={0.95} /><Lantern x={150} y={40} k={3} s={0.7} />
    <g className="d-sway"><path d="M150 560C146 490 176 450 150 390S96 330 104 268M152 470c40-24 60-60 100-74M150 400c30-36 44-60 40-112M118 320c-30-8-48-30-66-32" fill="none" stroke="#5a2a1c" strokeWidth="11" strokeLinecap="round" />
      {[[104, 262, 1], [132, 300, .8], [84, 306, .75], [52, 288, .85], [190, 284, 1], [214, 322, .75], [172, 344, .9], [252, 394, 1], [224, 426, .8], [196, 400, .7], [128, 372, .85], [162, 446, .8], [110, 424, .7], [272, 430, .6]].map(([x, y, s], i) => <Flower key={i} x={x} y={y} s={s} n={5} c="#ffd23c" m="#e8622c" />)}</g>
    <Pot x={150} y={636} c="#ef6a3a" />
  </>,
  valentine: <>
    <Balloon x={92} y={150} c="#e8336d" heart s={1.25} /><Balloon x={206} y={240} c="#ff7d8c" heart /><Balloon x={64} y={372} c="#f5a3b5" heart s={0.85} />
    <Heart x={250} y={110} s={0.5} r={14} c="#ff7d8c" /><Heart x={150} y={400} s={0.4} r={-12} c="#e8336d" />
    <Stem x={90} y={650} h={120} c="#e8336d" k={2} n={8} /><Stem x={170} y={650} h={170} c="#d11d55" k={4} n={8} bend={-14} /><Stem x={246} y={650} h={100} c="#ff7d8c" k={6} n={8} />
  </>,
  hoa: <>
    <Stem x={60} y={650} h={250} c="#ea5f92" k={1} /><Stem x={134} y={650} h={400} c="#f7b32b" k={3} bend={-20} /><Stem x={214} y={650} h={300} c="#fff" k={5} /><Stem x={276} y={650} h={160} c="#f48a6a" k={2} bend={-12} />
    <g transform="translate(236 210)"><g className="d-float"><path d="M0 0c-10-34-46-34-42-8 2 14 20 16 42 8 10-34 46-34 42-8-2 14-20 16-42 8ZM0 2c-22 0-34 14-24 24 10 8 20-4 24-24 4 20 14 32 24 24 10-10-2-24-24-24Z" fill="#b92c63" /><path d="M0-8v30" stroke="#1c3a24" strokeWidth="5" strokeLinecap="round" /></g></g>
  </>,
  sinhnhat: <>
    <Balloon x={90} y={120} c="#ef4f37" s={1.35} /><Balloon x={200} y={190} c="#2aa39a" s={1.2} /><Balloon x={76} y={320} c="#f58fb0" /><Balloon x={220} y={400} c="#fff" s={0.85} />
    <Gift x={40} y={632} c="#2aa39a" b="#fff" w={120} h={84} /><Gift x={176} y={632} c="#f58fb0" b="#ef4f37" w={92} h={60} />
  </>,
  kyniem: <>
    <Star x={60} y={90} c="#ffd0a8" /><Star x={250} y={60} s={0.7} c="#ffd0a8" /><Star x={280} y={230} c="#ff9d77" s={0.8} /><Heart x={160} y={150} s={1.3} r={-8} c="#ff5f73" /><Heart x={86} y={250} s={0.6} r={12} c="#ff9d77" />
    <Stem x={112} y={560} h={150} c="#ff5f73" k={1} n={8} leaf="#7f9a63" /><Stem x={160} y={560} h={220} c="#ff9d77" k={3} n={8} leaf="#7f9a63" bend={-12} /><Stem x={208} y={560} h={130} c="#ff5f73" k={5} n={8} leaf="#7f9a63" />
    <path d="M100 540h120c-4 26 6 40 6 62 0 22-14 36-66 36s-66-14-66-36c0-22 10-36 6-62Z" fill="#ffd0a8" />
  </>,
  thuong: <>
    <g fill="#fff"><path className="d-drift" d="M40 130c0-22 30-28 38-10 10-26 54-20 54 8 24-4 30 28 6 30H52c-22 0-30-24-12-28Z" /><path className="d-drift" style={delay(6)} d="M190 270c0-16 22-20 28-8 8-18 38-14 38 6 18-2 22 20 4 22h-60c-18 0-22-16-10-20Z" /></g>
    <g className="d-sway"><path d="M140 560C134 470 150 420 140 330M142 500c40-10 60-40 80-50M140 450c-36-8-56-36-76-44" fill="none" stroke="#3f7d5c" strokeWidth="7" strokeLinecap="round" />
      <path d="M140 336c-44-26-40-84 0-112 40 28 44 86 0 112ZM216 456c-6-46 34-76 78-70 2 44-34 76-78 70ZM68 410c-46 4-72-34-60-76 42 0 70 34 60 76ZM144 400c10-38 48-48 78-30-10 34-46 48-78 30ZM138 512c-40 14-72-12-72-46 38-6 70 14 72 46Z" fill="#5aa57a" /></g>
    <Pot x={140} y={636} c="#ff8a6b" />
  </>,
};

/** Người tuyết và hai cây thông, tách riêng khỏi nền tuyết để dùng lại ở trang chủ */
const SnowPals = <>
    <g data-cham="cay"><g className="sp-cay"><Pine x={262} y={590} s={0.75} c="#2d7f63" /></g></g><g data-cham="cay"><g className="sp-cay"><Pine x={44} y={616} s={0.5} c="#1f6b52" /></g></g>
    <g data-cham="nguoi">
    <circle cx="156" cy="548" r="66" fill="#fff" stroke="#d5e6ee" strokeWidth="4" /><circle cx="156" cy="444" r="48" fill="#fff" stroke="#d5e6ee" strokeWidth="4" />
    <path d="M112 520 56 470m16 14-22 4" stroke="#7a5238" strokeWidth="7" strokeLinecap="round" fill="none" /><g className="sp-tay"><path d="M200 520l54-46m-14 12 20 8" stroke="#7a5238" strokeWidth="7" strokeLinecap="round" fill="none" /></g>
    <g className="sp-mu"><path d="M112 398h88v12q0 6-6 6h-76q-6 0-6-6ZM126 340h60v60h-60Z" fill="var(--mu,#152720)" /><path d="M126 382h60v16h-60Z" fill="#ff6056" /></g>
    <circle cx="140" cy="438" r="5" fill="#152720" /><circle cx="172" cy="438" r="5" fill="#152720" /><path d="m156 448-34 10 34 4Z" fill="#ffa855" /><path d="M144 470q14 10 28-2" stroke="#152720" strokeWidth="4" strokeLinecap="round" fill="none" />
    <path d="M110 478q46 26 92 0l4 18q-14 8-30 10l6 44h-26l-4-42q-24 0-46-12Z" fill="#ff6056" /><circle cx="156" cy="546" r="6" fill="#152720" /><circle cx="156" cy="574" r="6" fill="#152720" /></g>
</>;

const R: Record<Theme, ReactNode> = {
  noel: <>
    <path d="M0 640q40-46 140-58t180 18v40H0Z" fill="#fff" />
    {SnowPals}
  </>,
  nammoi: <><Bunch /><YearBed /></>,
  tet: <>
    <Lantern x={250} y={90} k={2} s={0.95} /><Lantern x={158} y={30} k={4} s={0.7} />
    {[["An", "khang", 42], ["Thịnh", "vượng", 172]].map(([a, b, x]) => <g key={a} transform={`translate(${x} 250)`}><rect width="92" height="170" rx="10" fill="#ef3b30" stroke="#ffd23c" strokeWidth="4" /><rect x="-8" y="-8" width="108" height="16" rx="8" fill="#ffd23c" /><rect x="-8" y="162" width="108" height="16" rx="8" fill="#ffd23c" /><text x="46" y="78" textAnchor="middle" fontSize="27" fontWeight="800" fill="#ffd23c">{a}</text><text x="46" y="112" textAnchor="middle" fontSize="27" fontWeight="800" fill="#ffd23c">{b}</text></g>)}
    {[[30, 636], [156, 636], [92, 536]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><rect y="-98" width="122" height="98" rx="12" fill="#3f8a4a" /><path d="M0-49h122M61-98V0" stroke="#ffe9a8" strokeWidth="6" /><path d="M10-90 50-58M112-90 72-58M10-8l40-32M112-8 72-40" stroke="#2f6e3a" strokeWidth="4" strokeLinecap="round" /></g>)}
  </>,
  valentine: <>
    <Balloon x={222} y={130} c="#ff7d8c" heart s={1.2} /><Balloon x={106} y={230} c="#d11d55" heart /><Heart x={56} y={110} s={0.5} r={-14} c="#e8336d" /><Heart x={262} y={330} s={0.55} r={12} c="#f5a3b5" /><Heart x={160} y={420} s={0.7} r={-6} c="#e8336d" />
    <path d="M40 520 160 440l120 80v106q0 10-10 10H50q-10 0-10-10Z" fill="#f5a3b5" /><path d="M66 480h188v90H66Z" fill="#fff" /><path d={HEART} transform="translate(160 526)" fill="#e8336d" /><path d="m40 524 120 74 120-74v102q0 10-10 10H50q-10 0-10-10Z" fill="#ffc2ce" /><path d="m46 632 92-80m136 80-92-80" stroke="#f08ba2" strokeWidth="4" strokeLinecap="round" />
  </>,
  hoa: <>
    <Stem x={46} y={650} h={170} c="#f7b32b" k={2} /><Stem x={112} y={650} h={310} c="#fff" k={4} bend={-16} /><Stem x={190} y={650} h={420} c="#ea5f92" k={1} /><Stem x={264} y={650} h={240} c="#f48a6a" k={6} bend={-14} />
    <g transform="translate(76 250) scale(.8)"><g className="d-float" style={delay(3)}><path d="M0 0c-10-34-46-34-42-8 2 14 20 16 42 8 10-34 46-34 42-8-2 14-20 16-42 8ZM0 2c-22 0-34 14-24 24 10 8 20-4 24-24 4 20 14 32 24 24 10-10-2-24-24-24Z" fill="#f7b32b" /><path d="M0-8v30" stroke="#1c3a24" strokeWidth="5" strokeLinecap="round" /></g></g>
  </>,
  sinhnhat: <>
    <Balloon x={226} y={120} c="#f58fb0" s={1.3} /><Balloon x={112} y={210} c="#ef4f37" s={1.1} />
    {[104, 160, 216].map((x, i) => <g key={x}><rect x={x - 6} y="402" width="12" height="46" rx="4" fill={["#2aa39a", "#ef4f37", "#2aa39a"][i]} /><path className="d-flame" style={delay(i)} d={`M${x} 372c12 14 10 26 0 28-10-2-12-14 0-28Z`} fill="#ff8a1f" /></g>)}
    <rect x="76" y="446" width="168" height="80" rx="16" fill="#fff" /><path d="M76 470v-8q0-16 16-16h136q16 0 16 16v8c0 22-24 22-24 2 0 26-32 26-32 2 0 20-28 20-28 0 0 26-32 26-32 0 0 22-28 20-28-2 0 20-24 18-24-2Z" fill="#f58fb0" />
    <rect x="40" y="520" width="240" height="100" rx="18" fill="#fff" /><path d="M40 548v-10q0-18 18-18h204q18 0 18 18v10c0 24-30 24-30 2 0 30-38 28-38 2 0 24-34 24-34 0 0 30-38 28-38 0 0 24-34 22-34-2 0 28-36 26-36 0 0 20-30 18-30-2Z" fill="#ef4f37" /><rect x="18" y="616" width="284" height="18" rx="9" fill="#2aa39a" />
  </>,
  kyniem: <>
    <circle cx="214" cy="130" r="58" fill="#ffd0a8" /><circle cx="238" cy="114" r="52" fill="var(--bg)" /><Star x={80} y={90} c="#ffd0a8" /><Star x={120} y={220} s={0.7} c="#ff9d77" /><Star x={270} y={280} c="#ffd0a8" s={0.8} /><Heart x={160} y={330} s={0.7} c="#ff5f73" />
    {[[70, 12], [250, -12]].map(([x, r]) => <g key={x} transform={`translate(${x} 632) rotate(${r})`}><path d="M-40-236h80c4 66-6 112-40 116-34-4-44-50-40-116Z" fill="#fff3" stroke="#ffeee2" strokeWidth="4" /><path d="M-41-200h82c-2 44-12 72-41 76-29-4-39-32-41-76Z" fill="#ffb877" /><path d="M0-120V-6M-34-4h68" stroke="#ffeee2" strokeWidth="7" strokeLinecap="round" />{[[-14, -170], [10, -186], [2, -150]].map(([a, b], i) => <circle key={i} className="d-blink" style={delay(i * 1.4)} cx={a} cy={b} r="4" fill="#fff" />)}</g>)}
  </>,
  thuong: <>
    <g fill="#fff"><path className="d-drift" style={delay(3)} d="M170 110c0-22 30-28 38-10 10-26 54-20 54 8 24-4 30 28 6 30h-86c-22 0-30-24-12-28Z" /><path className="d-drift" style={delay(9)} d="M50 230c0-16 22-20 28-8 8-18 38-14 38 6 18-2 22 20 4 22H60c-18 0-22-16-10-20Z" /></g>
    <Heart x={62} y={316} s={0.55} r={-10} c="#ff6b5e" />
    <ellipse cx="166" cy="616" rx="140" ry="24" fill="#4fb7e8" /><path className="d-tail" d="M232 590c50 0 60-46 34-68" fill="none" stroke="#ffb84d" strokeWidth="20" strokeLinecap="round" />
    <path d="M96 600c-6-70 12-126 66-126s78 56 72 126q-1 8-10 8H106q-9 0-10-8Z" fill="#ffb84d" /><path d="M136 606c-8-50 0-86 28-86s38 36 30 86Z" fill="#fff" />
    <path d="M104 408 98 344q0-8 8-4l34 24q24-8 48 0l34-24q8-4 8 4l-6 64c14 50-12 84-60 84s-74-34-60-84Z" fill="#ffb84d" /><path d="m110 358 20 14-18 16ZM218 358l-20 14 18 16Z" fill="#ff8f7a" />
    <g className="d-eyes"><circle cx="138" cy="420" r="7" fill="#1c1c1e" /><circle cx="190" cy="420" r="7" fill="#1c1c1e" /></g><path d="M156 436h16l-8 9Z" fill="#ff6b5e" /><path d="M150 454q8 8 14-4 6 12 14 4M108 436l-34-6M108 448l-32 8M220 436l34-6M220 448l32 8" fill="none" stroke="#1c1c1e" strokeWidth="4" strokeLinecap="round" />
  </>,
};

export function SideDecor({ theme }: { theme: Theme }) {
  return (
    <div className="sides" key={theme} aria-hidden="true">
      <svg viewBox="0 0 320 640" preserveAspectRatio="xMinYMax meet">{L[theme]}</svg>
      <svg viewBox="0 0 320 640" preserveAspectRatio="xMaxYMax meet">{R[theme]}</svg>
    </div>
  );
}

/* Khung cắt gọn từ cảnh bên phải, đặt cạnh số ngày trên điện thoại */
const CROP: Record<Theme, string> = {
  noel: "0 326 350 320", nammoi: "0 0 236 210", tet: "14 232 292 414", valentine: "20 384 280 262", hoa: "0 190 320 456",
  sinhnhat: "8 358 304 288", kyniem: "14 384 292 262", thuong: "10 336 310 308",
};
const GROUND: Partial<Record<Theme, string>> = { noel: "#fff", hoa: "#a9cf9c" };
export function HeroArt({ theme }: { theme: Theme }) {
  const ground = GROUND[theme];
  return (
    <svg className="hero-art" viewBox={CROP[theme]} preserveAspectRatio="xMaxYMax meet" aria-hidden="true">
      {theme === "noel" && <ellipse cx="174" cy="618" rx="174" ry="26" fill={ground} />}
      {theme === "noel" ? SnowPals : theme === "nammoi" ? <g transform="translate(118 206)"><Couple /></g> : R[theme]}
      {theme === "hoa" && <ellipse cx="160" cy="632" rx="158" ry="14" fill={ground} />}
    </svg>
  );
}
