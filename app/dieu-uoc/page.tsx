"use client";
import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { LanternArt, place, useWishes } from "@/components/SkyLanterns";
import { MAX_WISH, midnight, newYear, tell } from "@/lib/nam-moi";
import { store, errorText } from "@/lib/store";
import { nameOf } from "@/lib/types";

export default function Wishes() {
  const { me, settings, today } = useApp(), year = newYear(today), list = useWishes(year), other = nameOf(settings, me === "a" ? "b" : "a");
  const [open, setOpen] = useState(() => Date.now() >= midnight(year)), [body, setBody] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [pick, setPick] = useState("");
  useEffect(() => { const left = midnight(year) - Date.now(); if (left <= 0) { setOpen(true); return; } if (left > 864e5) return; const id = setTimeout(() => { setOpen(true); tell("den"); }, left + 900); return () => clearTimeout(id); }, [year]);
  const mine = list?.filter((w) => w.author === me) ?? [], theirs = list?.filter((w) => w.author !== me) ?? [], shown = list?.find((w) => w.id === pick), who = (a: string) => (a === me ? "bạn" : other);
  const send = async (e: FormEvent) => { e.preventDefault(); if (!body.trim()) return; setBusy(true); setErr(""); try { await store.addWish(me, body.trim()); setBody(""); tell("den"); scrollTo({ top: 0, behavior: "smooth" }); } catch (x) { setErr(errorText(x)); } setBusy(false); };
  const back = async (id: string) => { setErr(""); try { await store.removeWish(id); setPick(""); tell("den"); } catch (x) { setErr(errorText(x)); } };
  return (
    <>
      <h1>Đèn trời điều ước</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack">
        <div className="bau-troi">{list?.map((w, i) => { const p = place(w.id, i); return <button key={w.id} type="button" aria-label={`Đèn của ${who(w.author)}`} aria-pressed={pick === w.id} onClick={() => setPick(pick === w.id ? "" : w.id)} style={{ left: `${p.x}%`, top: `${8 + p.y * 48}%`, "--s": p.s, "--k": `${-p.k}s` } as CSSProperties}><LanternArt who={w.author} /></button>; })}
          {list && !list.length && <p>Trời chưa có chiếc đèn nào.</p>}</div>
        <div role="status" className="loi-uoc">{shown ? <><small>Điều ước của {who(shown.author)}</small><p>{shown.body ?? `Đang được giữ kín tới 0:00 ngày 1/1/${year}.`}</p></>
          : <p>{!list?.length ? "Viết điều ước đầu tiên ở bên dưới nhé." : open ? "Chạm vào từng chiếc đèn để đọc điều ước." : `Trên trời có ${mine.length} đèn của bạn và ${theirs.length} đèn của ${other}. Lời ước chỉ mở lúc 0:00 ngày 1/1/${year}.`}</p>}
          {shown && shown.author === me && !open && <ConfirmButton className="text" title="Lấy lại chiếc đèn này?" text="Lời ước này sẽ mất, bạn có thể viết lại và thả đèn mới." action="Lấy lại" onConfirm={() => back(shown.id)}>Lấy lại đèn này</ConfirmButton>}</div>
      </section>
      {list && (mine.length < MAX_WISH ? (
        <form className="card stack" onSubmit={send}>
          <label>Điều ước của bạn cho năm {year}<textarea value={body} onChange={(e) => setBody(e.target.value)} maxLength={300} rows={4} placeholder="Mình ước…" required /></label>
          <div className="actions"><small>{open ? `${other} sẽ đọc được ngay.` : `${other} chỉ biết bạn đã thả đèn, chưa đọc được lời ước.`} Còn {MAX_WISH - mine.length} đèn.</small><button className="btn" disabled={busy || !body.trim()}>{busy ? "Đang thả…" : "Thả đèn"}</button></div>
        </form>) : <p>Bạn đã thả đủ {MAX_WISH} đèn cho năm {year}.</p>)}
    </>);
}
