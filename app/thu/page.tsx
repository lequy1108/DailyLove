"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { DateField } from "@/components/DateField";
import { LetterDialog } from "@/components/Letter";
import { Select } from "@/components/Select";
import { store, errorText } from "@/lib/store";
import { showDate, showTime, upcoming } from "@/lib/dates";
import { nameOf, type Letter } from "@/lib/types";

const HOURS = Array.from({ length: 24 }, (_, h) => { const v = String(h).padStart(2, "0"); return { value: v, label: `${v}:00` }; });
const said = (l: Letter) => (l.replies ? `, ${l.replies} lời nhắn` : "");
const vn = (iso: string) => new Date(Date.parse(iso) + 7 * 36e5).toISOString();

export default function Letters() {
  const { me, settings, today } = useApp(), other = nameOf(settings, me === "a" ? "b" : "a");
  const days = upcoming(settings, today).filter((u) => u.who !== me).slice(0, 4);
  const [list, setList] = useState<Letter[] | null>(null), [err, setErr] = useState(""), [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const [id, setId] = useState<string>(), [body, setBody] = useState(""), [day, setDay] = useState(days[0]?.date ?? today), [hour, setHour] = useState("20");
  const [show, setShow] = useState<{ letter: Pick<Letter, "author" | "body" | "open_at"> & Partial<Letter>; preview?: boolean; quick?: boolean } | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const load = useCallback(() => store.letters().then(setList).catch((e) => setErr(errorText(e))), []);
  useEffect(() => { load(); }, [load]);
  const open_at = `${day}T${hour}:00:00+07:00`, past = Date.parse(open_at) <= Date.now();
  const clear = () => { setId(undefined); setBody(""); };
  const run = async (f: () => Promise<string>) => { setBusy(true); setErr(""); setMsg(""); try { setMsg(await f()); } catch (e) { setErr(errorText(e)); } await load(); setBusy(false); };
  const edit = (l: Letter) => { const t = vn(l.open_at); setId(l.id); setBody(l.body); setDay(t.slice(0, 10)); setHour(t.slice(11, 13)); setMsg(""); form.current?.scrollIntoView({ block: "center" }); };
  const sent = list?.filter((l) => l.author === me) ?? [], got = list?.filter((l) => l.author !== me) ?? [];
  return (
    <>
      <h1>Hộp thư</h1>
      <form ref={form} className="card stack" onSubmit={(e) => { e.preventDefault(); if (body.trim()) run(async () => { await store.saveLetter(me, { id, body: body.trim(), open_at }); clear(); return `Đã gói thư vào hộp quà, mở lúc ${showTime(open_at)}.`; }); }}>
        <label>{id ? "Sửa thư" : `Viết cho ${other}`}<textarea rows={9} maxLength={6000} required value={body} onChange={(e) => setBody(e.target.value)} placeholder="Noel đầu tiên của hai đứa mình…" /></label>
        <fieldset className="chips"><legend>Mở vào dịp nào?</legend>{days.map((u) => <button key={u.label} type="button" aria-pressed={day === u.date} onClick={() => setDay(u.date)}>{u.label}<small>{showDate(u.date).slice(0, 5)}</small></button>)}</fieldset>
        <div className="row"><DateField label="Ngày mở" required min={today} value={day} onChange={setDay} /><Select label="Giờ mở" options={HOURS} value={hour} onChange={setHour} /></div>
        <small>{past ? `Giờ này đã qua, nên ${other} sẽ thấy hộp quà ngay khi bạn gửi.` : `${other} sẽ không biết gì cho tới ${showTime(open_at)}. Lúc đó hộp quà hiện ở trang Nhà, và máy sẽ báo nếu đã bật thông báo.`}</small>
        <div className="actions"><button className="btn" disabled={busy || !body.trim()}>{id ? "Lưu thư" : "Gói vào hộp quà"}</button>
          <button type="button" className="btn soft" disabled={!body.trim()} onClick={() => setShow({ letter: { author: me, body: body.trim(), open_at }, preview: true })}>Xem thử</button>
          {id && <button type="button" className="btn soft" onClick={clear}>Thôi sửa</button>}</div>
        <p className="saved" role="status">{msg}</p>
      </form>
      {err && <p className="err" role="alert">{err}</p>}
      {got.length > 0 && <section><h2>Thư {other} gửi bạn</h2><ul className="mails">{got.map((l) => (
        <li key={l.id}><div><b>{l.read_at ? l.body.slice(0, 70) : "Một hộp quà chưa mở"}</b><small>{showTime(l.open_at)}{said(l)}</small></div><button type="button" className="btn soft" onClick={() => setShow({ letter: l, quick: !!l.read_at })}>{l.read_at ? "Đọc lại" : "Mở quà"}</button></li>))}</ul></section>}
      {sent.length > 0 && <section><h2>Thư bạn đã viết</h2><ul className="mails">{sent.map((l) => {
        const sealed = Date.parse(l.open_at) > Date.now();
        return <li key={l.id}><div><b>{l.body.slice(0, 70)}</b><small>{sealed ? `Đang gói, mở lúc ${showTime(l.open_at)}` : l.read_at ? `${other} đã đọc lúc ${showTime(l.read_at)}${said(l)}` : `Đã tới giờ, chờ ${other} mở`}</small></div>
          <div className="actions">{sealed ? <><button type="button" className="btn soft" onClick={() => edit(l)}>Sửa</button><ConfirmButton title="Bỏ lá thư này?" text={`${other} chưa biết gì về thư. Bỏ rồi thì không lấy lại được.`} action="Bỏ thư" onConfirm={() => run(async () => { await store.deleteLetter(l.id); if (id === l.id) clear(); return "Đã bỏ thư."; })}>Bỏ</ConfirmButton></>
            : <button type="button" className="btn soft" onClick={() => setShow({ letter: l, quick: true })}>Đọc lại</button>}</div></li>;
      })}</ul></section>}
      {show && <LetterDialog {...show} onClose={() => { setShow(null); load(); }} />}
    </>
  );
}
