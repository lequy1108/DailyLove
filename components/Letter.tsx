"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useApp } from "./Shell";
import { Garland } from "./Garland";
import { Pine, SideDecor } from "./SideDecor";
import { Weather } from "./Weather";
import { Scene } from "./Scene";
import { Hanoi } from "./Hanoi";
import { Que } from "./Que";
import { Bien } from "./Bien";
import { CongVien } from "./CongVien";
import { todayVN } from "@/lib/dates";
import { music } from "@/lib/music";
import { store, errorText } from "@/lib/store";
import { notify } from "@/lib/push";
import { showTime } from "@/lib/dates";
import { nameOf, type Letter, type Reply } from "@/lib/types";

const HEART = "M0 30C-44 2-34-32-13-32-4-32 0-24 0-19 0-24 4-32 13-32 34-32 44 2 0 30Z";
/** Hộp quà, đáy giữa ở (0, 0), nắp tách riêng để bay lên khi mở */
const Box = () => (
  <>
    <ellipse className="gift-glow" cy="-92" rx="64" ry="16" fill="#fff6c9" />
    <rect x="-66" y="-88" width="132" height="88" rx="12" fill="var(--o1)" /><rect x="-12" y="-88" width="24" height="88" fill="#fff" />
    <g className="gift-lid"><rect x="-76" y="-116" width="152" height="34" rx="11" fill="var(--o1)" /><path d="M-74-86h148" stroke="#0002" strokeWidth="4" /><rect x="-12" y="-116" width="24" height="34" fill="#fff" />
      <path d="M0-116c-46-2-54-46-28-46 18 0 28 26 28 46 0-20 10-46 28-46 26 0 18 44-28 46Z" fill="#fff" stroke="#0001" strokeWidth="2" /><circle cy="-118" r="9" fill="#fff" stroke="#0002" strokeWidth="2" /></g>
  </>);

/** Hộp quà ở trang chủ, chỉ hiện với người nhận khi thư đã tới giờ mở mà chưa đọc. */
export function GiftArea() {
  const { me, settings, theme } = useApp();
  const [waiting, setWaiting] = useState<Letter[]>([]), [open, setOpen] = useState<Letter | null>(null);
  const load = useCallback(() => store.letters().then((l) => setWaiting(l.filter((x) => x.author !== me && !x.read_at && Date.parse(x.open_at) <= Date.now()).reverse())).catch(() => {}), [me]);
  useEffect(() => {
    load();
    const seen = () => { if (document.visibilityState === "visible") load(); }, id = setInterval(seen, 30000);
    document.addEventListener("visibilitychange", seen);
    return () => { clearInterval(id); document.removeEventListener("visibilitychange", seen); };
  }, [load]);
  const next = waiting[0];
  return (
    <>
      {next && (
        <button type="button" className="gift-card" onClick={() => setOpen(next)}>
          <svg viewBox="0 0 340 290" aria-hidden="true">
            {theme === "noel" && <><Pine x={214} y={262} s={0.78} c="#1f6b52" />{[[206, 96, 1], [226, 132, 2], [190, 160, 3], [244, 182, 1], [214, 206, 3], [178, 226, 2], [254, 232, 2]].map(([x, y, c], i) => <circle key={i} className="d-blink" style={{ animationDelay: `${-i * 0.6}s` }} cx={x} cy={y} r="7" fill={`var(--o${c})`} />)}<path className="d-blink" d="m214-6 7 14 16 2-12 11 3 16-14-8-14 8 3-16-12-11 16-2Z" fill="#ffdf69" /></>}
            <ellipse cx="160" cy="268" rx="158" ry="20" fill={theme === "noel" ? "#e3f1f7" : "var(--soft)"} />
            <g transform={`translate(${theme === "noel" ? 100 : 170} 272)`}><g className="gift-shake"><Box /></g></g>
          </svg>
          <span><b>{nameOf(settings, next.author)} gửi bạn một món quà</b><span>{waiting.length > 1 ? `Có ${waiting.length} hộp đang chờ. ` : ""}Bấm vào hộp để mở.</span></span>
        </button>)}
      {open && <LetterDialog letter={open} onClose={() => { setOpen(null); load(); }} />}
    </>
  );
}

