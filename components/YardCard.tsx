"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import type { RowProps } from "./MoreMenu";
import { store } from "@/lib/store";
import { paint } from "@/lib/snow";
import { nameOf, type SnowDrawing, type SnowPart } from "@/lib/types";
import { SLOTS } from "./Snowman";

const SEEN = "san-tuyet-xem";
/** Dòng Sân tuyết trong bảng Thêm, kèm hình thu nhỏ của nét vẽ hôm nay */
export function YardRow({ tick, path, close, news }: RowProps) {
  const { me, settings, today } = useApp(), c = useRef<HTMLCanvasElement>(null), [list, setList] = useState<SnowDrawing[]>([]), [parts, setParts] = useState<SnowPart[] | null>(null), [fresh, setFresh] = useState(false);
  useEffect(() => { store.drawings().then(setList).catch(() => {}); store.snowman(Number(today.slice(0, 4))).then(setParts).catch(() => {}); }, [today, tick, path]);
  useEffect(() => { if (c.current) paint(c.current, list); }, [list, tick]);
  useEffect(() => { // có nét mới của người kia từ lần cuối mình vào Sân tuyết
    const last = list.filter((d) => d.author !== me).at(-1)?.created_at ?? ""; let seen = ""; try { seen = localStorage.getItem(SEEN) ?? ""; if (path === "/tuyet" && last) localStorage.setItem(SEEN, last); } catch {}
    const now = path !== "/tuyet" && last > seen; setFresh(now); news("tuyet", now); return () => news("tuyet", false);
  }, [list, me, path, news]);
  const other = nameOf(settings, me === "a" ? "b" : "a"), theirs = list.some((d) => d.author !== me), mine = parts?.some((p) => p.author === me && p.day === today);
  const say = fresh ? `${other} vừa để lại nét vẽ mới.` : parts && parts.length < SLOTS.length && !mine ? "Hôm nay bạn chưa đắp người tuyết." : theirs ? `Có nét vẽ của ${other} trên tuyết.` : "Viết lên tuyết cho người ấy xem.";
  return <Link href="/tuyet" onClick={close} aria-current={path === "/tuyet" ? "page" : undefined}><canvas ref={c} aria-hidden="true" /><span><b>Sân tuyết</b><small>{say}</small></span>{fresh && <i />}</Link>;
}
