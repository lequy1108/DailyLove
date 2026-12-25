import type { CSSProperties, ReactNode } from "react";
import { c, late, n1, s } from "./Hanoi";

/* Người trên phố Tết. Ai cũng vẽ nhìn sang phải, chân chạm y = 0, cao chừng 50; đi sang trái thì lật lại. */
type Hair = "dai" | "ngan" | "bui" | "khan" | "non" | "bac";
type Look = { ao: string; quan?: string; hair: Hair; dai?: boolean; cam?: "dao" | "bong" | "tui" | "co"; k?: number };
/** Màn hình hẹp chỉ thấy khúc giữa phố, nên những thứ ở xa hai đầu không cần vẽ */
export const near = (x: number) => (x < 520 || x > 1080 ? "xa-xa" : undefined);
const SKIN = "#ffd9bd", DARK = "#2f2422";
const star = (x: number, y: number, r: number) => { let d = ""; for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.4 : r; d += `${i ? "L" : "M"}${n1(x + Math.cos(a) * q)} ${n1(y + Math.sin(a) * q)}`; } return `${d}Z`; };

function Head({ hair }: { hair: Hair }) {
  const h = hair === "bac" ? "#cfc9c4" : DARK;
  return <>
    {hair === "dai" && <path d="M-9-2C-13-16 8-18 9-5L2-4Q-3-2-3 12-11 13-9-2Z" style={c(h, 0.4)} />}
    <circle r="9" style={c(SKIN, 0.3)} />
    <circle cx="2" cy="0" r="1.200" fill={DARK} /><circle cx="7" cy="0" r="1.200" fill={DARK} /><path d="M3.200 3.600q1.700 1.800 3.400 0" fill="none" stroke="#b2503f" strokeWidth="1.100" strokeLinecap="round" /><circle cx="0" cy="3.200" r="1.500" fill="#ff9d86" opacity=".7" />
    {hair !== "non" && <path d="M-9 3C-13-12 8-16 9.500-3 4-3 1-6-1-7-2-3-5-1-5 3Z" style={c(h, 0.4)} />}
    {(hair === "bui" || hair === "bac") && <circle cx="-8" cy="-7" r="4" style={c(h, 0.4)} />}
    {hair === "khan" && <><path d="M-9.500-2Q0-9 10-4L9-9Q0-15-9-8Z" style={c("#2d5f8f", 0.4)} /><path d="M-9-5Q0-11 9.500-6" fill="none" strokeWidth="1.200" style={s("#ffd34e", 0.3)} /></>}
    {hair === "non" && <><path d="M-8 4Q-10-4-5-6" fill="none" strokeWidth="4" strokeLinecap="round" style={s(DARK, 0.4)} /><path d="M-14-3 0-17 15-4Q0-8-14-3Z" style={c("#f0dcaa", 0.4)} /></>}
  </>;
}
const Held = ({ cam }: { cam: NonNullable<Look["cam"]> }) => cam === "dao" ? <g transform="translate(9 -20)"><path d="M0 4Q3-10 0-22M2-6 9-16M1-10-6-19" fill="none" strokeWidth="1.600" strokeLinecap="round" style={s("#6b4030", 0.5)} />{[[0, -23, "#f2668e"], [9, -17, "#ff9dba"], [-6, -20, "#ff9dba"], [3, -13, "#f2668e"], [6, -10, "#ff9dba"], [-2, -14, "#ff9dba"]].map(([x, y, f]) => <circle key={`${x}`} cx={x} cy={y} r="3" style={c(f as string, 0.35)} />)}</g>
  : cam === "bong" ? <g><path d="M9-20Q12-40 9-54" fill="none" stroke="#fff" strokeWidth=".8" /><g className="lac"><path d="M9-54C-1-60 0-76 9-76S19-60 9-54Z" style={c("#ffc02e", 0.3)} /><path d="M5-70q1-3 4-3" fill="none" stroke="#fff" strokeWidth="1.400" strokeLinecap="round" /></g></g>
  : cam === "tui" ? <g><path d="M4-15q4-6 8 0" fill="none" strokeWidth="1.300" style={s("#8a2a20", 0.4)} /><path d="M2-15h12l1 11H1Z" style={c("#e23a2c", 0.4)} /><path d={star(8, -9.500, 3)} fill="#ffd34e" /></g>
  : <g><path d="M9-18V-44" strokeWidth="1.300" style={s("#c9b48a", 0.4)} /><g className="co-nha"><path d="M9-44h15v10H9Z" fill="#da251d" /><path d={star(16.500, -39, 3.600)} fill="#ffde2a" /></g></g>;

