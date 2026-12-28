"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/components/Shell";
import { usePoll } from "@/components/TetCard";
import { store, errorText } from "@/lib/store";
import { ROUND, startCupid, times, type State } from "@/lib/cupid";
import { valSeason, type Best } from "@/lib/valentine";
import { nameOf } from "@/lib/types";

const H = ({ c, crack }: { c: string; crack?: boolean }) => <svg viewBox="-13 -13 26 26" aria-hidden="true"><path d="M0 9.500C-13.500-1-10-10.500-4-10.500-1.200-10.500 0-8 0-7 0-8 1.200-10.500 4-10.500 10-10.500 13.500-1 0 9.500Z" fill={c} />{crack && <path d="M.5-7.500-2.400-3 2-.5-1.400 3.400 0 8.400" fill="none" stroke="#e9dff0" strokeWidth="1.500" />}</svg>;

export default function CupidGame() {
  const { me, settings, today } = useApp(), { year } = valSeason(today), other = nameOf(settings, me === "a" ? "b" : "a"), [bests, load] = usePoll<Best[]>(useCallback(() => store.bests(year), [year]), 30000);
  const cv = useRef<HTMLCanvasElement>(null), [round, setRound] = useState(0), [s, setS] = useState<State>({ score: 0, left: ROUND, combo: 0 }), [end, setEnd] = useState<{ score: number; run: number; old: number } | null>(null), [err, setErr] = useState("");
  const best = (who: "me" | "them") => bests?.find((b) => (b.author === me) === (who === "me"))?.best ?? 0, my = best("me"), their = best("them"), mine = useRef(0); mine.current = my;
  const names = `${settings.nameA}|${settings.nameB}`;
  useEffect(() => {
    if (!round || !cv.current) return; cv.current.focus({ preventScroll: true }); cv.current.scrollIntoView({ block: "center" });
    const [a, b] = names.split("|"); return startCupid(cv.current, [a, b], setS, async (score, run) => { setEnd({ score, run, old: mine.current }); setErr(""); if (score > mine.current) try { await store.saveBest(me, score); await load(); } catch (x) { setErr(errorText(x)); } });
  }, [round, names, me, load]);
  const play = () => { setEnd(null); setS({ score: 0, left: ROUND, combo: 0 }); setRound((n) => n + 1); }, on = round > 0 && !end;
  return (
    <>
      <h1>Cupid bắn tim</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack cupid">
        <div className="cupid-tren" aria-live="off"><span><small>Điểm</small><b>{s.score}</b></span><span className={on && s.left <= 10 ? "gap-roi" : undefined}><small>Còn</small><b>{s.left} giây</b></span><span><small>Chuỗi</small><b>{s.combo}{times(s.combo) > 1 && <em>x{times(s.combo)}</em>}</b></span></div>
        <div className="cupid-san"><canvas ref={cv} tabIndex={0} aria-label="Sân bắn tim. Mũi tên trái phải để ngắm, phím cách để bắn." />
          {!on && <div className="cupid-bang">{end ? <><h2>{end.score} điểm</h2><p>{end.score > end.old && end.score > their ? their ? `Kỷ lục mới, vượt cả ${other}!` : "Kỷ lục mới của bạn!" : end.score > end.old ? `Kỷ lục mới của bạn! Còn ${their - end.score + 1} điểm nữa là vượt ${other}.` : `Kỷ lục của bạn vẫn là ${end.old} điểm.`}</p>{end.run > 2 && <p>Chuỗi dài nhất: {end.run} trái tim.</p>}<button type="button" className="btn" onClick={play}>Chơi lại</button></>
            : <><p>Kéo ngược về sau rồi thả để bắn, hoặc chạm thẳng vào trái tim.</p><button type="button" className="btn" onClick={play}>Bắt đầu</button></>}</div>}</div>
        <ul className="cupid-diem"><li><H c="#ff5f8a" />10</li><li><H c="#ffc02e" />30</li><li><H c="#ff6b92" /><H c="#e8336d" />50</li><li><H c="#75627f" crack />trừ 20</li></ul>
        <p>Trúng liên tiếp 3, 7, 12 trái thì điểm nhân 2, 3, 4. Bắn trượt là đứt chuỗi.</p>
      </section>
      <section className="card stack"><h2>Kỷ lục năm nay</h2><ol className="cupid-ky">{([[nameOf(settings, me), my], [other, their]] as [string, number][]).sort((p, q) => q[1] - p[1]).map(([n, b], i) => <li key={n} className={i === 0 && b > 0 && my !== their ? "nhat" : undefined}><span>{n}</span><b>{b ? `${b} điểm` : "Chưa chơi"}</b></li>)}</ol></section>
    </>);
}
