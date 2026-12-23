import type { ReactNode } from "react";
import type { SnowPart, SnowSlot } from "@/lib/types";

const K = "#1c2f2a", H = "M0 30C-44 2-34-32-13-32-4-32 0-24 0-19 0-24 4-32 13-32 34-32 44 2 0 30Z";
/** Sáu món để đắp, mỗi món ba kiểu. Khung 300 x 330, đầu ở (150, 112), thân ở (150, 232). */
export const PARTS: Record<SnowSlot, { name: string; looks: [string, ReactNode][] }> = {
  mat: { name: "Mắt", looks: [
    ["Tròn xoe", <><circle cx="130" cy="102" r="6" fill={K} /><circle cx="170" cy="102" r="6" fill={K} /><circle cx="132" cy="100" r="2" fill="#fff" /><circle cx="172" cy="100" r="2" fill="#fff" /></>],
    ["Cười tít", <path d="M121 104q9-12 18 0M161 104q9-12 18 0" fill="none" stroke={K} strokeWidth="5" strokeLinecap="round" />],
    ["Mắt tim", <>{[130, 170].map((x) => <path key={x} d={H} transform={`translate(${x} 102) scale(.3)`} fill="#ff4f63" />)}</>]] },
  mui: { name: "Mũi", looks: [
    ["Cà rốt", <path d="m152 112-44 13q-5-3-2-6l44-13q7 2 2 6Z" fill="#ff8a2b" />],
    ["Nút áo đỏ", <><circle cx="150" cy="116" r="9" fill="#ff4d3d" /><circle cx="147" cy="113" r="2.500" fill="#ffffffb0" /></>],
    ["Dâu tây", <><path d="M150 130c-12-6-14-20-6-22h12c8 2 6 16-6 22Z" fill="#ff4f63" /><path d="m142 109 8 4 8-4-8-5Z" fill="#3f8a4a" /><path d="M147 117v2M153 117v2M150 122v2" stroke="#ffe9a8" strokeWidth="1.800" strokeLinecap="round" /></>]] },
  mu: { name: "Mũ", looks: [
    ["Mũ chóp", <><path d="M98 66h104v9q0 6-6 6h-92q-6 0-6-6ZM116 4h68v64h-68Z" fill={K} /><path d="M116 48h68v18h-68Z" fill="#ff6056" /></>],
    ["Mũ Noel", <><path d="M104 70Q110 14 160 8q44 0 54 48-20-18-34-14l14 28Z" fill="#e2392f" /><rect x="96" y="60" width="106" height="21" rx="10" fill="#fff" stroke="#d5e6ee" strokeWidth="2" /><circle cx="214" cy="60" r="12" fill="#fff" stroke="#d5e6ee" strokeWidth="2" /></>],
    ["Bịt tai", <><path d="M94 104Q94 44 150 44t56 60" fill="none" stroke="#7b5cd6" strokeWidth="8" /><circle cx="94" cy="110" r="17" fill="#ff8fc7" /><circle cx="206" cy="110" r="17" fill="#ff8fc7" /><circle cx="94" cy="110" r="9" fill="#ffc2e0" /><circle cx="206" cy="110" r="9" fill="#ffc2e0" /></>]] },
  khan: { name: "Khăn", looks: [
    ["Khăn đỏ", <path d="M104 152q46 24 92 0l5 19q-14 9-32 11l8 48h-28l-5-46q-24 0-46-13Z" fill="#ff6056" />],
    ["Khăn sọc", <><path d="M104 152q46 24 92 0l5 19q-14 9-32 11l8 48h-28l-5-46q-24 0-46-13Z" fill="#2aa39a" /><path d="m122 160-4 19M142 164l-1 20M162 164l1 18M181 159l4 18M148 200l26-3M150 215l26-3" stroke="#fff" strokeWidth="6" /></>],
    ["Nơ", <><path d="M150 166q-34-24-38-8t4 30q14 4 34-16 20 20 34 16 8-14 4-30t-38 8Z" fill="#7b5cd6" /><circle cx="150" cy="170" r="8" fill="#5b3fb4" /></>]] },
  tay: { name: "Tay", looks: [
    ["Cành cây", <path d="M92 212 38 172m16 12-20 4M208 212l54-40m-16 12 20 4" fill="none" stroke="#7a5238" strokeWidth="8" strokeLinecap="round" />],
    ["Găng len", <><path d="M92 212 46 186M208 212l46-26" fill="none" stroke="#7a5238" strokeWidth="8" strokeLinecap="round" /><path d="M48 192q-22 2-26-14t14-18q8-10 12 0 14 4 12 18ZM252 192q22 2 26-14t-14-18q-8-10-12 0-14 4-12 18Z" fill="#4fb7e8" /></>],
    ["Ôm tim", <><path d="M92 212q14 38 42 34M208 212q-14 38-42 34" fill="none" stroke="#7a5238" strokeWidth="8" strokeLinecap="round" /><path d={H} transform="translate(150 246) scale(.85)" fill="#ff4f63" /></>]] },
  cuc: { name: "Cúc áo", looks: [
    ["Than đen", <>{[222, 250, 278].map((y) => <circle key={y} cx="150" cy={y} r="7" fill={K} />)}</>],
    ["Ngôi sao", <>{[222, 250, 278].map((y) => <path key={y} transform={`translate(150 ${y})`} d="m0-10 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z" fill="#ffc531" />)}</>],
    ["Kẹo màu", <>{[["#ff6056", 222], ["#ffc531", 250], ["#2aa39a", 278]].map(([c, y]) => <circle key={y} cx="150" cy={y} r="8" fill={c as string} stroke="#fff" strokeWidth="2.500" />)}</>]] },
};
export const SLOTS = Object.keys(PARTS) as SnowSlot[];
const ORDER: SnowSlot[] = ["cuc", "tay", "khan", "mat", "mui", "mu"];

export function Snowman({ parts, ghost }: { parts: Pick<SnowPart, "slot" | "look">[]; ghost?: Pick<SnowPart, "slot" | "look"> | null }) {
  const has = (s: SnowSlot) => parts.find((p) => p.slot === s);
  return (
    <svg className="snowman" viewBox="0 0 300 330" role="img" aria-label={parts.length ? `Người tuyết đã có ${parts.map((p) => PARTS[p.slot].name.toLowerCase()).join(", ")}` : "Người tuyết chưa có gì"}>
      <ellipse cx="150" cy="306" rx="138" ry="20" fill="#dbe9f2" /><circle cx="150" cy="232" r="76" fill="#fff" stroke="#d0e2ec" strokeWidth="3" /><path d="M84 262q40 46 118 22-22 24-54 24t-64-46Z" fill="#e4eff6" />
      <circle cx="150" cy="112" r="56" fill="#fff" stroke="#d0e2ec" strokeWidth="3" /><path d="M102 134q30 34 88 14-14 20-40 20t-48-34Z" fill="#e4eff6" />
      {ORDER.map((s) => { const p = has(s), g = !p && ghost?.slot === s ? ghost : null; return p || g ? <g key={s} className={g ? "ghost" : "put"}>{PARTS[s].looks[(p ?? g)!.look][1]}</g> : null; })}
      {has("mat") && <path d="M134 136q16 13 32 0" fill="none" stroke={K} strokeWidth="4" strokeLinecap="round" />}
    </svg>);
}
