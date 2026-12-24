"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { store } from "@/lib/store";
import { nameOf } from "@/lib/types";
import { blankNote, cases, isClosed, solved, type Both } from "@/lib/vu-an";

/** Lối vào phòng điều tra ở trang Nhà */
export function CaseCard() {
  const { me, settings } = useApp(), c = cases[0], [n, setN] = useState<Both | null>(null);
  useEffect(() => { store.caseNotes(c.id).then((x) => setN({ D: x.a ?? blankNote(), L: x.b ?? blankNote() })).catch(() => {}); }, [c.id]);
  const done = n ? c.questions.filter((q) => solved(q, n)).length : 0, mine = n?.[me === "a" ? "D" : "L"], theirs = n?.[me === "a" ? "L" : "D"], other = nameOf(settings, me === "a" ? "b" : "a");
  const wait = n && c.questions.some((q) => !solved(q, n) && theirs!.picks[q.id] && !mine!.picks[q.id]);
  const say = !n ? "Vụ án cho hai thám tử" : isClosed(c, n) ? "Vụ án đã khép lại." : wait ? `${other} đang chờ manh mối của bạn.` : mine!.begun ? `Đã giải ${done} trên ${c.questions.length} câu hỏi.` : theirs!.begun ? `${other} đã tới làng Bạch Tùng, đang đợi bạn.` : "Vụ án cho hai thám tử, mỗi người giữ một nửa sự thật.";
  return (
    <Link className="card focus-link" href="/vu-an"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.500" cy="10.500" r="6.500" /><path d="m15.500 15.500 5.500 5.500M10.500 7v7M7.500 8.800l6 3.400M13.500 8.800l-6 3.400" /></svg><span><b>{c.title}</b><small>{say}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></Link>);
}
