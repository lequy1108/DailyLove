"use client";
import { useEffect, useMemo, useRef, type RefObject, type ReactNode } from "react";
import { c, FlowerBike, late, n1, rnd, s } from "./Hanoi";
import { Guests, near, Stalls, Strollers } from "./PhoTet";
export { near };
import { tetSeason } from "@/lib/tet";

/* Tết trên một con phố Hà Nội bình thường. Khung đất 1600 x 600: nhà đứng ở y = 474, vỉa hè tới y = 506, mặt đường để trống cho thoáng.
   Chiều sâu đến từ ba lớp: nhà cao tầng mờ phía xa, dãy nhà phố, rồi hàng đào trên vỉa hè. Nhà vẽ gọn, ít màu.
   Cảnh thêm dần theo ngày: 23 tháng Chạp ông Táo về trời và dựng nêu, gần Tết treo đèn, ba ngày trước Tết nấu bánh, mùng 1 tới mùng 3 múa lân. */
const stars = (() => { const r = rnd(41); return [0, 1, 2].map(() => Array.from({ length: 26 }, () => { const x = n1(r() * 1600), y = n1(r() * 430), q = n1(0.8 + r() * 1.5); return `M${x - q} ${y}a${q} ${q} 0 1 0 ${q * 2} 0a${q} ${q} 0 1 0 ${-q * 2} 0`; }).join("")); })();
// ---------- Phố ----------
/** Nhà cao tầng phía xa, chỉ là mảng màu */
const far = (seed: number, lo: number, hi: number, gap: number) => { const r = rnd(seed); let d = "", w = ""; for (let x = -40; x < 1640;) { const W = 38 + r() * 40, H = lo + r() * (hi - lo), y = 474 - H; d += `M${n1(x)} 478V${n1(y)}h${n1(W)}V478Z`; for (let b = y + 14; b < y + 110; b += 16) for (let a = x + 8; a < x + W - 8; a += 13) if (r() < 0.35) w += `M${n1(a)} ${n1(b)}h5v7h-5Z`; x += W + r() * gap; } return { d, w }; };
const FAR = far(21, 190, 300, 90), MID = far(64, 130, 200, 60);
type Lot = { x: number; w: number; f: number; c: string; a: string; top: 0 | 1 | 2; sign?: string };
const LOTS: Lot[] = [
  { x: -34, w: 88, f: 3, c: "#f7e3b4", a: "#c8553d", top: 0 }, { x: 58, w: 76, f: 2, c: "#f3efe4", a: "#3f8a7c", top: 2 }, { x: 158, w: 84, f: 4, c: "#f2cfa8", a: "#a8482f", top: 1 }, { x: 246, w: 96, f: 3, c: "#dfe9df", a: "#3f8a7c", top: 0, sign: "BÁNH MỨT" }, { x: 366, w: 78, f: 2, c: "#f7e3b4", a: "#c8553d", top: 2 },
  { x: 448, w: 86, f: 3, c: "#f3efe4", a: "#5b7fa6", top: 1 }, { x: 558, w: 80, f: 4, c: "#f7e3b4", a: "#3f8a7c", top: 0 }, { x: 642, w: 92, f: 2, c: "#f2cfa8", a: "#a8482f", top: 2, sign: "HOA TẾT" }, { x: 758, w: 84, f: 3, c: "#dfe9df", a: "#c8553d", top: 1, sign: "BÚN CHẢ" }, { x: 846, w: 78, f: 3, c: "#f7e3b4", a: "#5b7fa6", top: 0 },
  { x: 948, w: 90, f: 2, c: "#f3efe4", a: "#c8553d", top: 2 }, { x: 1042, w: 80, f: 4, c: "#f2cfa8", a: "#3f8a7c", top: 1 }, { x: 1146, w: 84, f: 3, c: "#f7e3b4", a: "#a8482f", top: 0 }, { x: 1234, w: 98, f: 3, c: "#f3efe4", a: "#a8482f", top: 1, sign: "PHỞ BÒ" }, { x: 1356, w: 80, f: 2, c: "#dfe9df", a: "#5b7fa6", top: 2, sign: "CÀ PHÊ" }, { x: 1440, w: 84, f: 4, c: "#f7e3b4", a: "#c8553d", top: 0, sign: "BÚN CHẢ" }, { x: 1548, w: 90, f: 3, c: "#f2cfa8", a: "#3f8a7c", top: 1 }];
