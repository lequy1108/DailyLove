"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Actor, type Who } from "./Actors";
import { SetArt } from "./Sets";
import { PropArt } from "./Props";
import type { Role } from "@/lib/vu-an";

type Beat = { who: Who | "N"; text: string; prop: string; set: string; shake: boolean; duo: Role[]; npc: Who | "" };
export type Reel = { title: string; play: string; at: string; lead?: Role; host?: string; done(skipped?: boolean): void };
export const CAST: Record<Exclude<Who, "D" | "L">, string> = { W: "Bác sĩ Weiss", M: "Bà Marta", B: "Mục sư Brandt", E: "Ông Eisner", V: "Ông Veltz", A: "Bà cụ Agna" };

/** Đọc kịch bản thành từng nhịp, tính sẵn ai đang có mặt trong khung hình */
export function beats(r: Pick<Reel, "play" | "at" | "lead" | "host">, name: (r: Role) => string): Beat[] {
  let prop = "", set = r.at, duo: Role[] = r.lead ? [r.lead] : [], npc = (r.host ?? "") as Who | "";
  return r.play.split("\n").map((l) => {
    const m = l.match(/^([NDLWMBEVA])(~?)(?:\[(.+?)\])?(?:@([\w-]+))?: (.+)$/)!, who = m[1] as Beat["who"];
    if (m[4] && m[4] !== set) { set = m[4]; npc = ""; } if (m[3]) prop = m[3] === "-" ? "" : m[3];
    if (who === "D" || who === "L") duo = [...duo.filter((x) => x !== who), who]; else if (who !== "N" && prop !== "thu") npc = who;
    return { who, text: m[5].replace(/\{([DL])\}/g, (_, x: Role) => name(x)), prop, set, shake: !!m[2], duo, npc };
  });
}

export function Film({ reel, name }: { reel: Reel; name(r: Role): string }) {
  const box = useRef<HTMLDialogElement>(null), list = useMemo(() => beats(reel, name), [reel, name]);
  const [i, setI] = useState(0), [n, setN] = useState(0), [auto, setAuto] = useState(false), still = useRef(false), skip = useRef(false), b = list[Math.min(i, list.length - 1)], full = n >= b.text.length;
  const end = useCallback((skipped = false) => reel.done(skipped), [reel]); // hộp thoại tự đóng khi gỡ khỏi trang, nên cảnh nối tiếp không bị nháy
  useEffect(() => { still.current = matchMedia("(prefers-reduced-motion: reduce)").matches; const d = box.current!; d.showModal(); return () => d.close(); }, []);
  useEffect(() => { setI(0); setN(0); }, [reel]);
  // chữ hiện dần, dừng lâu hơn ở dấu câu
  useEffect(() => {
    if (still.current) { setN(b.text.length); return; }
    skip.current = false; let k = 0, id = 0; const go = () => { if (skip.current) return; k++; setN(k); if (k < b.text.length) id = window.setTimeout(go, /[.!?…]/.test(b.text[k - 1]) ? 210 : /[,:]/.test(b.text[k - 1]) ? 95 : 21); };
    id = window.setTimeout(go, 120); return () => clearTimeout(id);
  }, [b]);
  const next = useCallback(() => { if (n < b.text.length) { skip.current = true; setN(b.text.length); } else if (i < list.length - 1) { setI(i + 1); setN(0); } else end(); }, [n, b, i, list.length, end]);
  const back = () => { if (i) { setI(i - 1); setN(0); } };
  useEffect(() => { if (!auto || !full) return; const id = setTimeout(next, 900 + b.text.length * 22); return () => clearTimeout(id); }, [auto, full, next, b]);
  const shown = full ? b.text.length : n, voice = b.prop === "thu" && b.who === "V";
  const label = b.who === "N" ? "" : voice ? "Thư của ông Veltz" : b.who === "D" || b.who === "L" ? name(b.who) : CAST[b.who];
  const cast: { who: Who; spot: string }[] = [...(["D", "L"] as Role[]).filter((r) => b.duo.includes(r)).map((r) => ({ who: r as Who, spot: b.npc && b.duo.length > 1 && b.duo[b.duo.length - 1] !== r ? `${r} behind` : r })), ...(b.npc ? [{ who: b.npc, spot: "npc" }] : [])];
  return (
    <dialog ref={box} className="film" aria-label={reel.title} onCancel={(e) => { e.preventDefault(); end(true); }} onKeyDown={(e) => { if (e.key === "ArrowRight" || ([" ", "Enter"].includes(e.key) && !(e.target as HTMLElement).closest("button"))) { e.preventDefault(); next(); } if (e.key === "ArrowLeft") back(); }}>
      <header><b>{reel.title}</b><button type="button" onClick={() => setAuto(!auto)} aria-pressed={auto}>Tự chạy</button><button type="button" onClick={() => end(true)}>Bỏ qua</button></header>
      <div className={`screen${b.npc ? " trio" : ""}${b.prop ? " close" : ""}${b.shake ? ` rung${i % 2}` : ""}`} onClick={next}>
        <div key={b.set} className="set"><div className={`lens c${b.who === "N" ? 0 : b.npc && b.who === b.npc ? 2 : 1}`}><SetArt id={b.set} /></div></div>
        {cast.map(({ who, spot }) => <div key={spot === "npc" ? `npc${who}` : who} className={`actor ${spot}${b.who === who && !voice ? " on" : b.who === "N" ? "" : " dim"}`}><Actor who={who} talk={b.who === who && !full} wow={b.shake && b.who === who} /></div>)}
        {b.prop && <div key={b.prop} className="prop"><PropArt id={b.prop} /></div>}
      </div>
      <div className={`say${b.who === "N" ? " told" : ""}`} onClick={next}>
        {label && <b className={`tag t${b.who}`}>{label}</b>}
        <p aria-hidden="true">{b.text.slice(0, shown)}<span>{b.text.slice(shown)}</span></p><p className="sr" aria-live="polite">{label ? `${label}: ` : ""}{b.text}</p>
        <footer><button type="button" onClick={(e) => { e.stopPropagation(); back(); }} disabled={!i}>Lùi</button><small>{i + 1} / {list.length}</small><button type="button" className="go" autoFocus onClick={(e) => { e.stopPropagation(); next(); }}>{!full ? "Hiện hết" : i < list.length - 1 ? "Tiếp" : "Xong"}</button></footer>
      </div>
    </dialog>
  );
}