/** Mở quà rồi hiện thư. `preview`: người viết xem thử, không đánh dấu đã đọc. `quick`: đọc lại, bỏ qua cảnh mở hộp. */
export function LetterDialog({ letter, onClose, preview, quick }: { letter: Pick<Letter, "author" | "body" | "open_at"> & Partial<Letter>; onClose(): void; preview?: boolean; quick?: boolean }) {
  const { settings, me, theme } = useApp(), dlg = useRef<HTMLDialogElement>(null), paper = useRef<HTMLElement>(null), [read, setRead] = useState(!!quick);
  useEffect(() => music.hold(), []); // cú bấm mở quà cho phép phát nhạc luôn
  useEffect(() => {
    if (!dlg.current?.open) dlg.current?.showModal();
    if (quick) return;
    const id = setTimeout(() => setRead(true), matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 2100);
    return () => clearTimeout(id);
  }, [quick]);
  useEffect(() => {
    if (!read) return;
    paper.current?.focus({ preventScroll: true });
    // Chỉ tính là đã đọc khi thư thật sự hiện ra
    if (!preview && letter.id && letter.author !== me) store.readLetter(letter.id).then((first) => { if (first) notify("read"); }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [read]);
  return (
    <dialog ref={dlg} className="letter" aria-label={`Thư của ${nameOf(settings, letter.author)}`} onClose={onClose}>
      {theme === "noel" && <Scene />}{theme === "nammoi" && <Hanoi />}{theme === "tet" && <Que today={todayVN()} />}{theme === "valentine" && <Bien />}{theme === "sinhnhat" && <CongVien />}<Garland theme={theme} /><Weather only="sky" theme={theme === "thuong" ? "kyniem" : theme} /><SideDecor theme={theme} />
      {!read && <button type="button" className="unbox" aria-label="Mở nhanh" onClick={() => setRead(true)}><svg viewBox="-170 -300 340 340" aria-hidden="true"><g className="gift-open"><Box /></g>
        {Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(0 -96) rotate(${i * 11 - 82})`}><path className="gift-heart" style={{ animationDelay: `${0.95 + (i % 5) * 0.07}s` }} d={HEART} fill={`var(--o${(i % 3) + 1})`} /></g>)}</svg></button>}
      {read && (
        <article ref={paper} tabIndex={-1} className="paper">
          <header><div><h2>Thư của {nameOf(settings, letter.author)}</h2><small>{showTime(letter.open_at)}{preview && " (xem thử)"}</small></div><Stamp /></header>
          <p>{letter.body}</p>
          {!preview && letter.id && (letter.author !== me || letter.read_at) && <Replies letter={letter.id} />}
          <button type="button" className="btn soft" onClick={() => dlg.current?.close()}>Gấp thư lại</button>
        </article>)}
    </dialog>
  );
}

/** Con tem trái tim có dấu bưu điện */
const Stamp = () => (
  <svg className="stamp-mail" viewBox="0 0 92 100" aria-hidden="true">
    <rect x="8" y="8" width="68" height="82" rx="3" fill="#fff" stroke="var(--line)" strokeWidth="6" strokeDasharray="0 9.200" strokeLinecap="round" /><rect x="8" y="8" width="68" height="82" fill="#fff" />
    <rect x="15" y="15" width="54" height="68" rx="6" fill="var(--o2)" /><path d={HEART} transform="translate(42 50) scale(.68)" fill="var(--o1)" />
    <g fill="none" stroke="var(--ink)" strokeWidth="2.500" opacity=".5"><circle cx="66" cy="74" r="20" /><circle cx="66" cy="74" r="14" /><path d="M2 66q10-6 20 0t22 0M2 76q10-6 20 0t22 0" /></g>
  </svg>);
/** Hai người nhắn qua lại dưới lá thư đã mở. */
function Replies({ letter }: { letter: string }) {
  const { me, settings } = useApp(), other = nameOf(settings, me === "a" ? "b" : "a");
  const [list, setList] = useState<Reply[]>([]), [body, setBody] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const load = useCallback(() => store.replies(letter).then(setList).catch(() => {}), [letter]);
  useEffect(() => { load(); const id = setInterval(load, 15000); return () => clearInterval(id); }, [load]);
  async function send(e: FormEvent) {
    e.preventDefault(); const text = body.trim(); if (!text || busy) return;
    setBusy(true); setErr("");
    try { await store.reply(me, letter, text); setBody(""); notify("reply"); await load(); } catch (x) { setErr(errorText(x)); }
    setBusy(false);
  }
  return (
    <section className="replies" aria-label="Lời nhắn lại">
      {list.length > 0 && <ul aria-live="polite">{list.map((r) => <li key={r.id} className={r.author === me ? "mine" : ""}><p>{r.body}</p><small>{nameOf(settings, r.author)}, {showTime(r.created_at)}</small></li>)}</ul>}
      <form onSubmit={send}><label>Nhắn lại cho {other}<textarea rows={3} maxLength={1000} value={body} onChange={(e) => setBody(e.target.value)} placeholder="Đọc xong rồi nè…" /></label>
        <button className="btn" disabled={busy || !body.trim()}>{busy ? "Đang gửi…" : "Gửi"}</button></form>
      {err && <p className="err" role="alert">{err}</p>}
    </section>
  );
}