const FLOOR = 46;
const Flag = ({ x, y }: { x: number; y: number }) => <g transform={`translate(${x} ${y})`}><path d="M0 0 16-28" strokeWidth="2" style={s("#d9d2c4", 0.6)} /><g className="co-nha" style={late((x * 7) % 5)}><path d="M15-27q9-4 17 0t15-1v20q-8 4-15 1t-17 0Z" fill="#da251d" /><path d="m31-25 1.800 5.200h5.500l-4.400 3.300 1.600 5.200-4.500-3.200-4.500 3.200 1.600-5.200-4.400-3.300h5.500Z" fill="#ffde2a" /></g></g>;
function House({ x, w, f, c: wall, a, top, sign, dressed }: Lot & { dressed: boolean }) {
  const H = f * FLOOR + 6, ww = w * 0.27, wx = [w * 0.16, w * 0.57];
  return <g data-cham="nha" transform={`translate(${x} 474)`}>
    {top === 1 && <path d={`M${n1(w * 0.46)} ${-H}v-24h${n1(w * 0.46)}v24ZM${n1(w * 0.42)} ${-H - 24}h${n1(w * 0.54)}v-5h${n1(-w * 0.54)}Z`} style={c(wall, 0.92)} />}
    {top === 2 && <path d={`M-6 ${-H}L${n1(w * 0.14)} ${-H - 28}H${n1(w * 0.86)}L${w + 6} ${-H}Z`} style={c("#b9563c", 0.9)} />}
    <path d={`M0 0V${-H}H${w}V0Z`} style={c(wall, 0.92)} /><path d={`M${n1(w * 0.9)} 0V${-H}H${w}V0Z`} fill="#0000000f" />{top !== 2 && <path d={`M-3 ${-H}h${w + 6}v-6h${-w - 6}Z`} style={c("#fffaf0", 0.9)} />}
    {Array.from({ length: f - 1 }, (_, i) => { const y = -(i + 1) * FLOOR - 6; return <g key={i}>{wx.map((v) => <g key={v}><rect className="win" x={n1(v)} y={y - 32} width={n1(ww)} height="24" rx="1.500" /><path d={`M${n1(v)} ${y - 32}h${n1(ww)}v24h${n1(-ww)}ZM${n1(v + ww / 2)} ${y - 32}v24`} fill="none" strokeWidth="2.400" style={s("#fffaf0", 0.75)} /></g>)}<path d={`M-3 ${y}h${w + 6}v4h${-w - 6}Z`} style={c("#fffaf0", 0.9)} />{i === 0 && f > 2 && <path d={`M4 ${y - 11}h${w - 8}M4 ${y - 11}v11M${n1(w * 0.28)} ${y - 11}v11M${n1(w * 0.5)} ${y - 11}v11M${n1(w * 0.72)} ${y - 11}v11M${w - 4} ${y - 11}v11`} fill="none" strokeWidth="1.600" style={s(a, 0.75)} />}</g>; })}
    <path className="win" d={`M9 0V-33H${w - 9}V0Z`} /><path d={`M9 0V-33H${w - 9}V0M${n1(w * 0.37)} 0v-33M${n1(w * 0.63)} 0v-33`} fill="none" strokeWidth="2.600" style={s("#8a5a40", 0.7)} />
    <path d={`M-1-44H${w + 1}l5 13H-6Z`} style={c(a, 0.72)} />{sign && <><path d={`M8-60H${w - 8}v16H8Z`} style={c("#c9302a", 0.45)} /><text x={w / 2} y="-48" textAnchor="middle" fontSize="11.500" fontWeight="900" fill="#ffe6a8">{sign}</text></>}
    {dressed && !sign && [0.2, 0.8].map((v) => <Lamp key={v} x={n1(w * v)} y={-30} k={0.42} still />)}
  </g>;
}
/** Hàng đào trên vỉa hè: x, cỡ */
const POTS = [[560, 0.84], [936, 0.9], [1560, 1.02]];

