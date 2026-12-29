"use client";
import { useEffect, useState, type FormEvent } from "react";
import { useApp } from "@/components/Shell";
import { Closed } from "@/components/BdayCard";
import { useParty } from "@/components/BdayShow";
import { ConfirmButton } from "@/components/ConfirmButton";
import { useNow } from "@/components/NewYear";
import { store, errorText } from "@/lib/store";
import { birthday, showDate } from "@/lib/dates";
import { KIND, MAX_GIFT, WRAP, bdayAt, type Present } from "@/lib/sinh-nhat";
import { shoot, ding } from "@/lib/scene";
import { nameOf, type Photo } from "@/lib/types";

const IDEAS = ["Một ngày bạn chọn gì mình theo nấy", "Một bữa tối ở chỗ bạn thích", "Một chuyến đi chơi cuối tuần", "Một món quà bạn được tự chọn"];
const Box = ({ k }: { k: number }) => { const [c, r] = WRAP[k] ?? WRAP[0]; return <svg viewBox="0 0 120 130" aria-hidden="true"><path d="M14 52H106V120Q106 126 100 126H20Q14 126 14 120Z" fill={c} /><path d="M88 52H106V120Q106 126 100 126H88Z" fill="#0000001a" /><path d="M50 52H70V126H50Z" fill={r} /><g className="nap-qua"><rect x="7" y="34" width="106" height="24" rx="6" fill={c} /><path d="M7 52H113V54Q113 58 107 58H13Q7 58 7 54Z" fill="#0000001a" /><path d="M50 34H70V58H50Z" fill={r} /><path d="M60 34C30 34 16 14 30 6S58 16 60 34C62 16 76-2 90 6S90 34 60 34Z" fill={r} stroke="#0002" strokeWidth="1.500" /><circle cx="60" cy="32" r="7" fill={r} stroke="#0002" strokeWidth="1.500" /></g></svg>; };

