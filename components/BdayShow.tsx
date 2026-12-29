"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { Cake, candleCount } from "./Cake";
import { useNow } from "./NewYear";
import { usePoll } from "./TetCard";
import { store, errorText } from "@/lib/store";
import { hear } from "@/lib/nam-moi";
import { boom, ding, shoot, sing, skyNow, useLively } from "@/lib/scene";
import { bdayAt, plain, type Party } from "@/lib/sinh-nhat";
import type { Bday } from "@/lib/dates";
import { nameOf } from "@/lib/types";

const SEEN = "sinh-nhat-da-xem";
export const useParty = (b: Bday | null, every = 30000) => usePoll<Party>(useCallback(() => (b ? store.party(b.who, b.year) : Promise.reject(new Error())), [b?.who, b?.year]), every); // eslint-disable-line react-hooks/exhaustive-deps

/** Nghe hơi thổi qua micro. Âm thanh chỉ được đo độ lớn ngay trên máy, không ghi lại, không gửi đi */
async function listen(puff: () => void) {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } }), ac = new AudioContext(), an = ac.createAnalyser(), data = new Uint8Array(1024); an.fftSize = 1024; ac.createMediaStreamSource(stream).connect(an);
  let raf = 0, last = performance.now(), held = 0, wait = 0, calm = 0.02;
  const loop = (now: number) => { raf = requestAnimationFrame(loop); const dt = Math.min(100, now - last); last = now; an.getByteTimeDomainData(data); let sum = 0; for (const v of data) sum += ((v - 128) / 128) ** 2; const loud = Math.sqrt(sum / data.length); if (loud < calm * 2) calm += (loud - calm) * 0.02;
    held = loud > Math.max(0.09, calm * 3.5) ? held + dt : 0; wait -= dt; if (held > 110 && wait <= 0) { wait = 170; puff(); } };
  raf = requestAnimationFrame(loop); return () => { cancelAnimationFrame(raf); stream.getTracks().forEach((t) => t.stop()); ac.close().catch(() => {}); };
}