/** Bông đào năm cánh, gộp vào một đường cho nhẹ */
const bloom = (x: number, y: number, q: number, a: number) => { let d = ""; for (let i = 0; i < 5; i++) { const t = a + (i * 6.283) / 5, u = Math.cos(t), v = Math.sin(t), px = x + u * q * 0.72, py = y + v * q * 0.72, e = q * 0.62; d += `M${n1(px - e)} ${n1(py)}a${n1(e)} ${n1(e)} 0 1 0 ${n1(e * 2)} 0a${n1(e)} ${n1(e)} 0 1 0 ${n1(-e * 2)} 0`; } return d; };
const BRANCH = [[0, 0, -8, -58], [-8, -58, -58, -104], [-8, -58, 34, -112], [-58, -104, -96, -116], [-58, -104, -62, -152], [34, -112, 78, -128], [34, -112, 22, -166], [-62, -152, -88, -178], [-62, -152, -38, -186], [22, -166, 50, -196], [22, -166, -4, -200], [78, -128, 104, -154], [78, -128, 108, -120], [-96, -116, -118, -140], [-30, -78, -78, -80], [14, -86, 62, -88]];
/** Cây đào. `full` 0..1: hoa nở nhiều dần tới mùng 1 */
export function Peach({ full, seed = 5 }: { full: number; seed?: number }) {
  const art = useMemo(() => { const r = rnd(seed), dark: string[] = [], light: string[] = [], heart: string[] = [], bud: string[] = [], leaf: string[] = [];
    BRANCH.slice(3).forEach(([a, b, x, y]) => { const n = 7; for (let i = 0; i <= n; i++) { const u = i / n, px = a + (x - a) * u + (r() - 0.5) * 22, py = b + (y - b) * u + (r() - 0.5) * 22, q = 4.4 + r() * 2.6, on = r() < full; if (!on) { bud.push(`M${n1(px - 2.4)} ${n1(py)}a2.400 2.800 0 1 0 4.800 0a2.400 2.800 0 1 0-4.800 0`); continue; } (r() < 0.45 ? dark : light).push(bloom(px, py, q, r() * 6)); heart.push(`M${n1(px - 1.5)} ${n1(py)}a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0-3 0`); if (r() < 0.35) leaf.push(`M${n1(px)} ${n1(py)}q9-7 15-1-7 7-15 1Z`); } });
    return { dark: dark.join(""), light: light.join(""), heart: heart.join(""), bud: bud.join(""), leaf: leaf.join("") }; }, [full, seed]);
  return <><path d={BRANCH.slice(0, 1).map(([a, b, x, y]) => `M${a} ${b}Q${a - 14} ${(b + y) / 2} ${x} ${y}`).join("")} fill="none" strokeWidth="13" strokeLinecap="round" style={s("#5a3426", 0.6)} /><path d={BRANCH.slice(1, 7).map(([a, b, x, y]) => `M${a} ${b}Q${n1((a + x) / 2 - 6)} ${n1((b + y) / 2 + 9)} ${x} ${y}`).join("")} fill="none" strokeWidth="6.500" strokeLinecap="round" style={s("#5a3426", 0.6)} /><path d={BRANCH.slice(7).map(([a, b, x, y]) => `M${a} ${b}L${x} ${y}`).join("")} fill="none" strokeWidth="3.200" strokeLinecap="round" style={s("#6b4030", 0.6)} />
    <path d={art.leaf} style={c("#6fa65a", 0.5)} /><path d={art.bud} style={c("#d9476f", 0.4)} /><path d={art.dark} style={c("#f2668e", 0.38)} /><path d={art.light} style={c("#ff9dba", 0.38)} /><path d={art.heart} fill="#ffe08a" /></>;
}
const Lamp = ({ x, y, k = 1, still }: { x: number; y: number; k?: number; still?: boolean }) => <g transform={`translate(${x} ${y}) scale(${k})`}><g className={still ? undefined : "d-hang"} style={late(x % 7)}><path d="M0-8V0" stroke="#7a3a1c" strokeWidth="1.500" /><circle className="lamp" cy="12" r="34" fill="url(#q-den)" /><ellipse cy="12" rx="13" ry="12" fill="#e8372c" /><path d="M-6 1Q-10 12-6 23M6 1Q10 12 6 23M0 0V24" fill="none" stroke="#ff8a5c" strokeWidth="1.300" /><path d="M-6-1H6v3H-6ZM-6 22H6v3H-6Z" fill="#ffd34e" /><path d="M0 25v11M-3 25v8M3 25v8" stroke="#ffd34e" strokeWidth="1.500" /></g></g>;

