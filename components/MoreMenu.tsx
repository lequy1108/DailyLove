"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { YardRow } from "./YardCard";
import { CaseRow } from "./CaseCard";
import { tetPlaces } from "./TetCard";
import { bdayPlaces } from "./BdayCard";
import { birthday } from "@/lib/dates";
import { bdayShown } from "@/lib/sinh-nhat";
import { nameOf } from "@/lib/types";
import { valPlaces } from "./ValCard";
import { valShown } from "@/lib/valentine";

export type RowProps = { tick: number; path: string; close(): void; news(id: string, on: boolean): void };

/** Bảng chọn mở từ mục Thêm trên thanh điều hướng. Chức năng mới thì thêm một dòng ở đây và đường dẫn vào `within` trong StockingDock. */
export function MoreMenu({ path, onNews }: { path: string; onNews(on: boolean): void }) {
  const { theme, today, me, settings } = useApp(), star = birthday(settings, today), box = useRef<HTMLUListElement>(null), [tick, setTick] = useState(0), fresh = useRef(new Set<string>());
  const close = useCallback(() => box.current?.hidePopover(), []);
  const news = useCallback((id: string, on: boolean) => { if (on) fresh.current.add(id); else fresh.current.delete(id); onNews(fresh.current.size > 0); }, [onNews]);
  useEffect(() => { const id = setInterval(() => { if (!document.hidden) setTick((n) => n + 1); }, 60000); return () => clearInterval(id); }, []);
  const row = { tick, path, close, news }, here = (p: string) => (path === p ? "page" : undefined);
  return (
    <ul ref={box} id="bang-them" popover="auto" className="pop them" aria-label="Thêm" onToggle={(e) => { if (e.newState === "open") setTick((n) => n + 1); }}>
      {/* vụ án Bà chúa Tuyết và Sân tuyết chỉ có ở map Tuyết */}
      {theme === "noel" && <><li><CaseRow {...row} /></li><li><YardRow {...row} /></li></>}
      {(theme === "nammoi" || today.slice(5, 7) === "01") && <li><Link href="/dieu-uoc" onClick={close} aria-current={here("/dieu-uoc")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 17C5 12 4.500 7.500 7 5c2-1.800 8-1.800 10 0 2.500 2.500 2 7 .5 12-3.500 1.300-7.500 1.300-11 0ZM12 13v5M10 21h4" /></svg><span><b>Đèn trời điều ước</b><small>Giữ kín tới 0:00 ngày 1/1</small></span></Link></li>}
      {bdayShown(star, me) && bdayPlaces(star, me, nameOf(settings, me === "a" ? "b" : "a")).map((p) => <li key={p.href}><Link href={p.href} onClick={close} aria-current={here(p.href)}>{p.icon}<span><b>{p.name}</b><small>{p.hint}</small></span></Link></li>)}
      {(theme === "valentine" || valShown(today)) && valPlaces.map((p) => <li key={p.href}><Link href={p.href} onClick={close} aria-current={here(p.href)}>{p.icon}<span><b>{p.name}</b><small>{p.hint}</small></span></Link></li>)}
      {theme === "tet" && tetPlaces.map((p) => <li key={p.href}><Link href={p.href} onClick={close} aria-current={here(p.href)}>{p.icon}<span><b>{p.name}</b><small>{p.hint}</small></span></Link></li>)}
      <li><Link href="/tap-trung" onClick={close} aria-current={here("/tap-trung")}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.500 2M9 2.500h6" /></svg><span><b>Tập trung cùng nhau</b><small>Đồng hồ Pomodoro kèm nhạc</small></span></Link></li>
      <li><Link href="/cai-dat" onClick={close} aria-current={here("/cai-dat")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M19 7h1M4 17h1M11 17h9" /><circle cx="16" cy="7" r="3" /><circle cx="8" cy="17" r="3" /></svg><span><b>Cài đặt</b><small>Tên, ngày, giao diện, thông báo</small></span></Link></li>
    </ul>);
}
