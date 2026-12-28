"use client";
import { useCallback, type ReactNode } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { Countdown, useNow } from "./NewYear";
import { usePoll } from "./TetCard";
import { store } from "@/lib/store";
import { valSeason, type Best, type Choco } from "@/lib/valentine";
import { nameOf } from "@/lib/types";

const I = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>;
export const valPlaces = [
  { href: "/socola", name: "Hộp chocolate", hint: "Lời nhắn trong từng viên", icon: <I><rect x="3" y="7" width="18" height="13" rx="2.500" /><path d="M9 7v13M15 7v13M3 13.500h18M12 7C9 7 7 5.500 8 4s3.500 0 4 3c.5-3 3-4.500 4-3s-1 3-4 3Z" /></I> },
  { href: "/cupid", name: "Cupid bắn tim", hint: "45 giây, so kỷ lục với nhau", icon: <I><path d="M5 19 17 7M17 7h-4M17 7v4M5 19l1-4M5 19l4-1M8 5c6 0 11 5 11 11M8 5 19 16" /></I> },
];
/** Thẻ Valentine ở trang chủ: đếm ngược và lối vào hai trò */
export function ValCard() {
  const { today, me, settings } = useApp(), v = valSeason(today), now = useNow(), left = Math.max(0, Math.ceil((v.at - now) / 1000)), other = nameOf(settings, me === "a" ? "b" : "a");
  const [d] = usePoll(useCallback(async () => { const [box, best] = await Promise.all([store.chocos(v.year), store.bests(v.year)]); return { box, best }; }, [v.year]), 60000) as [{ box: Choco[]; best: Best[] } | null, unknown];
  const theirs = d?.box.filter((k) => k.author !== me) ?? [], fresh = theirs.filter((k) => !k.eaten_at).length, mine = d?.box.filter((k) => k.author === me).length ?? 0, my = d?.best.find((b) => b.author === me)?.best ?? 0, their = d?.best.find((b) => b.author !== me)?.best ?? 0;
  const say: Record<string, string> = {
    "/socola": left ? (theirs.length ? `${other} đã làm ${theirs.length} viên cho bạn` : mine ? `Bạn đã làm ${mine} viên` : `Làm một hộp tặng ${other}`) : fresh ? `Bạn có ${fresh} viên chưa mở` : theirs.length ? "Đọc lại các lời nhắn" : `${other} chưa làm viên nào`,
    "/cupid": !my && !their ? "Chưa ai chơi, mở màn đi" : my === their ? `Đang hòa ${my} điểm` : my > their ? `Bạn đang dẫn, ${my} điểm` : `${other} đang dẫn, ${their} điểm`,
  };
  return (
    <section className="card dem">
      {left ? <><h2>Còn bao lâu nữa tới Valentine?</h2><Countdown left={left} /></> : <><h2>Valentine vui vẻ, {nameOf(settings, me)}</h2>{fresh > 0 && <Link href="/socola" className="btn">Mở hộp chocolate</Link>}</>}
      <ul className="tet-loi">{valPlaces.map((x) => <li key={x.href}><Link href={x.href}>{x.icon}<span><b>{x.name}</b><small>{say[x.href]}</small></span></Link></li>)}</ul>
    </section>);
}
