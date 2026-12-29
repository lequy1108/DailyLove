import { COT, KEM, type CakeLook } from "@/lib/sinh-nhat";

/* Bánh kem vẽ theo lựa chọn. Khung 320 x 300, đáy đĩa ở y = 290, giữa ở x = 160 */
const n = (v: number) => Math.round(v * 10) / 10, HEART = "M0 6C-9-1-7-7-2.700-7-.8-7 0-5.500 0-4.700 0-5.500.8-7 2.700-7 7-7 9-1 0 6Z", STAR = "M0-8 2.400-2.800 8-2.200 3.800 1.600 5 7.200 0 4.300-5 7.200-3.800 1.600-8-2.200-2.400-2.800Z";
const TIERS = [{ w: 250, h: 78 }, { w: 182, h: 66 }, { w: 120, h: 58 }];
export function Top({ k }: { k: number }) {
  return k === 1 ? <><path d="M0 9C-10 2-10-8 0-8S10 2 0 9Z" fill="#e8344a" /><path d="M-7-7Q0-13 7-7 3-4 0-6-3-4-7-7Z" fill="#5da04b" /><path d="M-3-2v1M3-2v1M0 2v1" stroke="#ffd9a0" strokeWidth="1.400" strokeLinecap="round" /></>
    : k === 2 ? <><path d="M1-6Q3-14 9-15" fill="none" stroke="#6a8f3c" strokeWidth="1.800" strokeLinecap="round" /><circle r="8" cy="1" fill="#c4152f" /><path d="M-4-2q1-3 4-3" fill="none" stroke="#fff9" strokeWidth="1.800" strokeLinecap="round" /></>
    : k === 3 ? <>{[[-5, 3], [5, 3], [0, -4]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="5.500" fill="#4a62b0" /><circle cx={x} cy={y - 1} r="1.700" fill="#2d3f80" /></g>)}</>
    : k === 4 ? <path d={STAR} fill="#ffc93a" stroke="#e59a1c" strokeWidth="1" transform="scale(1.150)" /> : k === 5 ? <path d={HEART} fill="#f2466c" transform="scale(1.300)" />
    : k === 6 ? <><path d="M-9-1Q-9-8 0-8T9-1ZM-9 2Q-9 9 0 9T9 2Z" fill="#c78bd9" /><rect x="-9" y="-2" width="18" height="5" rx="2" fill="#fff3e6" /></>
    : k === 7 ? <>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-5" rx="3.800" ry="4.800" fill="#fff" stroke="#ffd0de" strokeWidth=".8" transform={`rotate(${a})`} />)}<circle r="2.600" fill="#ffc93a" /></> : null;
}
const Flame = ({ y, on, i }: { y: number; on: boolean; i: number }) => <g data-nen={i} transform={`translate(0 ${y})`}><circle r="15" fill="#ffb84a" opacity={on ? 0.28 : 0} /><g style={{ opacity: on ? 1 : 0, transition: "opacity .15s" }}><path className="d-flame" style={{ animationDelay: `${-i * 0.37}s` }} d="M0 5C-6 1-4-6 0-13 4-6 6 1 0 5Z" fill="#ff9d2e" /><path d="M0 4C-3 2-2-3 0-6 2-3 3 2 0 4Z" fill="#fff0b8" /></g>{!on && <path className="khoi-nen" d="M0 2q-5-7 0-13t0-13" fill="none" stroke="#fff" strokeWidth="2.400" strokeLinecap="round" />}</g>;
/** Số ngọn nến trên bánh ứng với một tuổi: bốn nến nhỏ và một nến cho mỗi chữ số */
export const candleCount = (age: number) => 4 + (age > 0 ? String(age).length : 0);