/** Cây nêu */
const Neu = () => <g><g className="neu"><path d="M0 0C2-110-4-200-26-262" fill="none" strokeWidth="5" strokeLinecap="round" style={s("#7fa552", 0.55)} /><path d="M-1-70h5M-3-140h5M-10-205h5" strokeWidth="2.500" style={s("#5b7d38", 0.55)} /><path d="M-26-262Q-52-276-70-256-50-268-28-258-52-250-58-232-44-250-25-256-30-238-22-226-20-242-22-258-6-262 4-246-4-270-26-262Z" style={c("#6fa04c", 0.55)} />
  <g transform="translate(-34 -254)"><g className="d-hang"><path d="M0 0v18" stroke="#8a6b3a" strokeWidth="1.500" /><circle cy="26" r="10" fill="none" stroke="#d92b1f" strokeWidth="3" /><path d="M-6 34v13M0 36v16M6 34v13" stroke="#ffb627" strokeWidth="2.500" strokeLinecap="round" /><path d="M-7 26q7-7 13 0-6 7-13 0Zm13 0 6-4v8Z" fill="#ffd34e" /></g></g><path className="co-bay phuon" d="M-11-206q17-7 28 3t26 1q-8 6-3 13-14 5-27-3t-23-1Z" fill="#e8372c" /></g><path d="M-14 0q14-9 28 0Z" style={c("#b08a5a", 0.6)} /></g>;
/** Dê con, linh vật năm Mùi */
export const Goat = () => <g data-cham="de"><g className="de"><g className="chan-de"><path d="M-14-14V0M-5-13V0" strokeWidth="5" strokeLinecap="round" style={s("#e6d6c0", 0.4)} /></g><g className="chan-de sau"><path d="M11-13V0M19-14V0" strokeWidth="5" strokeLinecap="round" style={s("#f4e8d6", 0.4)} /></g><path d="M-22-19C-24-36-8-38 6-37 24-38 28-28 25-18 20-9-18-8-22-19Z" style={c("#fff8ec", 0.4)} /><path d="M-22-28q-8-6-10 2 4 5 11 3Z" style={c("#fff8ec", 0.4)} />
  <g className="dau-de"><path d="M20-32 24-50h15Q52-46 52-38 48-30 38-30L33-22Z" style={c("#fff8ec", 0.4)} /><path d="M26-50Q14-54 10-46 18-42 27-44Z" style={c("#f0cfae", 0.4)} /><path d="M30-50Q26-62 18-64 30-66 35-51ZM37-51Q36-62 30-68 42-66 42-50Z" style={c("#a98a62", 0.4)} /><circle cx="39" cy="-42" r="2.300" fill="#2a1d18" /><path d="M46-35q3 1 5-1" fill="none" stroke="#a4473c" strokeWidth="1.500" strokeLinecap="round" /><path d="M42-31q2 8-2 12-3-5-2-11Z" style={c("#e6d6c0", 0.4)} /><path d="M23-33 33-24" stroke="#d92b1f" strokeWidth="4" strokeLinecap="round" /><circle cx="29" cy="-23" r="3.400" fill="#ffd34e" /></g></g></g>;
