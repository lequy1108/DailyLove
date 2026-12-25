"use client";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { Countdown, useNow } from "./NewYear";
import { store } from "@/lib/store";
import { HOUR, pot, tetSeason, type Couplet, type Lucky, type Wood } from "@/lib/tet";
import { tell } from "@/lib/nam-moi";
import { nameOf } from "@/lib/types";

const I = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>;
export const tetPlaces = [
  { href: "/li-xi", name: "Lì xì", hint: "Lời chúc và phiếu yêu", icon: <I><path d="M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1ZM5 7q7 6 14 0" /><circle cx="12" cy="13.500" r="2.500" /></I> },
  { href: "/banh-chung", name: "Nồi bánh chưng", hint: "Thay nhau canh lửa", icon: <I><path d="M5 9h14v8a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3ZM3 12h2M19 12h2M9 5q-1.500-1.500 0-3M14 5q-1.500-1.500 0-3" /></I> },
  { href: "/o-an-quan", name: "Ô ăn quan", hint: "Hai máy hoặc chung một máy", icon: <I><rect x="2.500" y="6" width="19" height="12" rx="6" /><path d="M8.500 6v12M15.500 6v12M8.500 12h7M12 6v12" /></I> },
  { href: "/khai-but", name: "Khai bút đầu xuân", hint: "Từ mùng 1, mỗi đứa một câu", icon: <I><path d="M20 3c-7 1-11 5-13 12l-2 5M7 15c5 0 10-4 13-12" /></I> },
];

/** Đọc lại dữ liệu đều đặn khi trang đang mở, để thấy việc người kia vừa làm */
export function usePoll<T>(get: () => Promise<T>, every: number): [T | null, () => Promise<void>] {
  const [v, set] = useState<T | null>(null), load = useCallback(async () => { try { set(await get()); } catch {} }, [get]);
  useEffect(() => { load(); const see = () => { if (!document.hidden) load(); }, id = setInterval(see, every); document.addEventListener("visibilitychange", see); return () => { clearInterval(id); document.removeEventListener("visibilitychange", see); }; }, [load, every]);
  return [v, load];
}

/** Thẻ ngày Tết ở trang chủ: đếm ngược và lối vào bốn trò */
export function TetCard() {
  const { today, me, settings, preview } = useApp(), t = tetSeason(today), now = useNow(), left = Math.max(0, Math.ceil((t.at - now) / 1000)), other = nameOf(settings, me === "a" ? "b" : "a");
  const [d] = usePoll(useCallback(async () => { const [lucky, wood, lines] = await Promise.all([store.lucky(t.year), store.wood(t.year), store.couplets(t.year)]); return { lucky, wood, lines }; }, [t.year]), 60000) as [{ lucky: Lucky[]; wood: Wood[]; lines: Couplet[] } | null, unknown];
  const wait = d?.lucky.filter((l) => l.author !== me && !l.opened_at).length ?? 0, p = pot(d?.wood ?? [], now, t.at), wrote = d?.lines.map((l) => l.author) ?? [];
  const say: Record<string, string> = {
    "/li-xi": left ? (wait ? `${other} đã gói ${wait} bao cho bạn` : "Gói sẵn cho nhau, mùng 1 mới bóc") : wait ? `Bạn có ${wait} bao chưa bóc` : "Xem lại các bao lì xì",
    "/banh-chung": p.done ? "Bánh chín rồi" : !left ? "Xem mẻ bánh năm nay" : now < t.at - 72 * HOUR ? "Nổi lửa từ 3 ngày trước Tết" : p.lit ? `Lửa còn ${Math.floor((p.end - now) / HOUR)} giờ ${Math.floor(((p.end - now) % HOUR) / 6e4)} phút` : d?.wood.length ? "Lửa tắt rồi, thêm củi đi" : "Tới lúc nổi lửa rồi",
    "/khai-but": left ? "Mở từ 0:00 mùng 1" : !wrote.includes(me) ? (wrote.length ? `${other} viết rồi, tới lượt bạn` : "Viết câu đầu tiên của năm") : wrote.length > 1 ? "Đã đủ đôi câu đối" : `Đang đợi ${other}`,
  };
  return (
    <section className="card dem">
      {left ? <><h2>{t.name && t.off < 0 ? `${t.name}. ` : ""}Còn bao lâu nữa tới Tết?</h2><Countdown left={left} /></> : <><h2>{t.name}, năm {t.chi}</h2><button type="button" className="btn" onClick={() => tell("xem")}>Xem lại pháo hoa giao thừa</button></>}
      {left > 0 && preview === "tet" && <button type="button" className="btn soft" onClick={() => tell("xem")}>Xem thử màn giao thừa</button>}
      <ul className="tet-loi">{tetPlaces.map((x) => <li key={x.href}><Link href={x.href}>{x.icon}<span><b>{x.name}</b><small>{say[x.href] ?? x.hint}</small></span></Link></li>)}</ul>
    </section>);
}