/** Người đang đi */
export function Person({ ao, quan = "#3f4a5c", hair, dai, cam, k = 1, d = 0 }: Look & { d?: number }) {
  return <g transform={k === 1 ? undefined : `scale(${k})`}><g className="nhun-di" style={late(d)}>
    <path className="buoc" style={{ ...s(dai ? "#f7efe6" : quan, 0.5), ...late(d) }} d="M0-17V-1.500H3" fill="none" strokeWidth="4.600" strokeLinecap="round" strokeLinejoin="round" /><path className="buoc sau" style={{ ...s(dai ? "#fffaf3" : quan, 0.4), ...late(d) }} d="M0-17V-1.500H3" fill="none" strokeWidth="4.600" strokeLinecap="round" strokeLinejoin="round" />
    {dai ? <><path className="ta-ao" d="M-6.500-20-10-4Q-3-6 0-15 3-6 8-4L6.500-20Z" style={c(ao, 0.5)} /><path d="M-5-33Q-8-24-6.800-16H6.800Q8-24 5-33Z" style={c(ao, 0.42)} /><path d="M-3-34.500h6v3h-6Z" style={c("#ffd98a", 0.4)} /></> : <path d="M-6-33Q-9-22-7-14H7Q9-22 6-33Z" style={c(ao, 0.42)} />}
    <path className={cam ? undefined : "tay"} d={cam ? "M0-29 3-21 9-20" : "M0-29 3-18"} fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={s(ao, 0.6)} />{cam && <circle cx="9.500" cy="-20" r="2.200" style={c(SKIN, 0.3)} />}
    <g transform="translate(1 -42)"><Head hair={hair} /></g>{cam && <Held cam={cam} />}
  </g></g>;
}
/** Người ngồi ghế nhựa. `lam`: đang uống trà hay cầm đũa */
const Seated = ({ ao, hair, lam, quan = "#3f4a5c", d = 0, ghe = "#d8443a" }: { ao: string; hair: Hair; lam: "tra" | "dua" | "quat"; quan?: string; d?: number; ghe?: string }) => <g>
  <path d="M-7-11H6L8 0H-9Z" style={c(ghe, 0.5)} /><path d="M-1-12H9V-1.500h3" fill="none" strokeWidth="4.800" strokeLinecap="round" strokeLinejoin="round" style={s(quan, 0.45)} />
  <path d="M-6-27Q-9-18-7-10H6Q8-18 5-27Z" style={c(ao, 0.42)} /><g className="gat" style={late(d)}><g transform="translate(1 -36)"><Head hair={hair} /></g></g>
  <g className={lam === "quat" ? "quat-than" : "gap"} style={late(d)}><path d="M0-23 5-16 11-18" fill="none" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={s(ao, 0.6)} /><circle cx="12" cy="-18" r="2.200" style={c(SKIN, 0.3)} />
    {lam === "tra" ? <path d="M11-24h5l-.6 6h-3.800Z" style={c("#c9903a", 0.3)} /> : lam === "dua" ? <path d="M12-18 20-15M12-19.500 20-17" strokeWidth="1.100" style={s("#a5633a", 0.4)} /> : <path d="M12-18 17-24M13-25Q15-34 24-30 26-22 17-20Z" strokeWidth="1.500" style={{ ...c("#e6cf96", 0.4), ...s("#b08a4a", 0.4) }} />}</g></g>;
const Flip = ({ x, children }: { x: number; children: ReactNode }) => <g transform={`translate(${x} 0) scale(-1 1)`}>{children}</g>;
const Table = ({ x, w = 26, tone = "#4f7fae" }: { x: number; w?: number; tone?: string }) => <path d={`M${x - w / 2}-14h${w}v3h-3l2 11h-3l-2-11h${-(w - 8)}l-2 11h-3l2-11h-3Z`} style={c(tone, 0.45)} />;
const Bowl = ({ x, f = "#ffe2a6" }: { x: number; f?: string }) => <><ellipse cx={x} cy="-19" rx="5.500" ry="1.800" style={c(f, 0.2)} /><path d={`M${x - 6}-19h12q-1 5-4 5h-4q-3 0-4-5Z`} style={c("#fff", 0.35)} /><path d={`M${x - 5}-17.500h10`} strokeWidth="1" style={s("#4f7fae", 0.4)} /></>;
const Steam = ({ x, y, n = 3 }: { x: number; y: number; n?: number }) => <g className="smoke khoi" transform={`translate(${x} ${y}) scale(.6)`}>{Array.from({ length: n }, (_, i) => <circle key={i} cx={i * 7 - 7} r="7" style={late((i * 5) / n)} />)}</g>;
const Board = ({ x, w, y = -50, children }: { x: number; w: number; y?: number; children: string }) => <g><path d={`M${x} 0V${y}`} strokeWidth="2.500" style={s("#8a5a40", 0.5)} /><path d={`M${x - w / 2} ${y - 7}h${w}v14h${-w}Z`} style={c("#f6e7c4", 0.35)} /><text x={x} y={y + 3.700} textAnchor="middle" fontSize="10" fontWeight="900" style={c("#a8281e", 0.1)}>{children}</text></g>;

