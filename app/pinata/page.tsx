"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/components/Shell";
import { Closed } from "@/components/BdayCard";
import { useParty } from "@/components/BdayShow";
import { useNow } from "@/components/NewYear";
import { store, errorText } from "@/lib/store";
import { birthday } from "@/lib/dates";
import { HITS, MINE_HITS, bdayAt, candies } from "@/lib/sinh-nhat";
import { boom, ding, shoot } from "@/lib/scene";
import { nameOf } from "@/lib/types";

const COL = ["#ff7d9c", "#ffd34e", "#5cc4e8", "#8fd18a", "#b79ae6"], frills = (d: string, i: number) => <path key={i} d={d} fill={COL[i % 5]} />;
/** Chú lừa giấy, nứt dần theo số cú đập */
const Donkey = ({ crack }: { crack: number }) => <g>{[0, 1, 2, 3, 4].map((i) => frills(`M${-62 + i * 25} ${-26}h26v56h-26Z`, i))}<path d="M-62-26q-6 28 0 56M63-26" fill="none" stroke="#0002" strokeWidth="2" />{[-50, -28, 26, 48].map((x, i) => <g key={x}>{[0, 1, 2].map((k) => frills(`M${x - 9} ${28 + k * 15}h18v16h-18Z`, i + k))}<path d={`M${x - 10} 72h20v8h-20Z`} fill="#5a3426" /></g>)}{[0, 1, 2].map((i) => frills(`M${40 + i * 7} ${-30 - i * 17}h30l4 19h-30Z`, i + 3))}<path d="M52-104h34q24 6 26 22 0 12-14 12H58Z" fill="#ff9d4a" /><path d="M94-90q16 2 18 10 0 10-14 10h-6Z" fill="#ffe3c0" /><circle cx="78" cy="-88" r="4.500" fill="#2a1d18" /><circle cx="105" cy="-80" r="2" fill="#5a3426" /><path d="M98-73q5 3 9-1" fill="none" stroke="#5a3426" strokeWidth="2" strokeLinecap="round" /><path d="M54-102 46-132 66-108ZM70-104 72-134 84-106Z" fill="#ff9d4a" /><path d="M48-100q-14 18-8 60 10-10 6-22 12-6 6-18 10-8-4-20Z" fill="#8f4a9c" /><path d="M-62-22q-22 6-20 38 10-2 14-12 6-10 8-16Z" fill="#8f4a9c" /><path d="M-62-12H63M-62 4H63M-62 18H63" stroke="#fff6" strokeWidth="3" strokeDasharray="5 4" />
  {crack > 0 && <path d="M-6-26 2-12-8-2 4 8" fill="none" stroke="#4a2c22" strokeWidth="4" strokeLinejoin="round" />}{crack > 1 && <path d="M30-26 22-10 34 4 24 18 32 30M-40 30-34 14-44 2" fill="none" stroke="#4a2c22" strokeWidth="4" strokeLinejoin="round" />}{crack > 2 && <path d="M-16-26-8 0-20 14-10 30ZM8 8 18 0 16 22Z" fill="#4a2c22" />}</g>;
const Sweet = ({ i }: { i: number }) => <svg viewBox="0 0 40 24" aria-hidden="true"><path d="M11 12 1 3v18ZM29 12 39 3v18Z" fill={COL[i % 5]} /><circle cx="20" cy="12" r="10" fill={COL[i % 5]} /><path d="M14 5q5 7 0 14M26 5q-5 7 0 14" fill="none" stroke="#fff9" strokeWidth="2" /></svg>;

