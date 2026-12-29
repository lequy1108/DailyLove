"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useApp } from "@/components/Shell";
import { Closed } from "@/components/BdayCard";
import { useParty } from "@/components/BdayShow";
import { Cake, Top, candleCount } from "@/components/Cake";
import { useNow } from "@/components/NewYear";
import { store, errorText } from "@/lib/store";
import { birthday, showDate } from "@/lib/dates";
import { COT, KEM, MAX_CHU, THAN, TREN, VIEN, bdayAt, plain, type CakeLook } from "@/lib/sinh-nhat";
import { ding } from "@/lib/scene";
import { nameOf } from "@/lib/types";

const Pick = ({ label, children }: { label: string; children: ReactNode }) => <div className="lam-hang" role="group" aria-label={label}><span>{label}</span><div>{children}</div></div>;

export default function CakePage() {
  const { me, settings: s, today } = useApp(), b = birthday(s, today), now = useNow(), [party, load] = useParty(b), open = !!b && now >= bdayAt(b), mine = b?.who === me, name = b ? nameOf(s, b.who) : "";
  const [look, setLook] = useState<CakeLook>(plain), [top, setTop] = useState(1), [busy, setBusy] = useState(false), [msg, setMsg] = useState(""), [err, setErr] = useState(""), ready = useRef(false);
  useEffect(() => { if (party && !ready.current) { ready.current = true; if (party.cake) setLook(party.cake.look); } }, [party]);
  const set = (p: Partial<CakeLook>) => { setLook((l) => ({ ...l, ...p })); setMsg(""); ding(Object.values(p)[0] as number % 6 || 0); };
  const save = async () => { setBusy(true); setErr(""); try { await store.saveCake(me, { ...look, chu: look.chu.trim() }); await load(); setMsg(`Đã cất vào tủ lạnh. ${name} chưa biết gì đâu.`); ding(5); } catch (x) { setErr(errorText(x)); } setBusy(false); };
  if (!b || (mine && !open)) return <><h1>Bánh kem</h1><Closed b={b} me={me} /></>;
  const old = party?.wishes.find((w) => w.year === b.year - 1), wish = party?.wishes.find((w) => w.year === b.year);
  // người kia vẫn làm được bánh muộn nếu tới ngày mà quên
  const making = !mine && (!open || !party?.cake);
  return (
    <>
      <h1>{making ? `Làm bánh cho ${name}` : mine ? "Bánh của bạn" : `Bánh của ${name}`}</h1>
      {err && <p className="err" role="alert">{err}</p>}
      {making ? <section className="card stack lam-banh">
        <div className="ban-lam"><Cake look={look} /></div>
        <Pick label="Số tầng">{[1, 2, 3].map((n) => <button key={n} type="button" className="o-chu" aria-pressed={look.tang === n} onClick={() => set({ tang: n })}>{n}</button>)}</Pick>
        <Pick label="Cốt bánh">{COT.map(([n, c], i) => <button key={n} type="button" className="o-mau" aria-pressed={look.cot === i} onClick={() => set({ cot: i })}><i style={{ background: c }} />{n}</button>)}</Pick>
        <Pick label="Lớp kem">{KEM.map(([n, c], i) => <button key={n} type="button" className="o-mau" aria-pressed={look.kem === i} onClick={() => set({ kem: i })}><i style={{ background: c }} />{n}</button>)}</Pick>
        <Pick label="Viền kem">{VIEN.map((n, i) => <button key={n} type="button" className="o-chu" aria-pressed={look.vien === i} onClick={() => set({ vien: i })}>{n}</button>)}</Pick>
        <Pick label="Thân bánh">{THAN.map((n, i) => <button key={n} type="button" className="o-chu" aria-pressed={look.than === i} onClick={() => set({ than: i })}>{n}</button>)}</Pick>
        <Pick label="Đồ trang trí">{TREN.map((n, i) => <button key={n} type="button" className="o-hinh" aria-pressed={top === i} aria-label={n} title={n} onClick={() => setTop(i)}><svg viewBox="-16 -18 32 32" aria-hidden="true">{i ? <Top k={i} /> : <path d="M-7-9 7 5M7-9-7 5" stroke="currentColor" strokeWidth="2.500" strokeLinecap="round" />}</svg></button>)}</Pick>
        <Pick label="Đặt lên mặt bánh">{look.tren.map((k, i) => <button key={i} type="button" className="o-hinh cho" aria-label={`Vị trí ${i + 1}, đang là ${TREN[k]}`} onClick={() => set({ tren: look.tren.map((v, j) => (j === i ? top : v)) })}><svg viewBox="-16 -18 32 32" aria-hidden="true"><Top k={k} /></svg></button>)}</Pick>
        <label>Chữ trên bánh<input value={look.chu} maxLength={MAX_CHU} placeholder={`Mừng ${name}`} onChange={(e) => { setLook((l) => ({ ...l, chu: e.target.value })); setMsg(""); }} /></label>
        {msg && <p role="status"><b>{msg}</b></p>}
        <div className="actions"><small>{open ? `${name} sẽ thấy ngay.` : `Bưng ra lúc 0:00 ngày ${showDate(b.date)}.`}</small><button type="button" className="btn" disabled={busy} onClick={save}>{party?.cake ? "Lưu lại bánh" : "Cất vào tủ lạnh"}</button></div>
      </section>
      : <section className="card stack lam-banh"><div className="ban-lam"><Cake look={party?.cake?.look ?? { ...plain, chu: name.slice(0, MAX_CHU) }} age={b.age} lit={Array(candleCount(b.age)).fill(true)} /></div><p>{party?.cake ? mine ? `${nameOf(s, party.cake.author)} tự tay làm cho bạn.` : "Bánh bạn làm đã được bưng ra." : "Bánh của tiệm công viên."}</p></section>}
      {open && <section className="card stack"><h2>Điều ước tuổi {b.age}</h2>{mine ? wish ? <><div className="loi-nhan"><p>{wish.body}</p></div><small>{nameOf(s, me === "a" ? "b" : "a")} chỉ đọc được từ sinh nhật năm sau.</small></> : <p>Bạn chưa cất điều ước nào. Thổi nến ở trang chủ rồi viết nhé.</p> : <p>{name} giữ kín tới sinh nhật năm sau.</p>}</section>}
      {open && old && <section className="card stack"><h2>Điều ước năm ngoái</h2><div className="loi-nhan"><p>{old.body}</p></div></section>}
    </>);
}
