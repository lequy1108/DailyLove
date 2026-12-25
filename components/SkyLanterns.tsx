"use client";
import { useCallback, useEffect, useState, type CSSProperties } from "react";
import { useApp } from "./Shell";
import { store } from "@/lib/store";
import { hear, newYear, type Wish } from "@/lib/nam-moi";

/** Đèn trời. Mỗi người một màu: người thứ nhất vàng cam, người thứ hai hồng đỏ. */
export const LanternArt = ({ who }: { who: "a" | "b" }) => (
  <svg viewBox="-50 -62 100 124" aria-hidden="true"><defs><radialGradient id={`den-${who}`} cy=".8" r=".9"><stop offset="0" stopColor="#fff3b0" /><stop offset=".45" stopColor={who === "a" ? "#ffb63d" : "#ff8a7a"} /><stop offset="1" stopColor={who === "a" ? "#ec7421" : "#d93a62"} /></radialGradient><radialGradient id="den-quang"><stop offset="0" stopColor="#ffc56b" stopOpacity=".55" /><stop offset="1" stopColor="#ffc56b" stopOpacity="0" /></radialGradient></defs>
    <circle r="50" cy="8" fill="url(#den-quang)" /><path d="M-26 34C-32 6-34-18-24-32-14-42 14-42 24-32 34-18 32 6 26 34Q0 42-26 34Z" fill={`url(#den-${who})`} /><path d="M-9 38C-13 8-13-20-8-38M9 38C13 8 13-20 8-38" fill="none" stroke="#0001" strokeWidth="2" /><path d="M-26 34Q0 42 26 34" fill="none" stroke="#8a4a1c" strokeWidth="3" /><path className="den-lua" d="M0 22c6 7 5 13 0 14-5-1-6-7 0-14Z" fill="#fff" />
    {who === "b" ? <path d="M0 2c-9-8-13-14-8-18 4-3 8 1 8 4 0-3 4-7 8-4 5 4 1 10-8 18Z" fill="#fff" opacity=".75" /> : <path d="m0-20 3 8 8 .4-6.200 5 2.200 8L0-3l-7 4.400 2.200-8-6.200-5 8-.4Z" fill="#fff" opacity=".75" />}</svg>);

export function useWishes(year: number) {
  const [list, setList] = useState<Wish[] | null>(null), load = useCallback(() => store.wishes(year).then(setList).catch(() => {}), [year]);
  useEffect(() => { load(); const off = hear("den", load), see = () => { if (!document.hidden) load(); }, id = setInterval(see, 45000); document.addEventListener("visibilitychange", see); return () => { off(); clearInterval(id); document.removeEventListener("visibilitychange", see); }; }, [load]);
  return list;
}
/** Chỗ đứng cố định của mỗi đèn, suy ra từ mã đèn nên hai máy thấy giống nhau */
export const place = (id: string, i: number) => { let n = 7; for (const c of id) n = (n * 31 + c.charCodeAt(0)) % 9973; return { x: (((i * 0.618 + 0.12) % 1) * 84 + 6 + (n % 5)), y: (n % 100) / 100, s: 0.75 + ((n >> 3) % 40) / 100, k: n % 17 }; };

/** Đèn của hai đứa bay trên trời Hà Nội, phía sau nội dung */
export function SkyLanterns() {
  const { today } = useApp(), list = useWishes(newYear(today));
  return <div className="troi" aria-hidden="true">{list?.map((w, i) => { const p = place(w.id, i); return <i key={w.id} data-cham="den" style={{ left: `${p.x}%`, top: `${9 + p.y * 30}vh`, "--s": p.s, "--k": `${-p.k}s` } as CSSProperties}><LanternArt who={w.author} /></i>; })}</div>;
}
