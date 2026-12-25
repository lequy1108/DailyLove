"use client";
import { useCallback, useState } from "react";
import { useApp } from "@/components/Shell";
import { Countdown, useNow } from "@/components/NewYear";
import { PotFire } from "@/components/Que";
import { usePoll } from "@/components/TetCard";
import { store, errorText } from "@/lib/store";
import { HOUR, MINE, NEED, pot, tetSeason, type Wood } from "@/lib/tet";
import { ding, shoot } from "@/lib/scene";
import { nameOf } from "@/lib/types";

const span = (ms: number) => { const m = Math.max(0, Math.ceil(ms / 6e4)), h = Math.floor(m / 60); return h ? `${h} giờ${m % 60 ? ` ${m % 60} phút` : ""}` : `${m} phút`; };

export default function RiceCake() {
  const { me, settings, today } = useApp(), t = tetSeason(today), now = useNow(), them = me === "a" ? "b" : "a", other = nameOf(settings, them), [list, load] = usePoll<Wood[]>(useCallback(() => store.wood(t.year), [t.year]), 15000);
  const [busy, setBusy] = useState(false), [err, setErr] = useState(""), p = pot(list ?? [], now, t.at), from = t.at - 72 * HOUR, before = now < from, after = now >= t.at, pct = Math.min(100, Math.floor((p.burnt / (NEED * HOUR)) * 100)), dark = !p.lit && !p.done;
  const add = async (el: HTMLElement) => { setErr(""); setBusy(true); try { await store.addWood(me); await load(); ding(1); const r = el.closest("section")!.querySelector("svg")!.getBoundingClientRect(); shoot({ k: "lua", x: r.left + r.width / 2, y: r.top + r.height * 0.8 }); } catch (x) { setErr(errorText(x)); } setBusy(false); };
  const end = !list?.length ? ["Năm nay bếp chưa đỏ lửa", "Thôi ra chợ mua bánh, sang năm hai đứa nấu bù nhé."] : pct >= 100 ? ["Bánh rền, vuông vức, thơm nức", `${nameOf(settings, "a")} thêm ${p.share.a} thanh củi, ${nameOf(settings, "b")} thêm ${p.share.b} thanh. Cắt bánh thôi!`] : pct >= 75 ? ["Bánh chín tới, hơi chắc", "Rán lên là ngon tuyệt."] : pct >= 40 ? ["Bánh còn sượng ở giữa", "Ăn phần viền trước, phần giữa đem luộc lại."] : ["Gạo vẫn là gạo", "Lửa cháy ít quá. Nhưng mà vui."];
  return (
    <>
      <h1>Nồi bánh chưng</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack noi">
        <div className={p.lit ? "bep do" : "bep"}><svg viewBox="-120 -190 240 200" aria-hidden="true">{p.done || (after && list?.length) ? <g transform="translate(0 0)">{[[-62, 0], [4, 0], [-29, -60]].map(([x, y]) => <g key={x} transform={`translate(${x} ${y}) scale(1.08)`}><rect y="-54" width="56" height="54" rx="7" fill="#3f8a4a" /><path d="M0-27h56M28-54V0" stroke="#ffe9a8" strokeWidth="4" /><path d="M5-48 23-32M51-48 33-32M5-6l18-16M51-6 33-22" stroke="#2f6e3a" strokeWidth="3" strokeLinecap="round" /></g>)}{p.done && !after && <g className="smoke">{[0, 1, 2].map((i) => <circle key={i} cx={-20 + i * 20} cy="-124" r="9" style={{ animationDelay: `${-i * 1.6}s` }} />)}</g>}</g> : <g transform="scale(1.45)"><PotFire lit={p.lit} /></g>}</svg></div>
        {before ? <><h2>Bếp đã xếp, chờ ngày nổi lửa</h2><p>Bánh cần {NEED} giờ lửa. Mỗi thanh củi cháy 1 giờ, mỗi đứa chỉ giữ được {MINE} thanh trong bếp, nên phải có cả hai cùng canh. Bếp mở từ 0:00 ngày thứ ba trước Tết.</p><Countdown left={Math.ceil((from - now) / 1000)} /></>
          : after ? <><h2>{end[0]}</h2><p>{end[1]}</p></>
          : <>
            <h2>{p.done ? "Bánh chín rồi, vớt ra ép thôi!" : p.lit ? `Lửa đang đỏ, còn ${span(p.end - now)}` : list?.length ? "Lửa tắt mất rồi" : "Nhóm bếp đi thôi"}</h2>
            <div className="chin"><div role="progressbar" aria-label="Độ chín của bánh" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}><i style={{ width: `${pct}%` }} /></div><small>Đã nấu {span(p.burnt)} trên {NEED} giờ</small></div>
            {!p.done && <><ul className="cui" aria-label="Củi còn trong bếp">{(["a", "b"] as const).flatMap((k) => Array.from({ length: MINE }, (_, i) => <li key={`${k}${i}`} className={i < p.left[k] ? k : ""} />))}</ul>
              <p>{p.full ? "Đủ củi rồi, chỉ còn chờ bánh chín." : p.left[me] >= MINE ? `Phần củi của bạn đã đầy. Nhắn ${other} thêm củi đi.` : dark && list?.length ? "Bánh không hỏng, chỉ ngừng chín thôi. Thêm củi là nấu tiếp." : `Bạn còn chỗ cho ${MINE - p.left[me]} thanh, ${other} còn ${MINE - p.left[them]} thanh.`}</p>
              {!p.full && <button type="button" className="btn" disabled={busy || !list || p.left[me] >= MINE} onClick={(e) => add(e.currentTarget)}>{list?.length ? "Thêm một thanh củi" : "Nhóm lửa"}</button>}</>}
          </>}
      </section>
      {!!list?.length && <p>{nameOf(settings, "a")} đã thêm {p.share.a} thanh, {nameOf(settings, "b")} đã thêm {p.share.b} thanh.</p>}
    </>);
}
