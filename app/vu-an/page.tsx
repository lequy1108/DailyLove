"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/components/Shell";
import { CaseMap } from "@/components/CaseMap";
import { Select } from "@/components/Select";
import { store, errorText } from "@/lib/store";
import { music } from "@/lib/music";
import { windOn } from "@/lib/gio";
import { nameOf } from "@/lib/types";
import { allSolved, blankNote, cases, isClosed, isOpen, placeOpen, roleOf, solved, tell, type Both, type CaseNote } from "@/lib/vu-an";

const Prose = ({ text }: { text: string }) => <div className="prose">{text.split("\n\n").map((p, i) => <p key={i}>{p}</p>)}</div>;
const ROLE = { D: "Người đọc dấu vết", L: "Người lấy lời khai" };

export default function CasePage() {
  const { me, settings } = useApp(), c = cases[0], role = roleOf(me), yours = role === "D" ? "L" : "D", other = nameOf(settings, me === "a" ? "b" : "a");
  const [n, setN] = useState<Both | null>(null), [err, setErr] = useState(""), [tab, setTab] = useState<"noi" | "so" | "suy">("noi"), [at, setAt] = useState(c.places[0].id), [see, setSee] = useState(""), [wind, setWind] = useState(false);
  const now = useRef<Both | null>(null), dirty = useRef(false), saving = useRef(false), box = useRef<HTMLElement>(null);
  const t = (s: string) => tell(s, role);

  // ---------- Lưu và lấy tiến độ của hai người ----------
  const put = useCallback((b: Both) => { now.current = b; setN(b); }, []);
  const load = useCallback(async () => {
    const x = await store.caseNotes(c.id), D = { ...blankNote(), ...x.a }, L = { ...blankNote(), ...x.b }, had = now.current;
    const next: Both = { D, L }; if (had && (dirty.current || saving.current)) next[role] = had[role]; // đang có thay đổi chưa lưu thì giữ bản của mình
    else if (had) next[role] = { ...next[role], found: [...new Set([...next[role].found, ...had[role].found])] };
    put(next);
  }, [c.id, role, put]);
  const flush = useCallback(async () => {
    if (saving.current || !dirty.current || !now.current) return; saving.current = true; dirty.current = false;
    try { await store.saveCase(me, c.id, now.current[role]); setErr(""); } catch (e) { dirty.current = true; setErr(`Chưa lưu được. ${errorText(e)}`); }
    saving.current = false; if (dirty.current) setTimeout(flush, 3000);
  }, [me, c.id, role]);
  const edit = (f: (m: CaseNote) => Partial<CaseNote>) => { const b = now.current!; put({ ...b, [role]: { ...b[role], ...f(b[role]) } }); dirty.current = true; flush(); };
  useEffect(() => {
    load().catch((e) => setErr(errorText(e))); const id = setInterval(() => { if (!document.hidden) load().catch(() => {}); }, 6000);
    return () => { clearInterval(id); flush(); };
  }, [load, flush]);
  useEffect(() => { if (!wind) return; const off = windOn(), back = music.mute(); return () => { off(); back(); }; }, [wind]);

  const top = () => requestAnimationFrame(() => box.current?.scrollIntoView({ block: "start", behavior: "smooth" }));
  if (!n) return <>{err ? <p className="err" role="alert">{err}</p> : <p>Đang thắp nến…</p>}</>;
  const mine = n[role], theirs = n[yours], closed = isClosed(c, n), solvedAll = allSolved(c, n);
  const myClues = c.clues.filter((k) => k.role === role && mine.found.includes(k.id)), open = c.questions.filter((q) => isOpen(c, q, n) && !solved(q, n)), done = c.questions.filter((q) => solved(q, n));
  const spots = (id: string) => placeOpen(c, c.places.find((p) => p.id === id)!.need, n), left = (id: string) => c.clues.filter((k) => k.at === id && k.role === role && !mine.found.includes(k.id)).length;
  const place = c.places.find((p) => p.id === at)!, asks = c.clues.filter((k) => k.at === at && k.role === role);
  const head = (
    <header className="case-head"><div><h1>{c.title}</h1><p>{ROLE[role]}: <b>{nameOf(settings, me)}</b>. {ROLE[yours]}: <b>{other}</b>.</p></div>
      <button type="button" className="wind" aria-pressed={wind} onClick={() => setWind(!wind)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2.500 2.500 0 1 1-2.500 2.500" /></svg>{wind ? "Tắt tiếng gió" : "Bật tiếng gió"}</button></header>);

  // ---------- Mở đầu ----------
  if (!mine.begun) return (
    <section className="case" ref={box}>{head}<Prose text={t(c.intro)} />
      <div className="case-note"><b>Cách phá án</b><p>{role === "D" ? `Bạn xem xét đồ vật và dấu vết. ${other} hỏi chuyện nhân chứng.` : `Bạn hỏi chuyện nhân chứng. ${other} xem xét đồ vật và dấu vết.`} Hai người thấy hai thứ khác nhau và không đọc được sổ tay của nhau, nên hãy kể cho nhau nghe thật kỹ, cả những điều có vẻ vụn vặt.</p><p>Mỗi câu hỏi trong phần Suy luận cần một manh mối của bạn và một manh mối của {other}. Không cần chơi cùng lúc.</p></div>
      <button type="button" className="btn" onClick={() => { edit(() => ({ begun: true })); top(); }}>Bắt đầu điều tra</button>{err && <p className="err" role="alert">{err}</p>}</section>);

  // ---------- Đoạn kết ----------
  if (closed) { const i = Math.min(mine.read ?? 0, c.ending.length - 1), e = c.ending[i]; return (
    <section className="case" ref={box}>{head}<h2>{e.title}</h2><Prose key={i} text={t(e.text)} />
      <div className="actions">{i > 0 && <button type="button" className="btn soft" onClick={() => { edit(() => ({ read: i - 1 })); top(); }}>Trang trước</button>}{i < c.ending.length - 1 ? <button type="button" className="btn" onClick={() => { edit(() => ({ read: i + 1 })); top(); }}>Đọc tiếp</button> : <p className="fin">Hết</p>}</div></section>); }

  const pick = (q: (typeof c.questions)[number], v: string) => edit((m) => { const picks = { ...m.picks, [q.id]: v }, wrong = !!theirs.picks[q.id] && !solved(q, { ...n, [role]: { ...m, picks } }); return { picks, miss: wrong ? { ...m.miss, [q.id]: (m.miss[q.id] ?? 0) + 1 } : m.miss }; });
  const full = c.verdict.asks.every((a) => mine.verdict[a.id] !== undefined), same = c.verdict.asks.every((a) => mine.verdict[a.id] === theirs.verdict[a.id]);

  return (
    <section className="case" ref={box}>
      {head}
      <div className="seg case-seg" role="group" aria-label="Phần">{([["noi", "Hiện trường"], ["so", `Sổ tay (${myClues.length})`], ["suy", `Suy luận${open.length ? ` (${open.length})` : ""}`]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}</div>
      {err && <p className="err" role="alert">{err}</p>}

      {tab === "noi" && <>
        <CaseMap at={at} open={spots} go={(id) => { setAt(id); setSee(""); }} />
        <div className="chips" role="group" aria-label="Nơi điều tra">{c.places.filter((p) => spots(p.id)).map((p) => <button key={p.id} type="button" aria-pressed={at === p.id} onClick={() => { setAt(p.id); setSee(""); }}>{p.name}{left(p.id) > 0 && <small>{left(p.id)}</small>}</button>)}</div>
        <h2>{place.name}</h2><Prose key={at} text={t(place[role])} />
        <ul className="asks">{asks.map((k) => { const on = see === k.id, was = mine.found.includes(k.id); return (
          <li key={k.id}><button type="button" aria-expanded={on} className={was ? "was" : ""} onClick={() => { setSee(on ? "" : k.id); if (!was) edit((m) => ({ found: [...m.found, k.id] })); }}><span>{k.ask}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={was ? "M5 12.500l4.500 4.500L19 7.500" : role === "D" ? "M10.500 4a6.500 6.500 0 1 0 0 13 6.500 6.500 0 0 0 0-13M15.500 15.500 21 21" : "M4 5h16v11H11l-5 4v-4H4Z"} /></svg></button>
            {on && <div className="found"><Prose text={t(k.text)} /><p className="wrote">Ghi vào sổ tay: <b>{k.name}</b></p></div>}</li>); })}</ul>
      </>}

      {tab === "so" && <>
        <p>{myClues.length ? "Bấm vào từng dòng để đọc lại." : "Sổ tay còn trống. Hãy bắt đầu từ Hiện trường."} {other} đang giữ {theirs.found.length} manh mối mà bạn không đọc được. Muốn biết thì phải hỏi.</p>
        {c.places.map((p) => { const l = myClues.filter((k) => k.at === p.id); return l.length > 0 && <div key={p.id} className="notes"><h2>{p.name}</h2><ul className="asks">{l.map((k) => <li key={k.id}><button type="button" aria-expanded={see === k.id} onClick={() => setSee(see === k.id ? "" : k.id)}><span>{k.name}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={see === k.id ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} /></svg></button>{see === k.id && <div className="found"><Prose text={t(k.text)} /></div>}</li>)}</ul></div>; })}
      </>}

      {tab === "suy" && <>
        {open.map((q) => { const a = mine.picks[q.id], b = theirs.picks[q.id], miss = (mine.miss[q.id] ?? 0) + (theirs.miss[q.id] ?? 0); return (
          <article key={q.id} className="ask-card"><h2>{q.ask}</h2>
            {myClues.length ? <Select label="Manh mối của bạn" options={[{ value: "", label: "Chọn một manh mối" }, ...myClues.map((k) => ({ value: k.id, label: k.name }))]} value={a ?? ""} onChange={(v) => { if (v) pick(q, v); }} /> : <p>Bạn chưa có manh mối nào để đặt vào đây.</p>}
            <p role="status">{a && b ? `Hai manh mối đặt cạnh nhau chưa nói lên điều gì. Bạn hoặc ${other} đổi thử, và nhớ kể cho nhau nghe mình đang chọn gì.` : b ? `${other} đã đặt một manh mối vào đây và đang đợi bạn.` : a ? `Đã đặt. Đang đợi manh mối của ${other}.` : `Cần một manh mối của bạn và một của ${other}.`}</p>
            {miss >= 3 && <p className="hint"><b>Gợi ý:</b> {q.hint}</p>}</article>); })}
        {solvedAll ? <article className="ask-card"><h2>Kết luận cuối cùng</h2><Prose text={t(c.verdict.intro)} />
          {c.verdict.asks.map((v) => <fieldset key={v.id} disabled={!!mine.sure}><legend>{v.ask}</legend>{v.opts.map((o, i) => <label key={o} className="pick"><input type="radio" name={v.id} checked={mine.verdict[v.id] === i} onChange={() => edit((m) => ({ verdict: { ...m.verdict, [v.id]: i } }))} /><span>{o}</span></label>)}</fieldset>)}
          {!mine.sure ? <button type="button" className="btn" disabled={!full} onClick={() => edit(() => ({ sure: true }))}>Chốt kết luận của tôi</button>
            : <><p role="status">{!theirs.sure ? `Bạn đã chốt. Đang đợi ${other}.` : t(same ? c.verdict.wrong : c.verdict.differ)}</p><button type="button" className="btn soft" onClick={() => edit(() => ({ sure: false }))}>Suy nghĩ lại</button></>}</article>
          : !open.length && <p>Chưa có câu hỏi mới.</p>}
        {done.length > 0 && <><h2>Đã sáng tỏ</h2><ul className="asks">{done.map((q) => <li key={q.id}><button type="button" aria-expanded={see === q.id} onClick={() => setSee(see === q.id ? "" : q.id)}><span>{q.title}<small>{q.ask}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={see === q.id ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} /></svg></button>{see === q.id && <div className="found"><Prose text={t(q.text)} /></div>}</li>)}</ul></>}
      </>}
    </section>
  );
}
