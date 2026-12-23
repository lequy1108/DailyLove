"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { store } from "@/lib/store";
import { paint } from "@/lib/snow";
import { nameOf, type SnowDrawing, type SnowPart } from "@/lib/types";
import { SLOTS } from "./Snowman";

/** Lối vào Sân tuyết ở trang Nhà, kèm hình thu nhỏ của nét vẽ hôm nay */
export function YardCard() {
  const { me, settings, today } = useApp(), c = useRef<HTMLCanvasElement>(null), [list, setList] = useState<SnowDrawing[]>([]), [parts, setParts] = useState<SnowPart[] | null>(null);
  useEffect(() => { store.drawings().then(setList).catch(() => {}); store.snowman(Number(today.slice(0, 4))).then(setParts).catch(() => {}); }, [today]);
  useEffect(() => { const go = () => c.current && paint(c.current, list); go(); addEventListener("resize", go); return () => removeEventListener("resize", go); }, [list]);
  const other = nameOf(settings, me === "a" ? "b" : "a"), theirs = list.some((d) => d.author !== me), mine = parts?.some((p) => p.author === me && p.day === today);
  return (
    <Link className="card yard-link" href="/tuyet"><canvas ref={c} aria-hidden="true" />
      <span><b>Sân tuyết</b><small>{theirs ? `${other} vừa để lại nét vẽ trên tuyết.` : "Viết lên tuyết cho người ấy xem."}{parts && parts.length < SLOTS.length && !mine ? " Hôm nay bạn chưa đắp người tuyết." : ""}</small></span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></Link>);
}