/** `lit`: từng ngọn nến còn cháy hay không; bỏ trống thì bánh chưa cắm nến */
export function CakeArt({ look, age = 0, lit }: { look: CakeLook; age?: number; lit?: boolean[] }) {
  const cot = COT[look.cot][1], kem = KEM[look.kem][1], tiers = TIERS.slice(0, look.tang), deep = "#0000001a"; let base = 276;
  const digits = age > 0 ? [...String(age)] : [];
  const body = tiers.map(({ w, h }, t) => {
    const rx = w / 2, ry = w * 0.062, top = base - h, foot = base; base = top; const x0 = 160 - rx, x1 = 160 + rx, front = (x: number, y: number) => y + ry * Math.sqrt(Math.max(0, 1 - ((x - 160) / rx) ** 2)), k = Math.round(w / 21);
    let drip = `M${x0} ${top}`; for (let i = 0; i < k; i++) { const a = x0 + (w / k) * i, b = a + w / k, m = (a + b) / 2, d = [15, 25, 11, 20, 28, 13][(i * 5 + t) % 6]; drip += `L${n(a)} ${n(front(a, top) + 5)}Q${n(a)} ${n(front(m, top) + d)} ${n(m)} ${n(front(m, top) + d)}T${n(b)} ${n(front(b, top) + 5)}`; } drip += `L${x1} ${top}Z`;
    const marks = Array.from({ length: Math.round(w / 26) }, (_, i) => { const x = x0 + (w / Math.round(w / 26)) * (i + 0.5); return { x: n(x), y: n(front(x, top + h * (look.vien === 0 ? 0.66 : 0.52)) - ry * 0.3), i }; });
    return <g key={t}>
      <path d={`M${x0} ${top}V${foot}A${rx} ${n(ry)} 0 0 0 ${x1} ${foot}V${top}Z`} fill={cot} /><path d={`M${n(x1 - w * 0.13)} ${n(front(x1 - w * 0.13, top))}V${n(front(x1 - w * 0.13, foot))}A${rx} ${n(ry)} 0 0 0 ${x1} ${foot}V${top}Z`} fill={deep} />
      {look.than === 1 ? marks.map((m) => <circle key={m.i} cx={m.x} cy={m.y + (m.i % 2 ? 7 : -5)} r="3.600" fill={kem} />) : look.than === 2 ? marks.map((m) => <path key={m.i} d={HEART} transform={`translate(${m.x} ${m.y + (m.i % 2 ? 5 : -3)}) scale(.9)`} fill={kem} />)
        : look.than === 3 ? <path d={marks.map((m, i) => `${i ? "T" : "M"}${i ? "" : `${n(x0 + 3)} ${m.y}Q${n(x0 + 10)} ${m.y - 9} `}${m.x} ${m.y}`).join("")} fill="none" stroke={kem} strokeWidth="4" strokeLinecap="round" /> : look.than === 4 ? marks.flatMap((m) => [0, 1, 2].map((q) => <path key={`${m.i}${q}`} d="M-3 0H3" transform={`translate(${n(m.x + (q - 1) * 8)} ${n(m.y + ((m.i * 7 + q * 11) % 17) - 8)}) rotate(${(m.i * 47 + q * 71) % 180})`} stroke={["#e8483f", "#3f8fd6", "#ffc23d", "#3aa58f", "#ff8fb0"][(m.i + q) % 5]} strokeWidth="2.800" strokeLinecap="round" />)) : null}
      <ellipse cx="160" cy={top} rx={rx} ry={n(ry)} fill={kem} />
      {look.vien === 0 ? <path d={drip} fill={kem} /> : look.vien === 1 ? Array.from({ length: Math.round(w / 17) }, (_, i) => { const x = x0 + (w / Math.round(w / 17)) * (i + 0.5); return <circle key={i} cx={n(x)} cy={n(front(x, top))} r="9.500" fill={kem} stroke="#0000000f" strokeWidth="1.500" />; }) : <><path d={`M${x0} ${foot - 16}V${foot}A${rx} ${n(ry)} 0 0 0 ${x1} ${foot}V${foot - 16}A${rx} ${n(ry)} 0 0 1 ${x0} ${foot - 16}Z`} fill={kem} />{t === 0 && !look.chu && <g transform={`translate(160 ${n(foot + ry - 8)})`}><path d="M0 0C-24-16-30 14 0 0 24-16 30 14 0 0Z" fill={kem} stroke="#0002" strokeWidth="1.500" /><circle r="5" fill={kem} stroke="#0002" strokeWidth="1.500" /></g>}</>}
      <ellipse cx="160" cy={top - 1} rx={rx - 9} ry={n(ry - 3)} fill="#ffffff30" />
    </g>;
  });
  const y = base, tw = tiers[tiers.length - 1].w, px = Math.min(19, tw * 0.19), cx = [-1.750, -0.95, 0.95, 1.750].map((q) => 160 + q * (px + 2));
  return <g>
    <ellipse cx="160" cy="284" rx="152" ry="13" fill="#d9dfe6" /><ellipse cx="160" cy="280" rx="152" ry="13" fill="#f6f9fb" />{body}
    {look.chu && <g transform="translate(160 252)"><path d="M-112-15-128-4-112 8Z M112-15 128-4 112 8Z" fill="#c93d58" /><path d="M-112-17Q0-3 112-17V9Q0 23-112 9Z" fill="#fff7ef" stroke="#e85a76" strokeWidth="2.500" /><text y="9" textAnchor="middle" fontWeight="900" fontSize={n(Math.min(20, 370 / Math.max(8, look.chu.length)))} fill="#b02444">{look.chu}</text></g>}
    {lit && <g>{cx.map((x, i) => <g key={i} transform={`translate(${n(x)} ${y - 2})`}><path d="M-3.500 0V-34h7V0Z" fill={["#7cc7ec", "#ffb3c9", "#ffe08a", "#a9dba0"][i]} /><path d="M-3.500-6 3.500-12M-3.500-16 3.500-22M-3.500-26 3.500-32" stroke="#fff" strokeWidth="2.200" /><Flame y={-41} on={lit[i]} i={i} /></g>)}
      {digits.map((g, i) => <g key={i} transform={`translate(${n(160 + (i - (digits.length - 1) / 2) * 25)} ${y - 4})`}><path d="M0 0V-10" stroke="#fff" strokeWidth="3" /><text y="-8" textAnchor="middle" fontSize="42" fontWeight="900" fill="#ffd34e" stroke="#e0602c" strokeWidth="5" paintOrder="stroke" strokeLinejoin="round">{g}</text><Flame y={-46} on={lit[4 + i]} i={4 + i} /></g>)}</g>}
    {look.tren.map((k, i) => <g key={i} transform={`translate(${n(160 + (i - 2) * px)} ${n(y + (2 - Math.abs(i - 2)) * 1.800 + 1)})`}><Top k={k} /></g>)}
  </g>;
}
export const Cake = (p: { look: CakeLook; age?: number; lit?: boolean[]; className?: string }) => <svg viewBox="0 0 320 300" className={p.className} aria-hidden="true"><CakeArt {...p} /></svg>;
