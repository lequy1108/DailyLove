"use client";
import { useCallback, useState, type FormEvent } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { useNow } from "@/components/NewYear";
import { usePoll } from "@/components/TetCard";
import { store, errorText } from "@/lib/store";
import { MAX_LUCKY, tetSeason, type Lucky } from "@/lib/tet";
import { shoot, ding } from "@/lib/scene";
import { nameOf } from "@/lib/types";

const IDEAS = ["Một buổi đấm lưng 30 phút", "Một ly trà sữa full topping", "Một ngày không được giận", "Nấu cho bạn một bữa", "Một điều bạn muốn, mình không cãi"];
const Bao = ({ chi }: { chi: string }) => <svg viewBox="0 0 120 164" aria-hidden="true"><rect x="3" y="3" width="114" height="158" rx="12" fill="#d92b1f" stroke="#ffd34e" strokeWidth="3" /><path d="M14 150V96q24-22 46-8t46-10v72Z" fill="#b81f15" /><path d="M20 140q10-34 34-40M36 144q6-24 26-32M100 140q-4-26-22-34" fill="none" stroke="#ffd34e" strokeWidth="2" opacity=".6" /><g className="nap"><path d="M3 15Q3 3 15 3H105Q117 3 117 15V30Q60 76 3 30Z" fill="#ef4335" stroke="#ffd34e" strokeWidth="3" /></g><circle cx="60" cy="58" r="21" fill="#ffd34e" /><circle cx="60" cy="58" r="16.500" fill="none" stroke="#c98a10" strokeWidth="1.500" /><text x="60" y="55" textAnchor="middle" fontSize="10.500" fontWeight="900" fill="#a5151a">{chi.split(" ")[0]}</text><text x="60" y="68" textAnchor="middle" fontSize="10.500" fontWeight="900" fill="#a5151a">{chi.split(" ")[1]}</text></svg>;

export default function LuckyMoney() {
  const { me, settings, today } = useApp(), t = tetSeason(today), open = useNow() >= t.at, other = nameOf(settings, me === "a" ? "b" : "a"), [list, load] = usePoll<Lucky[]>(useCallback(() => store.lucky(t.year), [t.year]), 30000);
  const [kind, setKind] = useState<"chuc" | "phieu">("chuc"), [body, setBody] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [mo, setMo] = useState("");
  const theirs = list?.filter((l) => l.author !== me) ?? [], mine = list?.filter((l) => l.author === me) ?? [];
  const run = async (f: () => Promise<void>) => { setErr(""); setBusy(true); try { await f(); await load(); } catch (x) { setErr(errorText(x)); } setBusy(false); };
  const send = (e: FormEvent) => { e.preventDefault(); if (body.trim()) run(async () => { await store.addLucky(me, kind, body.trim()); setBody(""); }); };
  const peel = async (l: Lucky, el: HTMLElement) => { if (!open || busy) return; if (!l.body) await load(); setMo(l.id); const r = el.getBoundingClientRect(); ding(5); shoot({ k: "dao", x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width }); await new Promise((ok) => setTimeout(ok, 750)); await run(() => store.markLucky(l.id, false)); setMo(""); };
  return (
    <>
      <h1>Lì xì năm {t.chi}</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack">
        <h2>{other} gửi bạn</h2>
        {!list ? <p>Đang mở ngăn kéo…</p> : !theirs.length ? <p>{other} chưa gói bao nào.</p> : <ul className="bao-list">{theirs.map((l, i) => l.opened_at && open ? (
          <li key={l.id} className={`bao-mo ${l.kind}${l.used_at ? " het" : ""}`}><small>{l.kind === "phieu" ? "Phiếu yêu" : "Lời chúc"}</small><p>{l.body}</p>{l.kind === "phieu" && (l.used_at ? <b>Đã dùng</b> : <ConfirmButton className="btn soft" title="Dùng phiếu này?" text={`Dùng xong thì phiếu bị gạch, ${other} cũng thấy.`} action="Dùng phiếu" onConfirm={() => run(() => store.markLucky(l.id, true))}>Dùng phiếu</ConfirmButton>)}</li>)
          : <li key={l.id}><button type="button" className={mo === l.id ? "bao mo" : "bao"} disabled={!open} aria-label={open ? `Bóc bao thứ ${i + 1}` : `Bao thứ ${i + 1}, chưa tới lúc bóc`} style={{ animationDelay: `${-i * 0.7}s` }} onClick={(e) => peel(l, e.currentTarget)}><Bao chi={t.chi} /></button></li>)}</ul>}
        {!open && theirs.length > 0 && <p>0:00 mùng 1 mới bóc được. Bên trong là gì thì máy cũng chưa cho biết.</p>}
      </section>
      <section className="card stack">
        <h2>Bạn gửi {other}</h2>
        {mine.length > 0 && <ul className="bao-minh">{mine.map((l) => <li key={l.id}><span><small>{l.kind === "phieu" ? "Phiếu yêu" : "Lời chúc"}{l.used_at ? ", đã dùng" : l.opened_at ? ", đã bóc" : ""}</small>{l.body}</span>{!open && <ConfirmButton className="text" title="Lấy lại bao này?" text="Bao này sẽ mất, bạn có thể gói bao khác." action="Lấy lại" onConfirm={() => run(() => store.removeLucky(l.id))}>Lấy lại</ConfirmButton>}</li>)}</ul>}
        {mine.length < MAX_LUCKY ? <form className="stack bao-goi" onSubmit={send}>
          <div className="seg" role="group" aria-label="Loại lì xì">{([["chuc", "Lời chúc"], ["phieu", "Phiếu yêu"]] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{n}</button>)}</div>
          {kind === "phieu" && <div className="chips">{IDEAS.map((x) => <button key={x} type="button" aria-pressed={body === x} onClick={() => setBody(x)}>{x}</button>)}</div>}
          <label>{kind === "phieu" ? "Phiếu này đổi được gì?" : "Lời chúc của bạn"}<textarea rows={3} maxLength={200} value={body} onChange={(e) => setBody(e.target.value)} required placeholder={kind === "phieu" ? "Một buổi…" : "Năm mới chúc em…"} /></label>
          <div className="actions"><small>Còn {MAX_LUCKY - mine.length} bao.</small><button className="btn" disabled={busy || !body.trim()}>Gói lì xì</button></div>
        </form> : <p>Bạn đã gói đủ {MAX_LUCKY} bao.</p>}
      </section>
    </>);
}
