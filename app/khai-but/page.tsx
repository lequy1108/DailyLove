"use client";
import { useCallback, useState, type CSSProperties, type FormEvent } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { Countdown, useNow } from "@/components/NewYear";
import { usePoll } from "@/components/TetCard";
import { store, errorText } from "@/lib/store";
import { tetSeason, type Couplet } from "@/lib/tet";
import { nameOf, type Slot } from "@/lib/types";

const IDEAS = ["Năm mới bình an, tình yêu bền chặt", "Đi đâu cũng được, miễn là có nhau", "Tiền vào như nước, giận nhau như không"];
/** Một vế đối treo dọc, mỗi chữ một dòng, chữ hiện dần như đang viết */
const Scroll = ({ body, who }: { body?: string; who: string }) => { const w = body?.trim().split(/\s+/) ?? []; return <figure className={body ? "ve-doi" : "ve-doi trong"}><div style={{ "--chu": Math.max(6, w.length) } as CSSProperties}>{body ? w.map((x, i) => <span key={i} style={{ animationDelay: `${i * 0.28}s` }}>{x}</span>) : <em>Đang chờ mực</em>}</div><figcaption>{who}</figcaption></figure>; };

export default function FirstWords() {
  const { me, settings, today } = useApp(), t = tetSeason(today), now = useNow(), open = now >= t.at, [list, load] = usePoll<Couplet[]>(useCallback(() => store.couplets(t.year), [t.year]), 30000), [body, setBody] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const of = (k: Slot) => list?.find((l) => l.author === k)?.body, mine = of(me), run = async (f: () => Promise<void>) => { setErr(""); setBusy(true); try { await f(); await load(); } catch (x) { setErr(errorText(x)); } setBusy(false); };
  return (
    <>
      <h1>Khai bút đầu xuân</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <section className="card stack doi"><div className="doi-treo"><Scroll body={of("a")} who={nameOf(settings, "a")} /><Scroll body={of("b")} who={nameOf(settings, "b")} /></div>
        {!open && <><h2>Mực đang mài</h2><p>Từ 0:00 mùng 1, mỗi đứa viết một câu đầu năm. Hai câu treo cạnh nhau thành đôi câu đối trước cửa nhà.</p><Countdown left={Math.ceil((t.at - now) / 1000)} /></>}
        {open && mine && <ConfirmButton className="text" title="Viết lại câu này?" text="Câu cũ sẽ được gỡ xuống để bạn viết câu mới." action="Viết lại" onConfirm={() => run(async () => { await store.removeCouplet(me, t.year); setBody(mine); })}>Viết lại câu của bạn</ConfirmButton>}
      </section>
      {open && list && !mine && <form className="card stack" onSubmit={(e: FormEvent) => { e.preventDefault(); if (body.trim()) run(async () => { await store.addCouplet(me, body.trim()); setBody(""); }); }}>
        <label>Câu đầu tiên của bạn trong năm {t.chi}<input value={body} onChange={(e) => setBody(e.target.value)} maxLength={60} required placeholder="Khoảng 6 tới 10 chữ là đẹp nhất" /></label>
        <div className="chips">{IDEAS.map((x) => <button key={x} type="button" aria-pressed={body === x} onClick={() => setBody(x)}>{x}</button>)}</div>
        <button className="btn" disabled={busy || !body.trim()}>Treo lên</button>
      </form>}
    </>);
}