/** Đếm 10 giây cuối rồi bưng bánh ra lúc 0:00. Người có sinh nhật thổi nến và ước, người kia xem pháo hoa cùng */
export function BdayShow({ star }: { star: Bday }) {
  const { me, settings: s, today } = useApp(), lively = useLively(), now = useNow(), at = bdayAt(star), left = Math.ceil((at - now) / 1000), mine = me === star.who, name = nameOf(s, star.who), key = `${star.who}${star.year}`;
  const [on, setOn] = useState<false | "that" | "xem">(false), [out, setOut] = useState<number[]>([]), [step, setStep] = useState<"nen" | "uoc" | "xong">("nen"), [mic, setMic] = useState<"" | "xin" | "nghe" | "loi">(""), [wish, setWish] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState(""), [said, setSaid] = useState(false);
  const box = useRef<HTMLDivElement>(null), done = useRef(false), stop = useRef<() => void>(() => {}), hush = useRef<() => void>(() => {}), [party, load] = useParty(star, 60000);
  const total = candleCount(star.age), open = left <= 0, look = party?.cake?.look ?? { ...plain, chu: name.slice(0, 22) }, baker = party?.cake ? nameOf(s, party.cake.author) : "", wished = party?.wishes.some((w) => w.author === me && w.year === star.year) ?? false;
  const quiet = useCallback(() => { stop.current(); stop.current = () => {}; }, []);
  const close = useCallback(() => { quiet(); hush.current(); setOn(false); }, [quiet]);
  useEffect(() => { try { done.current = localStorage.getItem(SEEN) === key; } catch {} return hear("xem", () => setOn("xem")); }, [key]);
  useEffect(() => { if (!on && !done.current && left <= 0 && left > -2 * 86400 && !document.hidden && !document.querySelector("dialog[open]")) { done.current = true; load(); setOn("that"); } }, [on, left, load]);
  useEffect(() => {
    if (!on) return; const root = document.documentElement; root.dataset.giaoThua = ""; root.dataset.sky = "dem"; setOut([]); setStep(mine ? "nen" : "xong"); setMic(""); setErr(""); setSaid(false); box.current?.focus(); hush.current = sing();
    if (on === "that") try { localStorage.setItem(SEEN, key); } catch {}
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") close(); }, timers: number[] = []; addEventListener("keydown", esc);
    if (lively && !mine) { for (let i = 0; i < 30; i++) timers.push(window.setTimeout(() => { if (!document.hidden) shoot({ k: "hoa", x: innerWidth * (i % 2 ? 0.06 + Math.random() * 0.26 : 0.68 + Math.random() * 0.26), y: innerHeight * (0.08 + Math.random() * 0.34), p: 0.8 + Math.random() * 0.6, s: i % 4 === 0 ? "tim" : undefined }); }, 3000 + i * 800)); }
    return () => { timers.forEach(clearTimeout); removeEventListener("keydown", esc); quiet(); hush.current(); delete root.dataset.giaoThua; if (root.dataset.theme === "sinhnhat") root.dataset.sky = skyNow(); };
  }, [on, mine, lively, key, close, quiet]);
  // ---- thổi nến ----
  const blow = useCallback((l: number[]) => setOut((o) => { const add = l.filter((i) => i < total && !o.includes(i)); if (!add.length) return o; ding(add[0] % 6); return [...o, ...add]; }), [total]);
  const puff = useCallback(() => setOut((o) => { const rest = Array.from({ length: total }, (_, i) => i).filter((i) => !o.includes(i)); if (!rest.length) return o; ding(rest.length % 6); return [...o, rest[Math.floor(Math.random() * rest.length)]]; }), [total]);
  useEffect(() => {
    if (!on || step !== "nen" || out.length < total) return; quiet(); setMic("");
    const t = [window.setTimeout(() => { boom(0.7); if (lively) { [0.14, 0.86, 0.22, 0.78, 0.1, 0.9].forEach((x, i) => setTimeout(() => shoot({ k: "hoa", x: innerWidth * x, y: innerHeight * (0.14 + 0.07 * i), p: 1.1, s: i % 2 ? "tim" : undefined }), 500 + i * 320)); } }, 500), window.setTimeout(() => { setStep(wished ? "xong" : "uoc"); }, 1900)];
    return () => t.forEach(clearTimeout);
  }, [on, step, out.length, total, lively, wished, quiet]);
  const near = (x: number, y: number, r: number) => { const l: number[] = []; box.current?.querySelectorAll("[data-nen]").forEach((el) => { const q = el.getBoundingClientRect(); if (Math.hypot(x - q.left - q.width / 2, y - q.top - q.height / 2) < r) l.push(Number(el.getAttribute("data-nen"))); }); if (l.length) blow(l); };
  const useMic = async () => { setMic("xin"); try { const off = await listen(puff); stop.current(); stop.current = off; setMic("nghe"); } catch { setMic("loi"); } };
  const all = () => { for (let i = 0; i < total; i++) setTimeout(puff, i * 130); };
  const send = async (e: FormEvent) => { e.preventDefault(); if (!wish.trim() || busy) return; setBusy(true); setErr(""); try { await store.addBdayWish(me, wish.trim()); await load(); setSaid(true); setStep("xong"); ding(5); } catch (x) { setErr(errorText(x)); } setBusy(false); };
  const gifts = party?.gifts.filter((g) => !g.opened_at).length ?? 0;
  return (
    <>
      {left > 0 && left <= 10 && !on && <div className="dem-cuoi" role="alert"><b key={left}>{left}</b></div>}
      {on && <div ref={box} className="giao sn" role="dialog" aria-modal="true" aria-label={`Chúc mừng sinh nhật ${name}`} tabIndex={-1}>
        <div className="giao-chu"><p>{step === "xong" && mine ? "Tuổi mới thật vui nhé" : "Chúc mừng sinh nhật"}</p><strong>{name}</strong>{star.age > 0 && <p>Tròn {star.age} tuổi{today !== star.date && star.off > 0 ? " hôm qua" : ""}</p>}</div>
        <div className={mine && step === "nen" ? "sn-banh thoi" : "sn-banh"} onPointerDown={(e) => { if (step === "nen") near(e.clientX, e.clientY, 34); }} onPointerMove={(e) => { if (step === "nen" && Math.hypot(e.movementX, e.movementY) > 1.5) near(e.clientX, e.clientY, 30); }}><Cake look={look} age={star.age} lit={Array.from({ length: total }, (_, i) => !out.includes(i))} /></div>
        {step === "nen" && <><p className="sn-loi" role="status">{mic === "nghe" ? "Thổi vào micro đi, hơi dài vào nhé" : mic === "loi" ? "Máy chưa cho dùng micro. Vuốt qua nến cũng tắt." : out.length ? `Còn ${total - out.length} ngọn` : "Nhắm mắt ước một điều, rồi vuốt qua nến để thổi"}</p>
          <div className="giao-nut">{mic !== "nghe" && <button type="button" className="btn" disabled={mic === "xin"} onClick={useMic}>Thổi bằng micro</button>}<button type="button" className="btn soft" onClick={all}>Thổi một hơi</button></div></>}
        {step === "uoc" && (open ? <form className="sn-uoc" onSubmit={send}><label>Bạn vừa ước gì?<textarea rows={2} maxLength={200} value={wish} onChange={(e) => setWish(e.target.value)} /></label><small>Cất kín tới sinh nhật năm sau, lúc đó {nameOf(s, me === "a" ? "b" : "a")} mới đọc được.</small>{err && <p role="alert">{err}</p>}<div className="giao-nut"><button className="btn" disabled={busy || !wish.trim()}>Cất điều ước</button><button type="button" className="btn soft" onClick={() => setStep("xong")}>Giữ trong lòng</button></div></form>
          : <><p className="sn-loi">Tới đúng ngày thì chỗ này để viết điều ước.</p><div className="giao-nut"><button type="button" className="btn soft" onClick={close}>Về nhà</button></div></>)}
        {step === "xong" && <><p className="sn-loi">{mine ? said ? "Điều ước đã cất rồi." : baker ? `Bánh này ${baker} tự tay làm đó.` : "" : `Hôm nay ${name} là nhân vật chính.`}</p><div className="giao-nut">{mine && open && gifts > 0 && <Link href="/hop-qua" className="btn" onClick={close}>Mở quà</Link>}{open && !(mine && gifts > 0) && <Link href="/pinata" className="btn" onClick={close}>Đập piñata</Link>}<button type="button" className="btn soft" onClick={close}>Về nhà</button></div></>}
      </div>}
    </>);
}
