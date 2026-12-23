"use client";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { PARTS, SLOTS, Snowman } from "@/components/Snowman";
import { store, errorText } from "@/lib/store";
import { paint } from "@/lib/snow";
import { nameOf, type SnowDrawing, type SnowPart, type SnowSlot } from "@/lib/types";

export default function SnowYard() {
  const { me, settings, today } = useApp(), season = Number(today.slice(0, 4)), other = nameOf(settings, me === "a" ? "b" : "a");
  const [err, setErr] = useState("");

  // ---------- Viết lên tuyết ----------
  const c = useRef<HTMLCanvasElement>(null), list = useRef<SnowDrawing[]>([]), live = useRef<number[][]>([]), now = useRef<number[] | null>(null), timer = useRef(0), saving = useRef(false), raf = useRef(0);
  const [count, setCount] = useState({ me: 0, other: 0 }), [state, setState] = useState("");
  const draw = useCallback(() => { cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => { if (c.current) paint(c.current, list.current, live.current); }); }, []);
  const load = useCallback(async () => { const l = await store.drawings(); list.current = l; setCount({ me: l.filter((d) => d.author === me).length, other: l.filter((d) => d.author !== me).length }); draw(); }, [me, draw]);
  const save = useCallback(async () => {
    clearTimeout(timer.current); if (saving.current || now.current || !live.current.length) return; saving.current = true; const part = live.current.slice(); setState("Đang lưu…");
    try { await store.addDrawing(me, part); const l = await store.drawings(); list.current = l; live.current = live.current.slice(part.length); setCount({ me: l.filter((d) => d.author === me).length, other: l.filter((d) => d.author !== me).length }); setState(`Đã lưu. ${other} mở web là thấy.`); setErr(""); draw(); }
    catch (e) { setErr(errorText(e)); setState(""); }
    saving.current = false; if (live.current.length && !now.current) timer.current = window.setTimeout(save, 3000);
  }, [me, other, draw]);
  useEffect(() => {
    load().catch((e) => setErr(errorText(e))); const id = setInterval(() => { if (!document.hidden && !now.current && !saving.current) load().catch(() => {}); }, 10000), out = () => { if (document.hidden) save(); };
    addEventListener("resize", draw); document.addEventListener("visibilitychange", out);
    return () => { clearInterval(id); removeEventListener("resize", draw); document.removeEventListener("visibilitychange", out); save(); };
  }, [load, save, draw]);
  const spot = (e: { clientX: number; clientY: number }) => { const r = c.current!.getBoundingClientRect(), f = (n: number) => Math.max(0, Math.min(1000, Math.round(n * 1000))); return [f((e.clientX - r.left) / r.width), f((e.clientY - r.top) / r.height)]; };
  const down = (e: PointerEvent) => { if (e.button || now.current) return; e.currentTarget.setPointerCapture(e.pointerId); clearTimeout(timer.current); now.current = spot(e); live.current.push(now.current); setState(""); draw(); };
  const move = (e: PointerEvent) => {
    const s = now.current; if (!s) return;
    for (const q of e.nativeEvent.getCoalescedEvents?.() ?? [e.nativeEvent]) { const [x, y] = spot(q); if (Math.hypot(x - s[s.length - 2], y - s[s.length - 1]) >= 7) s.push(x, y); }
    if (s.length > 5000) up(); draw();
  };
  const up = () => { if (!now.current) return; now.current = null; if (JSON.stringify(live.current).length > 30000) save(); else timer.current = window.setTimeout(save, 1200); };
  const clear = async () => { clearTimeout(timer.current); live.current = []; try { await store.clearDrawings(me); await load(); setState("Tuyết đã phủ lại nét của bạn."); } catch (e) { setErr(errorText(e)); } };

  // ---------- Người tuyết ----------
  const [parts, setParts] = useState<SnowPart[] | null>(null), [pick, setPick] = useState<{ slot: SnowSlot; look: number } | null>(null), [busy, setBusy] = useState(false);
  const loadMan = useCallback(() => store.snowman(season).then(setParts), [season]);
  useEffect(() => { loadMan().catch((e) => setErr(errorText(e))); const id = setInterval(() => { if (!document.hidden) loadMan().catch(() => {}); }, 15000); return () => clearInterval(id); }, [loadMan]);
  const run = async (f: () => Promise<void>) => { setBusy(true); setErr(""); try { await f(); setPick(null); } catch (e) { setErr(errorText(e)); } await loadMan().catch(() => {}); setBusy(false); };
  const mine = parts?.find((p) => p.author === me && p.day === today), full = parts?.length === SLOTS.length, free = SLOTS.filter((s) => !parts?.some((p) => p.slot === s));

  return (
    <>
      <h1>Sân tuyết</h1>
      {err && <p className="err" role="alert">{err}</p>}
      <div className="yard">
        <section className="card stack">
          <h2>Viết lên tuyết</h2>
          <canvas ref={c} className="snow-pad" role="img" aria-label={`Mặt tuyết: ${nameOf(settings, me)} vẽ ${count.me} lần, ${other} vẽ ${count.other} lần trong 24 giờ qua`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} />
          <div className="actions"><small role="status">{state || (count.other ? `Có nét vẽ của ${other} ở đây. Tuyết lấp dần sau 24 giờ.` : "Dùng ngón tay vẽ hoặc viết. Tuyết lấp dần sau 24 giờ.")}</small>
            {count.me > 0 && <ConfirmButton className="text" title="Phủ tuyết lên nét của bạn?" text={`Nét của ${other} vẫn còn nguyên.`} action="Phủ tuyết" onConfirm={clear}>Xóa nét của mình</ConfirmButton>}</div>
        </section>
        <section className="card stack">
          <h2>Người tuyết của hai đứa</h2>
          <Snowman parts={parts ?? []} ghost={pick} />
          {parts && (full ? <p><b>Xong rồi!</b> Người tuyết mùa {season} do hai đứa cùng đắp.</p>
            : mine ? <div className="actions"><p>Hôm nay bạn đã đắp <b>{PARTS[mine.slot].name.toLowerCase()}</b>. Mai đắp tiếp nhé, còn {free.length} món.</p><button type="button" className="btn soft" disabled={busy} onClick={() => run(() => store.removePart(season, mine.slot))}>Đổi món khác</button></div>
            : <><p>Mỗi người đắp một món mỗi ngày. Hôm nay bạn chọn gì?</p>
              <div className="chips" role="group" aria-label="Món">{free.map((s) => <button key={s} type="button" aria-pressed={pick?.slot === s} onClick={() => setPick({ slot: s, look: 0 })}>{PARTS[s].name}</button>)}</div>
              {pick && <><div className="chips" role="group" aria-label="Kiểu">{PARTS[pick.slot].looks.map(([n], i) => <button key={n} type="button" aria-pressed={pick.look === i} onClick={() => setPick({ ...pick, look: i })}>{n}</button>)}</div>
                <button type="button" className="btn" disabled={busy} onClick={() => run(() => store.addPart(me, season, pick.slot, pick.look))}>Đắp vào</button></>}</>)}
          {!!parts?.length && <ul className="who-part">{parts.map((p) => <li key={p.slot}><b>{PARTS[p.slot].looks[p.look][0]}</b><small>{nameOf(settings, p.author)}, {p.day.slice(8)}/{p.day.slice(5, 7)}</small></li>)}</ul>}
        </section>
      </div>
    </>
  );
}