/** Quán trà đá: ô che, bà cụ bán nước, hai người khách */
const TraDa = ({ bien = true }: { bien?: boolean }) => <g>
  <path d="M0 0V-62" strokeWidth="2.500" style={s("#9a8b78", 0.5)} /><g transform="translate(0 16)"><path d="M-46-62Q-34-88 0-90 34-88 46-62 38-66 30.500-62 23-66 15-62 7.500-66 0-62-7.500-66-15-62-23-66-30.500-62-38-66-46-62Z" style={c("#d8443a", 0.5)} /><path d="M-15-62Q-14-82 0-90 14-82 15-62 7.500-66 0-62-7.500-66-15-62Z" style={c("#ffe2a6", 0.5)} /></g>
  <g transform="translate(-30 0)"><Seated ao="#7d5a8c" hair="non" lam="quat" quan="#2f2a36" ghe="#4f7fae" /></g><Table x={-4} w={30} tone="#a5703f" />
  <path d="M-16-14v-9q0-2 2-2h7q2 0 2 2v9Z" style={c("#c9903a", 0.25)} /><path d="M-15-25h9v-3h-9Z" style={c("#d8443a", 0.4)} /><path d="M-2-14l-.6-6h5l-.6 6ZM5-14l-.6-6h5l-.6 6Z" style={c("#dfae5c", 0.25)} />
  <Flip x={27}><Seated ao="#3f8a7c" hair="ngan" lam="tra" d={1.4} /></Flip><Flip x={49}><Seated ao="#f0b429" hair="dai" lam="tra" d={3.1} ghe="#4f7fae" /></Flip>{bien && <Board x={-60} w={42} y={-34}>TRÀ ĐÁ</Board>}</g>;
/** Quán bún chả: chị bán hàng quạt than, hai người ăn */
const BunCha = (_: { bien?: boolean }) => <g>
  <g transform="translate(-52 0)"><Seated ao="#d6457a" hair="bui" lam="quat" ghe="#4f7fae" d={0.4} /></g><path d="M-36 0l2-9h24l2 9Z" style={c("#8a5a40", 0.4)} /><path d="M-38-14h32v5h-32Z" style={c("#5c5f66", 0.4)} /><path className="than" d="M-35-13.500h26" stroke="#ff7a2b" strokeWidth="2" /><path d="M-34-16.500h5M-27-16.500h5M-20-16.500h5M-13-16.500h4" strokeWidth="3.600" strokeLinecap="round" style={s("#a4532c", 0.3)} /><Steam x={-22} y={-22} n={4} />
  <g transform="translate(12 0)"><Seated ao="#5b7fa6" hair="ngan" lam="dua" d={0.8} /></g><Table x={34} /><Bowl x={28} f="#e9b45c" /><Bowl x={40} f="#fff" /><path d="M31-20q3-4 6 0Z" style={c("#5f9a4a", 0.3)} /><Flip x={57}><Seated ao="#f7f0e4" hair="dai" lam="dua" d={2.2} /></Flip></g>;
/** Quán phở: nồi nước dùng bốc khói, hai người ăn */
const Pho = (_: { bien?: boolean }) => <g>
  <g transform="translate(-46 -2)"><Person ao="#fffaf0" hair="ngan" quan="#3f4a5c" /></g><path d="M-38 0V-22H-4V0Z" style={c("#b8c4c8", 0.45)} /><path d="M-38-22H-4v4h-34Z" style={c("#8fa0a6", 0.45)} /><path d="M-35-22v-13h15v13Z" style={c("#a9b3b8", 0.4)} /><ellipse cx="-27.500" cy="-35" rx="7.500" ry="2" style={c("#e9c98a", 0.3)} /><path d="M-15-22h9v-3h-9ZM-14-25h7v-3h-7Z" style={c("#fff", 0.35)} /><Steam x={-28} y={-38} n={4} />
  <g transform="translate(14 0)"><Seated ao="#c8553d" hair="dai" lam="dua" d={1.1} ghe="#4f7fae" /></g><Table x={36} tone="#d8443a" /><Bowl x={30} /><Bowl x={42} /><Steam x={36} y={-22} n={2} /><Flip x={59}><Seated ao="#6b8f4e" hair="ngan" lam="dua" d={3.4} ghe="#4f7fae" /></Flip></g>;