export default function PinataPage() {
  const { me, settings: s, today } = useApp(), b = birthday(s, today), now = useNow(), [party, load] = useParty(b, 4000), open = !!b && now >= bdayAt(b), other = nameOf(s, me === "a" ? "b" : "a");
  const [extra, setExtra] = useState(0), [err, setErr] = useState(""), wait = useRef(0), busy = useRef(false), swing = useRef<SVGGElement>(null), stick = useRef<SVGGElement>(null), last = useRef(0), was = useRef<number | null>(null), who = b?.who;
  const p = party?.pinata ?? { a: 0, b: 0 }, mine = Math.min(MINE_HITS, p[me] + extra), total = Math.min(HITS, p.a + p.b + extra), broken = p.a + p.b >= HITS || total >= HITS;
  const flush = useCallback(async () => { if (busy.current || !wait.current || !who) return; busy.current = true; const n = Math.min(20, wait.current); try { await store.hitPinata(me, who, n); wait.current -= n; await load(); setExtra(wait.current); setErr(""); } catch (x) { wait.current = 0; setExtra(0); setErr(errorText(x)); } busy.current = false; }, [me, who, load]);
  useEffect(() => { const id = setInterval(flush, 900); return () => { clearInterval(id); flush(); }; }, [flush]);
  // vỡ ngay trước mắt thì kẹo bắn tung tóe
  useEffect(() => { if (!party) return; const t = party.pinata.a + party.pinata.b; if (was.current !== null && was.current < HITS && t >= HITS) { boom(1); for (let i = 0; i < 8; i++) setTimeout(() => shoot({ k: "hoa", x: innerWidth * (0.15 + Math.random() * 0.7), y: innerHeight * (0.15 + Math.random() * 0.3), p: 1.1, s: i % 3 ? undefined : "tim" }), i * 180); } was.current = t; }, [party]);
  const hit = () => {
    const t = performance.now(); if (!open || broken || mine >= MINE_HITS || t - last.current < 110) return; last.current = t; wait.current++; setExtra(wait.current); ding(Math.floor(Math.random() * 4));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { const m = wait.current % 2 ? 1 : -1; swing.current?.animate([0, 15 * m, -9 * m, 4 * m, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 700, easing: "ease-out" }); stick.current?.animate([{ transform: "rotate(0)" }, { transform: "rotate(-52deg)", offset: 0.35 }, { transform: "rotate(0)" }], { duration: 230 }); }
  };
  if (!b || !open) return <><h1>Đập piñata</h1><Closed b={b} me={me} /></>;
  const c = candies(b.who, b.year), my = me === b.who ? c.star : c.guest, theirs = me === b.who ? c.guest : c.star;
  return (
    <>
      <h1>Đập piñata</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack pinata">
        {!broken ? <button type="button" className="san-dap" onPointerDown={hit} onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); hit(); } }} aria-label={`Đập piñata. Đã đập ${total} trên ${HITS} cú`}><svg viewBox="0 0 400 330" aria-hidden="true"><path d="M20 14H380" stroke="#c98a4a" strokeWidth="10" strokeLinecap="round" /><g ref={swing} style={{ transformOrigin: "200px 14px" }}><path d="M200 14V160" stroke="#f0dcaa" strokeWidth="4" /><g transform="translate(196 186)"><Donkey crack={total >= 85 ? 3 : total >= 60 ? 2 : total >= 30 ? 1 : 0} /></g></g><g ref={stick} style={{ transformOrigin: "372px 318px" }}><path d="M372 318 330 214" stroke="#e8483f" strokeWidth="13" strokeLinecap="round" /><path d="M364 300l8-3M356 280l9-4M348 260l8-3M340 240l9-4" stroke="#fff" strokeWidth="5" /></g></svg></button>
          : <div className="keo-roi" aria-hidden="true">{Array.from({ length: 16 }, (_, i) => <i key={i} style={{ left: `${(i * 61) % 94}%`, animationDelay: `${(i * 0.13) % 1.1}s`, rotate: `${(i * 47) % 90 - 45}deg` }}><Sweet i={i} /></i>)}</div>}
        <div className="chin"><small>{broken ? "Vỡ rồi!" : `${total} trên ${HITS} cú`}</small><div><i style={{ width: `${total}%` }} /></div><small>Bạn {mine} cú, {other} {p[me === "a" ? "b" : "a"]} cú</small></div>
        {!broken && <p>{mine >= MINE_HITS ? `Bạn đập đủ ${MINE_HITS} cú rồi, phần còn lại để ${other}.` : `Chạm liên tục để đập. Mỗi người tối đa ${MINE_HITS} cú, nên phải có cả hai mới vỡ.`}</p>}
      </section>
      {broken && <><section className="card stack"><h2>Kẹo của bạn</h2><ul className="keo-list">{my.map((x, i) => <li key={x}><Sweet i={i} />{x}</li>)}</ul></section><section className="card stack"><h2>Kẹo của {other}</h2><ul className="keo-list">{theirs.map((x, i) => <li key={x}><Sweet i={i + 2} />{x}</li>)}</ul></section></>}
    </>);
}