/** Bếp nồi bánh chưng ngoài sân */
export const PotFire = ({ lit = true }: { lit?: boolean }) => <g>
  <path d="M-42 0V-18h16V0ZM26 0V-18h16V0ZM-8 0V-15H8V0Z" style={c("#a8553a", 0.4)} /><path d="M-34-4 30 2M-30 3 36-5M-20-1H22" strokeWidth="6" strokeLinecap="round" style={s("#7a4a2a", 0.4)} />
  {lit && <g><circle className="lua-quang" cy="-12" r="74" fill="url(#q-lua)" />{[[-20, 0.8, "#ff7a2b"], [2, 1.1, "#ff9d2e"], [22, 0.75, "#ff7a2b"], [-8, 0.6, "#ffe08a"], [12, 0.55, "#ffe08a"]].map(([x, k, f], i) => <g key={i} transform={`translate(${x} 0) scale(${k})`}><path className="d-flame" style={late(i * 0.37)} d="M0 0C-13-7-9-19-2-29 0-20 9-20 9-9 9-3 5 0 0 0Z" fill={f as string} /></g>)}</g>}
  <path d="M-46-26V-78H46V-26Q0-12-46-26Z" style={c("#8b9298", 0.4)} /><path d="M20-20V-78H46V-26Q34-22 20-20Z" fill="#0000001f" /><ellipse cy="-78" rx="46" ry="10" style={c("#aab1b6", 0.4)} /><ellipse cy="-79" rx="38" ry="7" style={c("#5f7f5a", 0.4)} /><path d="M-24-82h18v7h-18ZM4-84h18v7H4Z" style={c("#3f8a4a", 0.4)} /><path d="M-46-60h-9v14h9M46-60h9v14h-9" fill="none" strokeWidth="4" style={s("#6d7479", 0.4)} />
  {lit && <g className="smoke">{[0, 1, 2, 3].map((i) => <circle key={i} cx={-14 + i * 9} cy="-88" r="9" style={late(i * 1.25)} />)}</g>}</g>;

