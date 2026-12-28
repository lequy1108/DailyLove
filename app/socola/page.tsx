"use client";
import { useCallback, useRef, useState, type FormEvent } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { Choco, Wrapped } from "@/components/Choco";
import { useNow } from "@/components/NewYear";
import { usePoll } from "@/components/TetCard";
import { store, errorText } from "@/lib/store";
import { CELLS, LOOKS, valSeason, type Choco as Piece } from "@/lib/valentine";
import { shoot, ding } from "@/lib/scene";
import { nameOf } from "@/lib/types";

const IDEAS = ["Lần đầu gặp, mình đã nghĩ là…", "Điều mình thích nhất ở bạn là…", "Hôm đó mình chưa kịp nói là…", "Lần tới mình muốn cùng bạn…"];
const cells = Array.from({ length: CELLS }, (_, i) => i);

export default function ChocolateBox() {
  const { me, settings, today } = useApp(), v = valSeason(today), open = useNow() >= v.at, other = nameOf(settings, me === "a" ? "b" : "a"), [list, load] = usePoll<Piece[]>(useCallback(() => store.chocos(v.year), [v.year]), 30000);
  const [at, setAt] = useState<number | null>(null), [look, setLook] = useState(0), [body, setBody] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [lid, setLid] = useState(false), [read, setRead] = useState<string | null>(null), form = useRef<HTMLFormElement>(null);
  const theirs = list?.filter((k) => k.author !== me) ?? [], mine = list?.filter((k) => k.author === me) ?? [], eaten = theirs.filter((k) => k.eaten_at).length, up = lid || eaten > 0, note = theirs.find((k) => k.id === read), own = mine.find((k) => k.cell === at);
  const run = async (f: () => Promise<void>) => { setErr(""); setBusy(true); let ok = true; try { await f(); await load(); } catch (x) { ok = false; setErr(errorText(x)); } setBusy(false); return ok; };
  const pick = (i: number) => { setAt(at === i ? null : i); setBody(""); setLook(i % LOOKS.length); requestAnimationFrame(() => form.current?.querySelector("textarea")?.focus({ preventScroll: false })); };
  const make = async (e: FormEvent) => { e.preventDefault(); if (at === null || !body.trim()) return; if (await run(() => store.addChoco(me, at, look, body.trim()))) { setAt(null); setBody(""); ding(3); } };
  const burst = (el: Element) => { const r = el.getBoundingClientRect(); shoot({ k: "tim", x: r.left + r.width / 2, y: r.top + r.height * 0.3 }); };
  const bite = async (k: Piece, el: HTMLElement) => { if (busy) return; ding(k.cell); burst(el); setRead(k.id); if (!k.eaten_at) { const last = eaten === theirs.length - 1; await run(() => store.eatChoco(k.id)); if (last) for (let i = 0; i < 6; i++) setTimeout(() => shoot({ k: "hoa", x: innerWidth * (0.15 + 0.14 * i), y: innerHeight * (0.2 + 0.08 * (i % 2)), p: 1.1, s: "tim" }), i * 220); } };
  return (
    <>
      <h1>Hộp chocolate</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack">
        <h2>{other} tặng bạn</h2>
        {!list ? <p>Đang mang hộp ra…</p> : !theirs.length ? <p>{open ? `${other} chưa làm viên nào.` : `${other} chưa bỏ viên nào vào hộp. Còn thời gian mà.`}</p> : <>
          <div className={up && open ? "hop mo" : "hop"}>
            <ul className="khay">{cells.map((i) => { const k = theirs.find((x) => x.cell === i); return <li key={i}>{!k ? <i /> : !open || !up ? <Wrapped i={i} /> : <button type="button" className={`${k.eaten_at ? "vien roi" : "vien"}${read === k.id ? " dang" : ""}`} aria-pressed={read === k.id} aria-label={`${LOOKS[k.look ?? 0]}, ngăn ${i + 1}${k.eaten_at ? ", đã mở" : ""}`} onClick={(e) => bite(k, e.currentTarget)}><Choco look={k.look ?? 0} /></button>}</li>; })}</ul>
            {!(up && open) && <button type="button" className="nap-hop" disabled={!open} onClick={(e) => { ding(5); burst(e.currentTarget); setLid(true); }}><svg viewBox="0 0 300 300" aria-hidden="true"><path d="M150 0v300M0 150h300" stroke="#ffd9e2" strokeWidth="26" /><path d="M150 150C100 150 70 120 84 96s60 0 66 54c6-54 52-78 66-54s-16 54-66 54Z" fill="#fff0f3" stroke="#f3a9bb" strokeWidth="5" /><path d="M150 150 112 214l24-4 8 22 6-66 6 66 8-22 24 4Z" fill="#ffd9e2" /><circle cx="150" cy="150" r="17" fill="#fff" stroke="#f3a9bb" strokeWidth="5" /></svg><span>{open ? "Mở nắp" : "Mở lúc 0:00 ngày 14/2"}</span></button>}
          </div>
          {!open ? <p>Có {theirs.length} viên bên trong. Viên gì, viết gì thì máy cũng chưa cho biết.</p> : up && <div className="loi-nhan" role="status">{note?.body ? <p key={note.id}>{note.body}</p> : <p className="mo-ta">{eaten === theirs.length ? "Bạn đã mở hết hộp. Chạm lại từng viên để đọc." : "Chạm vào một viên để xem lời nhắn bên trong."}</p>}<small>Đã mở {eaten} trên {theirs.length} viên</small></div>}
        </>}
      </section>
      <section className="card stack">
        <h2>Bạn làm cho {other}</h2>
        {mine.length < CELLS && at === null && <p>{mine.length ? `Còn ${CELLS - mine.length} ngăn trống.` : "Chạm vào một ngăn trống, chọn hình viên kẹo rồi giấu một lời nhắn vào trong."}</p>}
        <div className="hop mo"><ul className="khay">{cells.map((i) => { const k = mine.find((x) => x.cell === i); return <li key={i}><button type="button" className={`${k ? "vien" : "vien trong"}${at === i ? " dang" : ""}`} aria-pressed={at === i} aria-label={k ? `${LOOKS[k.look ?? 0]}, ngăn ${i + 1}` : `Ngăn trống ${i + 1}`} onClick={() => pick(i)}>{k ? <Choco look={k.look ?? 0} /> : at === i ? <Choco look={look} /> : <svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 22v20M22 32h20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" /></svg>}</button></li>; })}</ul></div>
        {own ? <div className="loi-nhan"><p>{own.body}</p><small>{own.eaten_at ? `${other} đã mở viên này` : open ? `${other} chưa mở viên này` : "Đang giấu kín"}</small>{!open && <ConfirmButton className="text" title="Lấy viên này ra?" text="Lời nhắn trong viên sẽ mất, ngăn này lại trống." action="Lấy ra" onConfirm={async () => { await run(() => store.removeChoco(own.id)); setAt(null); }}>Lấy ra</ConfirmButton>}</div>
          : at !== null && <form ref={form} className="stack bao-goi" onSubmit={make}>
            <div className="kieu-keo" role="group" aria-label="Hình viên chocolate">{LOOKS.map((n, i) => <button key={n} type="button" aria-pressed={look === i} aria-label={n} title={n} onClick={() => setLook(i)}><Choco look={i} /></button>)}</div>
            <div className="chips">{IDEAS.map((x) => <button key={x} type="button" aria-pressed={body.startsWith(x.slice(0, -1))} onClick={() => { setBody(x.slice(0, -1) + " "); form.current?.querySelector("textarea")?.focus(); }}>{x}</button>)}</div>
            <label>Lời nhắn trong viên này<textarea rows={3} maxLength={160} value={body} onChange={(e) => setBody(e.target.value)} required /></label>
            <div className="actions"><button type="button" className="btn soft" onClick={() => setAt(null)}>Thôi</button><button className="btn" disabled={busy || !body.trim()}>Bỏ vào hộp</button></div>
          </form>}
      </section>
    </>);
}
