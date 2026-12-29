"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { useParty } from "./BdayShow";
import { Countdown, useNow } from "./NewYear";
import { birthday, type Bday } from "@/lib/dates";
import { tell } from "@/lib/nam-moi";
import { HITS, bdayAt } from "@/lib/sinh-nhat";
import { nameOf, type Slot } from "@/lib/types";

const I = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 24 24" aria-hidden="true">{children}</svg>;
const cake = <I><path d="M4 20v-7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7M3 20h18M4 15c2 2 3.300 2 5.300 0 2 2 3.400 2 5.400 0 2 2 3.300 2 5.300 0M12 11V7M12 4.500q-1.500-1.500 0-3 1.500 1.500 0 3Z" /></I>, gift = <I><path d="M4 11h16v9H4ZM3 7h18v4H3ZM12 7v13M12 7C9 7 7 5.500 8 4s3.500 0 4 3c.5-3 3-4.500 4-3s-1 3-4 3Z" /></I>, pin = <I><path d="M12 2v5M12 7l1.700 3.700 4 .4-3 2.700.9 4L12 15.700 8.400 17.800l.9-4-3-2.700 4-.4ZM17 20l4-4" /></I>;
/** Các mục sinh nhật, lời giới thiệu tùy người xem là ai và đã tới ngày chưa */
export const bdayPlaces = (b: Bday, me: Slot, other: string) => { const mine = b.who === me, open = b.off >= 0; return [
  { href: "/banh-kem", name: mine ? "Bánh của bạn" : open ? `Bánh của ${other}` : `Làm bánh cho ${other}`, hint: mine ? "Xem bánh và điều ước" : open ? "Xem bánh và điều ước" : "Bí mật tới đúng ngày", icon: cake },
  { href: "/hop-qua", name: mine ? "Quà của bạn" : `Quà cho ${other}`, hint: mine ? "Mở từng hộp một" : "Lời chúc, phiếu quà, ảnh", icon: gift },
  ...(open ? [{ href: "/pinata", name: "Đập piñata", hint: "Phải có cả hai mới vỡ", icon: pin }] : [])]; };

/** Thẻ sinh nhật ở trang chủ. Người có sinh nhật chỉ thấy đếm ngược cho tới đúng 0:00 */
export function BdayCard() {
  const { today, me, settings: s, preview } = useApp(), b = birthday(s, today), now = useNow(), [d] = useParty(b, 60000);
  if (!b) return <section className="card dem"><h2>Chưa biết sinh nhật của hai đứa</h2><p>Điền ngày sinh trong Cài đặt thì map này mới biết ngày để mở tiệc.</p><Link className="btn" href="/cai-dat">Mở Cài đặt</Link></section>;
  const left = Math.max(0, Math.ceil((bdayAt(b) - now) / 1000)), mine = b.who === me, name = nameOf(s, b.who), other = nameOf(s, me === "a" ? "b" : "a"), fresh = d?.gifts.filter((g) => !g.opened_at).length ?? 0, hits = (d?.pinata.a ?? 0) + (d?.pinata.b ?? 0), gone = d?.gifts.length ?? 0;
  const say: Record<string, string | undefined> = {
    "/banh-kem": mine ? undefined : left ? (d?.cake ? "Đã làm xong, còn sửa được" : "Chưa làm") : undefined,
    "/hop-qua": mine ? (fresh ? `${fresh} hộp chưa mở` : gone ? "Đã mở hết" : undefined) : left ? (gone ? `Đã gói ${gone} hộp` : "Chưa gói hộp nào") : gone ? `${name} đã mở ${gone - fresh} trên ${gone} hộp` : "Gói một hộp vẫn còn kịp",
    "/pinata": hits >= HITS ? "Vỡ rồi, xem kẹo rơi ra" : `Đã đập ${hits} trên ${HITS} cú` };
  return (
    <section className="card dem">
      {left ? <><h2>{mine ? "Còn bao lâu nữa tới sinh nhật bạn?" : `Còn bao lâu nữa tới sinh nhật ${name}?`}</h2><Countdown left={left} /></> : <><h2>{b.off > 0 ? `Hôm qua ${mine ? "bạn" : name} tròn ${b.age} tuổi` : mine ? `Chúc mừng sinh nhật, ${name}` : `Hôm nay là sinh nhật ${name}`}</h2><button type="button" className="btn" onClick={() => tell("xem")}>{mine ? "Thổi nến" : "Bưng bánh ra"}</button></>}
      {left > 0 && preview === "sinhnhat" && <button type="button" className="btn soft" onClick={() => tell("xem")}>Xem thử màn thổi nến</button>}
      {!(mine && left > 0) && <ul className="tet-loi">{bdayPlaces({ ...b, off: left ? -1 : Math.max(0, b.off) }, me, other).map((x) => <li key={x.href}><Link href={x.href}>{x.icon}<span><b>{x.name}</b><small>{say[x.href] ?? x.hint}</small></span></Link></li>)}</ul>}
    </section>);
}
/** Trang chưa mở được: chưa điền ngày sinh, hoặc người có sinh nhật vào sớm */
export const Closed = ({ b, me }: { b: Bday | null; me: Slot }) => <section className="card stack">{!b ? <><p>Điền ngày sinh của hai đứa trong Cài đặt trước đã.</p><Link className="btn" href="/cai-dat">Mở Cài đặt</Link></> : <p>{b.who === me ? "Chưa tới sinh nhật bạn mà. Đợi tới 0:00 đúng ngày rồi quay lại nhé." : "Tới 0:00 đúng ngày sinh nhật mới mở."}</p>}</section>;