/** Lân và ông Địa */
const Lion = () => <g className="lan" data-cham="lan"><g className="lan-than"><g className="lan-chan"><path d="M-58 0v-22M-42 0v-22" stroke="#e8372c" strokeWidth="10" strokeLinecap="round" /><path d="M-64 0h13M-48 0h13" stroke="#ffd34e" strokeWidth="6" strokeLinecap="round" /></g><g className="lan-chan hai"><path d="M4 0v-24M20 0v-24" stroke="#e8372c" strokeWidth="10" strokeLinecap="round" /><path d="M-2 0h13M14 0h13" stroke="#ffd34e" strokeWidth="6" strokeLinecap="round" /></g>
  <path className="lan-luong" d="M-74-18C-80-52-50-62-26-52-8-66 16-62 28-52V-20Q-22-6-74-18Z" fill="#f2b01e" /><path d="M-74-18Q-22-6 28-20V-28Q-22-14-76-27Z" fill="#fff" /><path d="M-60-46q12 10 24 2M-26-50q14 10 30 0" fill="none" stroke="#e8372c" strokeWidth="5" strokeLinecap="round" /><path d="M-74-40q-18-6-20-22 14 2 24 14Z" fill="#fff" /></g>
  <g className="lan-dau"><path d="M8-34C4-76 32-92 58-86 86-84 92-58 84-36 78-18 18-16 8-34Z" fill="#e8372c" /><path d="M12-62Q30-104 64-92 44-78 34-62ZM88-60Q86-88 64-92 72-76 74-60Z" fill="#fff" /><path d="M52-88l6-18 8 17Z" fill="#ffd34e" /><circle cx="44" cy="-58" r="11" fill="#fff" /><circle cx="70" cy="-58" r="11" fill="#fff" /><circle cx="46" cy="-56" r="5.500" fill="#1d1a1a" /><circle cx="70" cy="-56" r="5.500" fill="#1d1a1a" /><path d="M33-71q10-7 20 0M62-71q9-7 18 0" fill="none" stroke="#ffd34e" strokeWidth="4" strokeLinecap="round" /><circle cx="58" cy="-44" r="6" fill="#ffd34e" /><g className="mom-lan"><path d="M20-36Q56-24 88-36 84-12 54-10 26-12 20-36Z" fill="#7a1410" /><path d="M20-36Q56-24 88-36L87-30Q56-18 21-30Z" fill="#fff" /><path d="M30-15q24 12 48 0-6 14-24 14T30-15Z" fill="#fff" /></g><circle cx="22" cy="-30" r="5" fill="#ffd34e" /></g>
  <g transform="translate(136 0)"><g className="ong-dia"><path d="M-14 0v-14M8 0v-14" stroke="#2f6e3a" strokeWidth="9" strokeLinecap="round" /><path d="M-24-12C-28-42-14-50 0-50s26 10 22 38Q0-4-24-12Z" fill="#3f8a4a" /><path d="M-12-14Q0-6 12-14 14-34 0-36-14-34-12-14Z" fill="#ffe0c2" /><circle cy="-64" r="19" fill="#ffb7a0" /><circle cx="-7" cy="-66" r="2.200" fill="#2a1d18" /><circle cx="7" cy="-66" r="2.200" fill="#2a1d18" /><path d="M-9-59q9 11 18 0Z" fill="#fff" stroke="#c0392b" strokeWidth="2" /><circle cx="-12" cy="-60" r="4" fill="#ff7a6b" /><circle cx="12" cy="-60" r="4" fill="#ff7a6b" /><circle cy="-85" r="6" fill="#2b2320" /><g className="quat"><path d="M22-36 38-54" stroke="#8a6b3a" strokeWidth="3" /><path d="M34-50Q30-72 50-74 64-62 50-46Z" fill="#ffd34e" /></g></g></g></g>;

