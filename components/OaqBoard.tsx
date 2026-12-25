"use client";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { isQuan, own, play, replay, type Board, type Frame } from "@/lib/o-an-quan";
import { ding } from "@/lib/scene";

const spots = (() => { const l: number[][] = []; for (let i = 0; i < 18; i++) { const r = i ? 7 + 6.2 * Math.sqrt(i) : 0, a = i * 2.4; l.push([Math.cos(a) * r, Math.sin(a) * r]); } return l; })();
const COLOR = ["#f4efe4", "#c9b79c", "#8fa7a0", "#d98f6a", "#b9c3cc"];
const Stones = ({ n, big, seed }: { n: number; big?: boolean; seed: number }) => <svg viewBox={big || n > 9 ? "-36 -36 72 72" : "-26 -26 52 52"} aria-hidden="true">{big && <g><ellipse cy="2" rx="17" ry="20" fill="#7a5238" /><ellipse cx="-3" cy="-2" rx="13" ry="16" fill="#a9754e" /><ellipse cx="-7" cy="-9" rx="4" ry="6" fill="#d9ad84" /></g>}{spots.slice(0, Math.min(n, 18)).map(([x, y], i) => { const q = big ? 1.25 : 1, X = x * q + (big ? 4 : 0), Y = y * q + (big ? 12 : 0); return <g key={i}><circle cx={X} cy={Y + 1.5} r="6.200" fill="#0003" /><circle cx={X} cy={Y} r="6.200" fill={COLOR[(i + seed) % 5]} /><circle cx={X - 2} cy={Y - 2} r="1.800" fill="#fff" opacity=".6" /></g>; })}</svg>;

/** Bàn ô ăn quan. `seat` là phía ngồi gần mình (0: đi trước). Có nước mới thì tự rải lại từng quân cho xem. */
export function OaqBoard({ moves, seat, mine, names, onMove, busy }: { moves: number[]; seat: 0 | 1; mine: boolean; names: [string, string]; onMove(mv: number): void; busy: boolean }) {
  const [f, setF] = useState<Frame>(() => ({ b: replay(moves), at: -1, hand: 0 })), [pick, setPick] = useState(-1), seen = useRef(moves.length), [run, setRun] = useState(false), [note, setNote] = useState("");
  const key = moves.join();
  useEffect(() => {
    const all = key ? key.split(",").map(Number) : [], fresh = all.length - seen.current; seen.current = all.length; setPick(-1);
    if (fresh !== 1) { setF({ b: replay(all), at: -1, hand: 0 }); setRun(false); setNote(""); return; }
    const l = play(replay(all.slice(0, -1)), all[all.length - 1]), gap = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Math.min(300, Math.max(70, 9000 / l.length)); let i = 0, id = 0, stop = false; setRun(true); setNote("");
    const step = () => { if (stop) return; const x = l[i++]; setF(x); if (x.ate) ding(5); else if (x.at >= 0 && gap) ding(x.at % 4); if (x.note) setNote(x.note); if (i < l.length) id = window.setTimeout(step, x.ate ? gap + 420 : gap); else setRun(false); }; step();
    return () => { stop = true; clearTimeout(id); setRun(false); };
  }, [key]);
  const b: Board = f.b, me = own(seat), can = mine && !run && !busy && !b.over && b.turn === seat, far = own(seat ? 0 : 1), left = seat ? 6 : 0, right = seat ? 0 : 6;
  // nhìn từ phía mình: hàng gần xếp trái sang phải, hàng xa xếp ngược lại
  const cell = (i: number, area: string) => { const q = isQuan(i), usable = can && me.includes(i) && b.dan[i] > 0, big = q && b.quan[i / 6], label = `${q ? "Ô quan" : me.includes(i) ? "Ô của mình" : "Ô bên kia"}, ${b.dan[i]} dân${big ? " và 1 quan" : ""}`;
    const cls = `o${q ? " quan" : ""}${f.at === i ? (f.ate ? " an" : " cham-toi") : ""}${pick === i ? " chon" : ""}`, body = <><Stones n={b.dan[i]} big={big} seed={i} /><b>{b.dan[i] + (big ? 10 : 0) || ""}</b></>;
    return me.includes(i) ? <button key={i} type="button" className={cls} style={{ gridArea: area } as CSSProperties} disabled={!usable} aria-label={label} aria-pressed={pick === i} onClick={() => setPick(pick === i ? -1 : i)}>{body}</button> : <div key={i} className={cls} style={{ gridArea: area } as CSSProperties} role="img" aria-label={label}>{body}</div>; };
  const score = (s: 0 | 1) => <div className={b.turn === s && !b.over ? "oaq-diem toi" : "oaq-diem"}><span>{names[s]}</span><b>{b.cap[s]}</b></div>;
  return (
    <div className="oaq">
      <div className="oaq-lenh" role="status">{pick >= 0 && can ? <><button type="button" className="btn" onClick={() => onMove(pick * 2 + 1)}>← Rải sang trái</button><button type="button" className="btn" onClick={() => onMove(pick * 2)}>Rải sang phải →</button></>
        : <p>{b.over && !run ? (b.cap[0] === b.cap[1] ? "Hòa rồi, đúng là trời sinh một cặp!" : `${names[b.cap[0] > b.cap[1] ? 0 : 1]} thắng ${Math.max(...b.cap)} trên ${Math.min(...b.cap)}!`) : run ? (f.ate ? `Ăn ${f.ate} điểm!` : f.hand ? `Đang rải, còn ${f.hand} quân` : note || " ") : <>{note && `${note} `}{can ? "Tới lượt bạn. Chọn một ô ở hàng dưới." : `Đang chờ ${names[b.turn]} đi.`}</>}</p>}</div>
      {score(seat ? 0 : 1)}
      <div className="ban-oaq">{cell(left, "1/1/3/2")}{far.map((i, k) => cell(i, `1/${6 - k}/2/${7 - k}`))}{me.map((i, k) => cell(i, `2/${k + 2}/3/${k + 3}`))}{cell(right, "1/7/3/8")}</div>
      {score(seat)}
    </div>);
}