/** Các quán vỉa hè. Hai bên màn hình là chỗ luôn nhìn thấy, ở giữa thì hiện rõ lúc giao thừa */
export const Stalls = () => <>{([[316, TraDa], [806, BunCha], [1022, TraDa], [1302, Pho], [1452, BunCha]] as const).map(([x, Shop]) => <g key={x} className={near(x)} transform={`translate(${x} 504)`} data-cham="nguoi"><Shop bien={x < 1000} /></g>)}</>;

const go = (a: number, b: number, t: number, d: number) => ({ "--a0": `${a}px`, "--b0": `${b}px`, animationDuration: `${t}s`, animationDelay: `${-d}s` }) as CSSProperties;
/** Khách bước ra từ nhà này, đi một đoạn rồi vào quán khác. a, b là hai cánh cửa */
const GUEST: [number, number, number, number, Look][] = [
  [98, 290, 17, 3, { ao: "#c8553d", hair: "dai", cam: "tui" }], [394, 200, 19, 11, { ao: "#5b7fa6", hair: "ngan" }], [600, 486, 13, 6, { ao: "#6b8f4e", hair: "bui", cam: "tui" }], [690, 884, 18, 2, { ao: "#8a6bb0", hair: "dai" }],
  [1082, 990, 12, 8, { ao: "#3f8a7c", hair: "ngan", cam: "dao" }], [1186, 1396, 19, 5, { ao: "#e0709a", hair: "bui", cam: "tui" }], [1482, 1284, 18, 13, { ao: "#4a6fa0", hair: "ngan" }], [1590, 1398, 17, 1, { ao: "#f0b429", hair: "dai", cam: "dao" }]];
export const Guests = () => <>{GUEST.map(([a, b, t, d, look]) => <g key={a} className={`ra-vao ${near((a + b) / 2) ?? ""}`} style={go(a, b, t, d)}><g transform={`translate(0 488)${b < a ? " scale(-1 1)" : ""}`} data-cham="nguoi"><Person {...look} k={0.88} d={a % 7} /></g></g>)}</>;

/** Từng nhóm dạo phố đi dưới lòng đường: y, đi về bên trái hay phải, giây đi hết phố, lệch pha */
const GROUP: { y: number; left?: boolean; t: number; d: number; who: [number, Look][] }[] = [
  { y: 526, t: 92, d: 74, who: [[0, { ao: "#ff8fb0", dai: true, hair: "dai", cam: "dao" }], [24, { ao: "#ffd45c", dai: true, hair: "non" }]] },
  { y: 530, left: true, t: 104, d: 24, who: [[0, { ao: "#2d6f9f", dai: true, hair: "khan" }], [23, { ao: "#d92b3a", dai: true, hair: "dai" }]] },
  { y: 534, t: 112, d: 14, who: [[0, { ao: "#4a6fa0", hair: "ngan", quan: "#5a4a40" }], [19, { ao: "#ffb52e", hair: "ngan", cam: "bong", k: 0.66 }], [40, { ao: "#8f6bc0", dai: true, hair: "bui" }]] },
  { y: 538, left: true, t: 126, d: 92, who: [[0, { ao: "#7a3f6a", dai: true, hair: "bac" }], [22, { ao: "#e23a2c", dai: true, hair: "ngan", cam: "co", k: 0.66 }]] },
  { y: 540, t: 98, d: 32, who: [[0, { ao: "#fff6ee", dai: true, hair: "dai" }], [23, { ao: "#7fc4b0", dai: true, hair: "dai", cam: "tui" }], [46, { ao: "#ff9dba", dai: true, hair: "bui", cam: "co" }]] },
  { y: 528, left: true, t: 116, d: 57, who: [[0, { ao: "#3f8a5a", dai: true, hair: "khan", cam: "dao" }], [25, { ao: "#f7c948", dai: true, hair: "dai" }]] }];
export const Strollers = () => <>{[...GROUP].sort((p, q) => p.y - q.y).map(({ y, left, t, d, who }) => <g key={y} className={`dao-pho${left ? " trai" : ""}${y > 534 ? " xa-xa" : ""}`} style={go(left ? 1680 : -80, left ? -80 : 1680, t, d)}><g transform={`translate(0 ${y})${left ? " scale(-1 1)" : ""} scale(1.12)`} data-cham="nguoi">{who.map(([x, look], i) => <g key={x} transform={`translate(${x} 0)`}><Person {...look} d={i * 0.37 + y % 3} /></g>)}</g></g>)}</>;
