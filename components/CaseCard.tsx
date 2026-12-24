"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import type { RowProps } from "./MoreMenu";
import { store } from "@/lib/store";
import { nameOf } from "@/lib/types";
import { blankNote, cases, isClosed, solved, type Both } from "@/lib/vu-an";

/** Dòng Vụ án trong bảng Thêm */
export function CaseRow({ tick, path, close, news }: RowProps) {
  const { me, settings } = useApp(), c = cases[0], [n, setN] = useState<Both | null>(null);
  useEffect(() => { store.caseNotes(c.id).then((x) => setN({ D: { ...blankNote(), ...x.a }, L: { ...blankNote(), ...x.b } })).catch(() => {}); }, [c.id, tick, path]);
  const done = n ? c.questions.filter((q) => solved(q, n)).length : 0, mine = n?.[me === "a" ? "D" : "L"], theirs = n?.[me === "a" ? "L" : "D"], other = nameOf(settings, me === "a" ? "b" : "a");
  const wait = !!n && path !== "/vu-an" && c.questions.some((q) => !solved(q, n) && theirs!.picks[q.id] && !mine!.picks[q.id]);
  useEffect(() => { news("vu-an", wait); return () => news("vu-an", false); }, [wait, news]);
  const say = !n ? "Vụ án cho hai thám tử" : isClosed(c, n) ? "Vụ án đã khép lại." : wait ? `${other} đang chờ manh mối của bạn.` : mine!.begun ? `Đã giải ${done} trên ${c.questions.length} câu hỏi.` : theirs!.begun ? `${other} đang đợi bạn ở làng Bạch Tùng.` : "Vụ án cho hai thám tử.";
  return <Link href="/vu-an" onClick={close} aria-current={path === "/vu-an" ? "page" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500" /><path d="m15.500 15.500 5.500 5.500" /></svg><span><b>{c.title}</b><small>{say}</small></span>{wait && <i />}</Link>;
}