/** Ông Táo cưỡi cá chép về trời ngày 23 tháng Chạp */
const Carp = ({ who, x, y, k, d }: { who: 0 | 1; x: number; y: number; k: number; d: number }) => <g transform={`translate(${x} ${y}) scale(${k})`}><g className="ca-bay" style={late(d)}><path className="duoi-ca" d="M-46 6Q-76-18-84-8-74 6-84 24-70 28-46 12Z" fill="#ff7a2b" /><path d="M-50 8C-30-20 20-26 52 0 26 30-28 32-50 8Z" fill="#ff5a36" /><path d="M-30 14C-10 26 24 24 52 0 40 10 0 16-30 14Z" fill="#ffd9a0" /><path d="M-26 0q6-8 12 0M-12 0q6-8 12 0M2 0q6-8 12 0M-19 7q6-8 12 0M-5 7q6-8 12 0" fill="none" stroke="#ffb627" strokeWidth="2.200" /><path d="M-18-13Q-6-30 16-19Z" fill="#ff7a2b" /><path className="vay-ca" d="M6 14q-6 18-20 17 2-14 10-20Z" fill="#ff7a2b" /><circle cx="36" cy="-4" r="4.500" fill="#fff" /><circle cx="37.500" cy="-4" r="2.300" fill="#1d1a1a" /><path d="M48 6q12 2 14 12M46 8q6 8 4 15" fill="none" stroke="#ffb627" strokeWidth="2" strokeLinecap="round" />
  <g transform="translate(2 -14)"><path d="M-15 0Q-17-26 0-28 17-26 15 0Z" fill={who ? "#d6457a" : "#d92b1f"} /><path d="M-9-5Q0 0 9-5" fill="none" stroke="#ffd34e" strokeWidth="3" /><path d="M10-18 24-12" stroke={who ? "#d6457a" : "#d92b1f"} strokeWidth="7" strokeLinecap="round" /><circle cx="26" cy="-11" r="3.500" fill="#ffd9bd" /><circle cy="-40" r="13" fill="#ffd9bd" /><circle cx="-3" cy="-40" r="1.700" fill="#2a1d18" /><circle cx="7" cy="-40" r="1.700" fill="#2a1d18" /><circle cx="-7" cy="-35" r="2.500" fill="#ff9d86" /><circle cx="10" cy="-35" r="2.500" fill="#ff9d86" />{who ? <><path d="M-14-38Q-15-56 0-56T14-40Q6-50-4-48-12-46-14-38Z" fill="#2b2320" /><circle cy="-58" r="6" fill="#2b2320" /><circle cx="5" cy="-54" r="3" fill="#ffd34e" /></> : <><path d="M-6-33Q2-37 10-33 8-18 2-14-4-20-6-33Z" fill="#2b2320" /><path d="M-14-44h28v-10H-14Z" fill="#2b2320" /><path d="M-9-54h18v-10H-9Z" fill="#2b2320" /><path d="M-14-47h-15q-2-6 4-6h11ZM14-47h15q2-6-4-6H14Z" fill="#2b2320" /><circle cy="-50" r="3" fill="#ffd34e" /></>}</g></g></g>;

