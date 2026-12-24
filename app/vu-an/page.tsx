"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useApp } from "@/components/Shell";
import { CaseMap } from "@/components/CaseMap";
import { Select } from "@/components/Select";
import { Actor, type Who } from "@/components/film/Actors";
import { SetArt } from "@/components/film/Sets";
import { CAST, Film, type Reel } from "@/components/film/Film";
import { store, errorText } from "@/lib/store";
import { music } from "@/lib/music";
import { windOn } from "@/lib/gio";
import { nameOf } from "@/lib/types";
import { allSolved, blankNote, cases, isClosed, isOpen, placeOpen, roleOf, solved, type Both, type CaseNote, type Clue, type Question, type Role } from "@/lib/vu-an";

const ROLE = { D: "đọc dấu vết", L: "lấy lời khai" }, Play = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13l10.500-6.500Z" /></svg>;

export default function CasePage() {
  const { me, settings } = useApp(), c = cases[0], role = roleOf(me), yours = role === "D" ? "L" : "D", other = nameOf(settings, me === "a" ? "b" : "a");
  const [n, setN] = useState<Both | null>(null), [err, setErr] = useState(""), [tab, setTab] = useState<"noi" | "so" | "suy">("noi"), [at, setAt] = useState(c.places[0].id), [see, setSee] = useState(""), [wind, setWind] = useState(false), [reel, setReel] = useState<Reel | null>(null);
  const now = useRef<Both | null>(null), dirty = useRef(false), saving = useRef(false);
  const name = useMemo(() => (r: Role) => nameOf(settings, r === "D" ? "a" : "b"), [settings]), t = (s: string) => s.replace(/\{([DL])\}/g, (_, r: Role) => name(r));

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
  const keep = (id: string) => { if (!now.current![role].found.includes(id)) edit((m) => ({ found: [...m.found, id] })); };
  useEffect(() => {
    load().catch((e) => setErr(errorText(e))); const id = setInterval(() => { if (!document.hidden) load().catch(() => {}); }, 6000);
    return () => { clearInterval(id); flush(); };
  }, [load, flush]);
  useEffect(() => { if (!wind) return; const off = windOn(), back = music.mute(); return () => { off(); back(); }; }, [wind]);

  // ---------- Chiếu phim ----------
  const show = useCallback((r: Omit<Reel, "done">, then?: (skipped?: boolean) => void) => setReel({ ...r, done: (skipped) => { setReel(null); then?.(skipped); } }), []);
  const host = (id: string) => c.places.find((p) => p.id === id)!.host;
  const playClue = (k: Clue) => { show({ title: k.role === "D" ? k.ask : CAST[host(k.at) as keyof typeof CAST], play: k.play, at: k.at, lead: k.role, host: k.role === "L" ? host(k.at) : undefined }); keep(k.id); };
  const playScene = (q: Question) => { show({ title: q.title, play: q.play, at: q.at }); keep(`cau:${q.id}`); };
  const visit = (id: string) => { setAt(id); if (now.current![role].found.includes(`noi:${id}`)) return; const p = c.places.find((x) => x.id === id)!; show({ title: p.name, play: p[role], at: id, lead: role, host: role === "L" ? p.host : undefined }); keep(`noi:${id}`); };
  const playEnd = (i: number) => { const e = c.ending[i]; edit((m) => ({ read: Math.max(i, m.read ?? 0) })); show({ title: e.title, play: e.play, at: e.at }, (skipped) => { if (!skipped && i < c.ending.length - 1) playEnd(i + 1); }); };
  // câu hỏi vừa được giải (kể cả do người kia đặt mảnh cuối) thì chiếu cảnh giải đáp một lần
  useEffect(() => {
    if (!n || reel || !n[role].begun) return; const saw = n[role].found, q = c.questions.find((x) => solved(x, n) && !saw.includes(`cau:${x.id}`));
    if (q) playScene(q); else if (allSolved(c, n) && !saw.includes("cau:chot")) { show({ title: "Trước cánh cửa", play: c.verdict.play, at: "quan-tro" }); keep("cau:chot"); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [n, reel]);

  if (!n) return <>{err ? <p className="err" role="alert">{err}</p> : <p>Đang thắp nến…</p>}</>;
  const mine = n[role], theirs = n[yours], count = (x: CaseNote) => c.clues.filter((k) => x.found.includes(k.id)).length;
  const myClues = c.clues.filter((k) => k.role === role && mine.found.includes(k.id)), open = c.questions.filter((q) => isOpen(c, q, n) && !solved(q, n)), done = c.questions.filter((q) => solved(q, n));
  const spots = (id: string) => placeOpen(c, c.places.find((p) => p.id === id)!.need, n), left = (id: string) => c.clues.filter((k) => k.at === id && k.role === role && !mine.found.includes(k.id)).length;
  const place = c.places.find((p) => p.id === at)!, asks = c.clues.filter((k) => k.at === at && k.role === role);
  const film = reel && <Film reel={reel} name={name} />;
  const head = (
    <header className="case-head"><div><h1>{c.title}</h1><p><b>{name("D")}</b> {ROLE.D}, <b>{name("L")}</b> {ROLE.L}</p></div>
      <button type="button" className="wind" aria-pressed={wind} onClick={() => setWind(!wind)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9h11a3 3 0 1 0-3-3M3 13h15a3 3 0 1 1-3 3M3 17h7a2.500 2.500 0 1 1-2.500 2.500" /></svg>{wind ? "Tắt tiếng gió" : "Bật tiếng gió"}</button></header>);
  const again = done.length > 0 && <><h2>Xem lại các cảnh</h2><ul className="asks">{done.map((q) => <li key={q.id}><button type="button" onClick={() => playScene(q)}><span>{q.title}<small>{q.ask}</small></span><Play /></button></li>)}</ul></>;

  // ---------- Mở đầu ----------
  if (!mine.begun) return (
    <section className="case">{head}
      <div className="scene-box"><SetArt id="lang" /><div className="pair"><Actor who="D" /><Actor who="L" /></div></div>
      <div className="case-note"><b>Cách phá án</b><p>{role === "D" ? `Bạn xem xét đồ vật và dấu vết. ${other} hỏi chuyện dân làng.` : `Bạn hỏi chuyện dân làng. ${other} xem xét đồ vật và dấu vết.`} Hai người xem hai nửa khác nhau của bộ phim, nên hãy kể cho nhau nghe thật kỹ, cả những điều có vẻ vụn vặt.</p><p>Mỗi câu hỏi trong phần Suy luận cần một manh mối của bạn và một của {other}. Không cần chơi cùng lúc.</p></div>
      <button type="button" className="btn" onClick={() => show({ title: c.title, play: c.intro, at: "lang" }, () => edit(() => ({ begun: true })))}>Bắt đầu</button>{err && <p className="err" role="alert">{err}</p>}{film}</section>);

  // ---------- Đoạn kết ----------
  if (isClosed(c, n)) return (
    <section className="case">{head}
      <div className="scene-box"><SetArt id={mine.read === c.ending.length - 1 ? "nha-thuyen-ngoai" : "quan-tro"} /><div className="pair"><Actor who="D" /><Actor who="L" /></div></div>
      <h2>Hai người đã cùng đi tới một kết luận.</h2><button type="button" className="btn" onClick={() => playEnd(0)}>{mine.read === undefined ? "Mở cánh cửa" : "Xem lại đoạn kết"}</button>
      {again}{film}</section>);

  const pick = (q: Question, v: string) => edit((m) => { const picks = { ...m.picks, [q.id]: v }, wrong = !!theirs.picks[q.id] && !solved(q, { ...n, [role]: { ...m, picks } }); return { picks, miss: wrong ? { ...m.miss, [q.id]: (m.miss[q.id] ?? 0) + 1 } : m.miss }; });
  const full = c.verdict.asks.every((a) => mine.verdict[a.id] !== undefined), same = c.verdict.asks.every((a) => mine.verdict[a.id] === theirs.verdict[a.id]);

  return (
    <section className="case">
      {head}
      <div className="seg case-seg" role="group" aria-label="Phần">{([["noi", "Hiện trường"], ["so", `Sổ tay (${myClues.length})`], ["suy", `Suy luận${open.length ? ` (${open.length})` : ""}`]] as const).map(([k, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{l}</button>)}</div>
      {err && <p className="err" role="alert">{err}</p>}

      {tab === "noi" && <>
        <div className="chips" role="group" aria-label="Nơi điều tra">{c.places.filter((p) => spots(p.id)).map((p) => <button key={p.id} type="button" aria-pressed={at === p.id} onClick={() => visit(p.id)}>{p.name}{left(p.id) > 0 && <small>{left(p.id)}</small>}</button>)}</div>
        <div className="scene-box" key={at}><SetArt id={at} />
          {role === "D" ? asks.map((k) => <button key={k.id} type="button" tabIndex={-1} aria-hidden="true" title={k.ask} className={mine.found.includes(k.id) ? "spot was" : "spot"} style={{ left: `${k.spot![0]}%`, top: `${k.spot![1]}%` }} onClick={() => playClue(k)} />)
            : <><div className="pair"><Actor who="L" /><Actor who={place.host as Who} /></div></>}</div>
        <p>{role === "D" ? "Chạm vào những điểm sáng trong hình, hoặc chọn bên dưới." : `Bạn muốn hỏi ${CAST[place.host as keyof typeof CAST]} điều gì?`}</p>
        <ul className="asks">{asks.map((k) => { const was = mine.found.includes(k.id); return <li key={k.id}><button type="button" className={was ? "was" : ""} onClick={() => playClue(k)}><span>{k.ask}</span>{was ? <svg viewBox="0 0 24 24" aria-label="đã xem"><path d="M5 12.500l4.500 4.500L19 7.500" /></svg> : <Play />}</button></li>; })}</ul>
      </>}

      {tab === "so" && <>
        <CaseMap at={at} open={spots} go={(id) => { setTab("noi"); visit(id); }} />
        <p>{myClues.length ? "Bấm vào từng dòng để đọc lại." : "Sổ tay còn trống. Hãy bắt đầu từ Hiện trường."} {other} đang giữ {count(theirs)} manh mối mà bạn không đọc được. Muốn biết thì phải hỏi.</p>
        {c.places.map((p) => { const l = myClues.filter((k) => k.at === p.id); return l.length > 0 && <div key={p.id} className="notes"><h2>{p.name}</h2><ul className="asks">{l.map((k) => <li key={k.id}><button type="button" aria-expanded={see === k.id} onClick={() => setSee(see === k.id ? "" : k.id)}><span>{k.name}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={see === k.id ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"} /></svg></button>{see === k.id && <div className="found"><p>{k.note}</p><button type="button" className="text" onClick={() => playClue(k)}>Xem lại cảnh này</button></div>}</li>)}</ul></div>; })}
      </>}

      {tab === "suy" && <>
        {open.map((q) => { const a = mine.picks[q.id], b = theirs.picks[q.id], miss = (mine.miss[q.id] ?? 0) + (theirs.miss[q.id] ?? 0); return (
          <article key={q.id} className="ask-card"><h2>{q.ask}</h2>
            {myClues.length ? <Select label="Manh mối của bạn" options={[{ value: "", label: "Chọn một manh mối" }, ...myClues.map((k) => ({ value: k.id, label: k.name }))]} value={a ?? ""} onChange={(v) => { if (v) pick(q, v); }} /> : <p>Bạn chưa có manh mối nào để đặt vào đây.</p>}
            <p role="status">{a && b ? `Hai manh mối đặt cạnh nhau chưa nói lên điều gì. Bạn hoặc ${other} đổi thử, và nhớ kể cho nhau nghe mình đang chọn gì.` : b ? `${other} đã đặt một manh mối vào đây và đang đợi bạn.` : a ? `Đã đặt. Đang đợi manh mối của ${other}.` : `Cần một manh mối của bạn và một của ${other}.`}</p>
            {miss >= 3 && <p className="hint"><b>Gợi ý:</b> {q.hint}</p>}</article>); })}
        {allSolved(c, n) ? <article className="ask-card"><h2>Kết luận cuối cùng</h2><p>Hai người phải cùng chọn một câu trả lời thì cánh cửa mới mở.</p>
          {c.verdict.asks.map((v) => <fieldset key={v.id} disabled={!!mine.sure}><legend>{v.ask}</legend>{v.opts.map((o, i) => <label key={o} className="pick"><input type="radio" name={v.id} checked={mine.verdict[v.id] === i} onChange={() => edit((m) => ({ verdict: { ...m.verdict, [v.id]: i } }))} /><span>{o}</span></label>)}</fieldset>)}
          {!mine.sure ? <button type="button" className="btn" disabled={!full} onClick={() => edit(() => ({ sure: true }))}>Chốt kết luận của tôi</button>
            : <><p role="status">{!theirs.sure ? `Bạn đã chốt. Đang đợi ${other}.` : t(same ? c.verdict.wrong : c.verdict.differ)}</p><button type="button" className="btn soft" onClick={() => edit(() => ({ sure: false }))}>Suy nghĩ lại</button></>}</article>
          : !open.length && <p>Chưa có câu hỏi mới.</p>}
        {again}
      </>}
      {film}
    </section>
  );
}