export default function Presents() {
  const { me, settings: s, today } = useApp(), b = birthday(s, today), now = useNow(), [party, load] = useParty(b), open = !!b && now >= bdayAt(b), mine = b?.who === me, name = b ? nameOf(s, b.who) : "", other = nameOf(s, me === "a" ? "b" : "a");
  const [kind, setKind] = useState<Present["kind"]>("chuc"), [body, setBody] = useState(""), [photo, setPhoto] = useState<string | null>(null), [wrap, setWrap] = useState(0), [album, setAlbum] = useState<Photo[]>([]), [urls, setUrls] = useState<Record<string, string>>({}), [more, setMore] = useState(24), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [mo, setMo] = useState("");
  const list = party?.gifts ?? [], need = !!b && (kind === "anh" || list.some((g) => g.photo)), wanted = list.map((g) => g.photo).join();
  useEffect(() => { if (need) store.photos().then(setAlbum).catch(() => {}); }, [need]);
  useEffect(() => { const show = album.filter((p, i) => (kind === "anh" && !mine && i < more) || wanted.includes(p.id)); if (show.length) store.urls(show, "thumb").then((u) => setUrls((o) => ({ ...o, ...u }))).catch(() => {}); }, [album, more, kind, mine, wanted]);
  const run = async (f: () => Promise<void>) => { setErr(""); setBusy(true); let ok = true; try { await f(); await load(); } catch (x) { ok = false; setErr(errorText(x)); } setBusy(false); return ok; };
  const send = async (e: FormEvent) => { e.preventDefault(); if (await run(() => store.addPresent(me, { kind, body: body.trim(), photo: kind === "anh" ? photo : null, wrap }))) { setBody(""); setPhoto(null); setWrap((w) => (w + 1) % WRAP.length); ding(3); } };
  const lift = async (g: Present, el: HTMLElement) => { if (busy) return; setMo(g.id); ding(4); const r = el.getBoundingClientRect(); shoot({ k: "tim", x: r.left + r.width / 2, y: r.top + r.height * 0.3 }); await new Promise((ok) => setTimeout(ok, 650)); await run(() => store.markPresent(g.id, false)); setMo(""); if (list.filter((x) => !x.opened_at).length === 1) for (let i = 0; i < 5; i++) setTimeout(() => shoot({ k: "hoa", x: innerWidth * (0.15 + 0.175 * i), y: innerHeight * (0.18 + 0.08 * (i % 2)), p: 1.1, s: i % 2 ? "tim" : undefined }), i * 240); };
  if (!b || (mine && !open)) return <><h1>Hộp quà</h1><Closed b={b} me={me} /></>;
  const Pic = ({ id }: { id: string | null }) => id && urls[id] ? <img src={urls[id]} alt={album.find((p) => p.id === id)?.caption || "Ảnh trong hộp quà"} /> : <span className="mat-anh">{id && album.some((p) => p.id === id) ? "Đang rửa ảnh…" : "Ảnh này không còn trong album"}</span>;
  return (
    <>
      <h1>{mine ? "Quà của bạn" : `Quà cho ${name}`}</h1>
      {err && <p className="err" role="alert">{err}</p>}
      {mine ? <section className="card stack"><h2>{other} tặng bạn</h2>{!party ? <p>Đang bê quà ra…</p> : !list.length ? <p>{other} chưa gói hộp nào.</p> : <ul className="qua-list">{list.map((g, i) => g.opened_at ? <li key={g.id} className={`qua-mo ${g.kind}${g.used_at ? " het" : ""}`}><small>{KIND[g.kind]}</small>{g.kind === "anh" && <Pic id={g.photo} />}{g.body && <p>{g.body}</p>}{g.kind === "phieu" && (g.used_at ? <b>Đã dùng</b> : <ConfirmButton className="btn soft" title="Dùng phiếu này?" text={`Dùng xong thì phiếu bị gạch, ${other} cũng thấy.`} action="Dùng phiếu" onConfirm={() => run(() => store.markPresent(g.id, true))}>Dùng phiếu</ConfirmButton>)}</li>
        : <li key={g.id}><button type="button" className={mo === g.id ? "hop-qua mo" : "hop-qua"} style={{ animationDelay: `${-i * 0.6}s` }} aria-label={`Mở hộp thứ ${i + 1}`} onClick={(e) => lift(g, e.currentTarget)}><Box k={g.wrap} /></button></li>)}</ul>}</section>
      : <><section className="card stack"><h2>{list.length ? `Đã gói ${list.length} trên ${MAX_GIFT} hộp` : "Chưa có hộp nào"}</h2>{list.length > 0 ? <ul className="qua-minh">{list.map((g) => <li key={g.id}><Box k={g.wrap} /><span><small>{KIND[g.kind]}{g.used_at ? ", đã dùng" : g.opened_at ? ", đã mở" : ""}</small>{g.kind === "anh" && <Pic id={g.photo} />}{g.body}</span>{!open && <ConfirmButton className="text" title="Lấy lại hộp này?" text="Đồ trong hộp sẽ mất, bạn có thể gói hộp khác." action="Lấy lại" onConfirm={() => run(() => store.removePresent(g.id))}>Lấy lại</ConfirmButton>}</li>)}</ul> : <p>{open ? `Gói bây giờ thì ${name} mở được ngay.` : `${name} không biết gì cho tới 0:00 ngày ${showDate(b.date)}.`}</p>}</section>
        {list.length < MAX_GIFT && <section className="card stack"><h2>Gói một hộp</h2><form className="stack bao-goi" onSubmit={send}>
          <div className="seg" role="group" aria-label="Loại quà">{(Object.keys(KIND) as Present["kind"][]).map((k) => <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)}>{KIND[k]}</button>)}</div>
          {kind === "phieu" && <div className="chips">{IDEAS.map((x) => <button key={x} type="button" aria-pressed={body === x} onClick={() => setBody(x)}>{x}</button>)}</div>}
          {kind === "anh" && (album.length ? <><p>Chọn một tấm trong album của hai đứa.</p><div className="chon-anh">{album.slice(0, more).map((p) => <button key={p.id} type="button" aria-pressed={photo === p.id} aria-label={p.caption || `Ảnh ngày ${showDate(p.taken_on)}`} onClick={() => setPhoto(p.id)}>{urls[p.id] ? <img src={urls[p.id]} alt="" loading="lazy" /> : null}</button>)}</div>{album.length > more && <button type="button" className="btn soft" onClick={() => setMore((n) => n + 24)}>Xem thêm ảnh</button>}</> : <p>Album chưa có ảnh nào.</p>)}
          <label>{kind === "phieu" ? "Phiếu này đổi được gì?" : kind === "anh" ? "Vài chữ kèm ảnh (không bắt buộc)" : "Lời chúc của bạn"}<textarea rows={3} maxLength={300} value={body} onChange={(e) => setBody(e.target.value)} required={kind !== "anh"} /></label>
          <div className="lam-hang" role="group" aria-label="Giấy gói"><span>Giấy gói</span><div>{WRAP.map((_, i) => <button key={i} type="button" className="o-hinh to" aria-pressed={wrap === i} aria-label={`Kiểu ${i + 1}`} onClick={() => setWrap(i)}><Box k={i} /></button>)}</div></div>
          <div className="actions"><small>Còn {MAX_GIFT - list.length} hộp.</small><button className="btn" disabled={busy || (kind === "anh" ? !photo : !body.trim())}>Gói lại</button></div>
        </form></section>}</>}
    </>);
}