/** Điện thoại: cho cả phố nhích cùng một nhịp, 12 lần mỗi giây. Mỗi thứ chạy một nhịp riêng thì máy phải vẽ lại cả phố ở mọi khung hình */
export function useBeat(ref: RefObject<SVGSVGElement | null>, beat = 82) {
  useEffect(() => {
    const narrow = matchMedia("(max-width:700px)"); let list: Animation[] = [], raf = 0, last = 0, look = 0;
    const free = () => { for (const a of list) a.play(); list = []; };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame); if (now - last < beat) return;
      const dt = Math.min(200, now - last); last = now;
      if (now > look) { look = now + 1500; list = (ref.current?.getAnimations({ subtree: true }) ?? []).filter((a) => a instanceof CSSAnimation); for (const a of list) if (a.playState === "running") a.pause(); }
      for (const a of list) if (a.currentTime !== null) a.currentTime = Number(a.currentTime) + dt;
    };
    const start = () => { cancelAnimationFrame(raf); free(); if (narrow.matches) raf = requestAnimationFrame(frame); };
    start(); narrow.addEventListener("change", start);
    return () => { cancelAnimationFrame(raf); narrow.removeEventListener("change", start); free(); };
  }, [ref, beat]);
}
export function Que({ quiet, today }: { quiet?: boolean; today: string }): ReactNode {
  const moving = useRef<SVGSVGElement>(null); useBeat(moving);
  const { off, tao } = tetSeason(today), full = off >= 0 ? 1 : off < -20 ? 1 : Math.max(0.3, 1 + off * 0.055), shown = off < -20; // xem thử ngoài mùa thì bày đủ
  const neu = shown || off >= tao, dressed = shown || off >= -5, cook = shown || (off >= -3 && off < 0), lion = shown || (off >= 0 && off <= 2), kitchen = shown || off === tao;
  return (
    <div className={quiet ? "scene still" : "scene"} aria-hidden="true">
      <svg className="stars" viewBox="0 0 1600 560" preserveAspectRatio="xMidYMin slice">{stars.map((d, i) => <path key={i} d={d} fill="#fff" className="d-blink" style={late(i * 0.9)} />)}</svg>
      <i className="orb" />
      {kitchen && <svg className="ong-tao" viewBox="-190 -110 330 200" data-cham="tao"><Carp who={1} x={-116} y={18} k={0.72} d={0.6} /><Carp who={0} x={-20} y={-24} k={0.8} d={1.3} /><Carp who={0} x={60} y={30} k={1} d={0} /></svg>}
      <svg className="land hn que nen" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        <radialGradient id="q-den"><stop offset="0" stopColor="#ffd35c" /><stop offset="1" stopColor="#ffd35c" stopOpacity="0" /></radialGradient><radialGradient id="q-lua"><stop offset="0" stopColor="#ff9d2e" stopOpacity=".75" /><stop offset="1" stopColor="#ff7a2b" stopOpacity="0" /></radialGradient>
        <path d={FAR.d} fill="var(--xa1)" opacity=".55" /><path d={MID.d} fill="var(--xa1)" /><path d={FAR.w + MID.w} className="cua-xa" />
        {LOTS.map((l) => <House key={l.x} {...l} dressed={dressed} />)}
        <path d="M-20 474H1620V506H-20Z" className="via-he" /><path d="M-20 506H1620V512H-20Z" className="bo-he" /><path d="M-20 512H1620V640H-20Z" className="mat-duong" /><path d="M-20 474H1620" className="gach" strokeWidth="2" />
      </svg>
      {/* Phần đứng yên nằm riêng ở tấm trên để máy không phải vẽ lại nhà cửa mỗi khi có người đi qua */}
      <svg ref={moving} className="land hn que" viewBox="0 0 1600 600" preserveAspectRatio="xMidYMax slice">
        {LOTS.map(({ x, w, f, sign }) => <g key={x} className={near(x + w)} transform={`translate(${x} 474)`}>{![246, 366, 642, 1042].includes(x) && <Flag x={w - 14} y={sign ? -62 : -54} />}{f > 3 && <Flag x={n1(w * 0.2)} y={-f * FLOOR - 11} />}</g>)}
        {[404, 742, 1090].map((x) => <g key={x} className={near(x)} transform={`translate(${x} 502)`}><path d="M0 0V-128M0-122Q2-136 22-136" fill="none" strokeWidth="3.500" strokeLinecap="round" style={s("#6f7a80", 0.6)} /><circle className="lamp" cx="24" cy="-128" r="46" fill="url(#q-den)" /><path d="M14-138h20l-3 7H17Z" style={c("#f7f2e2", 0.3)} /><Flag x={0} y={-92} /><g transform="scale(-1 1)"><Flag x={0} y={-92} /></g>{dressed && <Lamp x={-1} y={-56} k={0.7} />}</g>)}
        <Guests />
        {POTS.map(([x, k], i) => <g key={x} className={near(x)} transform={`translate(${x} 502) scale(${k})`} data-cham="dao"><g transform="translate(0 -18)"><g className="cay-dao" style={late(i * 1.3)}><Peach full={full} seed={5 + i * 4} /></g></g><path d="M-24 2-30-26H30L24 2Z" style={c("#c9623f", 0.5)} /><path d="M-33-28h66v8h-66Z" style={c("#dd7d57", 0.5)} /></g>)}
        {neu && <g transform="translate(1214 504) scale(.92)"><Neu /></g>}
        <Stalls /><Strollers />
        <g className="xe-qua"><g transform="translate(0 540)"><FlowerBike /></g></g>
        {cook && <g transform="translate(930 572) scale(.66)" data-cham="noi" className="noi-san"><PotFire /></g>}
        {lion ? <g className="lan-di"><g transform="translate(0 578)"><Lion /></g></g> : <g className="de-di"><g transform="translate(0 580)"><Goat /></g></g>}
      </svg>
    </div>);
}
