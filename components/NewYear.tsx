"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { Couple } from "./Couple";
import { useWishes } from "./SkyLanterns";
import { boom, ding, inside, shoot, SKIP, skyNow, toWindow, useLively } from "@/lib/scene";
import { hear, midnight, newYear, tell } from "@/lib/nam-moi";
import { daysBetween } from "@/lib/dates";
import { nameOf } from "@/lib/types";

/** Chạm vào Hà Nội: chỗ trống thì bắn pháo hoa, giữ càng lâu nổ càng to. Chạm nhà, đu quay, khinh khí cầu, cụ Rùa, hai bạn nhỏ đều có trò riêng. */
export function NewYearPlay() {
  const aim = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let from: { x: number; y: number; t: number } | null = null, show = 0, count = 0;
    const off = () => { from = null; clearTimeout(show); aim.current?.classList.remove("len"); };
    const down = (e: PointerEvent) => {
      const t = e.target as Element; if (!e.isPrimary || e.button || !t.closest || t.closest(SKIP)) return; from = { x: e.clientX, y: e.clientY, t: performance.now() };
      show = window.setTimeout(() => { const a = aim.current; if (a && from) { a.style.left = `${from.x}px`; a.style.top = `${from.y}px`; a.classList.add("len"); } }, 180);
    };
    const move = (e: PointerEvent) => { if (from && e.isPrimary && Math.hypot(e.clientX - from.x, e.clientY - from.y) > 12) off(); };
    const up = (e: PointerEvent) => {
      if (!from || !e.isPrimary) return; const { x, y, t } = from, held = (performance.now() - t) / 1000; off(); if (getSelection()?.toString()) return;
      const hit = held > 0.4 ? [] : [...document.querySelectorAll("[data-cham]")].filter((el) => !el.closest("dialog") && inside(el, x, y)).reverse(), what = hit.find((el) => el.getAttribute("data-cham") !== "nha") ?? hit.sort((p, q) => toWindow(p, x, y) - toWindow(q, x, y))[0], kind = what?.getAttribute("data-cham");
      const jump = (el: Element | null | undefined, frames: Keyframe[], duration: number) => el?.animate(frames, { duration, easing: "ease-in-out" });
      if (kind === "nha") { what!.classList.toggle("tat"); ding(2); }
      else if (kind === "du") { const a = what!.querySelector(".du-quay")?.getAnimations()[0]; if (a) { a.playbackRate = 16; ding(4); const slow = setInterval(() => { a.playbackRate = Math.max(1, a.playbackRate * 0.93); if (a.playbackRate <= 1.02) { a.playbackRate = 1; clearInterval(slow); } }, 120); } }
      else if (kind === "rua") { jump(what!.querySelector(".cu-rua"), [{ transform: "translateY(46px)" }, { transform: "translateY(0)", offset: 0.14 }, { transform: "translate(-6px,3px) rotate(-3deg)", offset: 0.4 }, { transform: "translate(4px,0) rotate(2deg)", offset: 0.7 }, { transform: "translateY(2px)", offset: 0.88 }, { transform: "translateY(46px)" }], 6500); ding(0); }
      else if (kind === "khinh") { jump(what!.firstElementChild, [{ transform: "none" }, { transform: "translateY(-46px) rotate(7deg)", offset: 0.4 }, { transform: "translateY(-30px) rotate(-6deg)", offset: 0.7 }, { transform: "none" }], 2600); shoot({ k: "tim", x, y }); ding(3); }
      else if (kind === "doi") { jump(what!.querySelector(".nhun"), [0, -11, 0, -7, 0].map((n) => ({ transform: `translateY(${n}px)` })), 900); const r = what!.getBoundingClientRect(); shoot({ k: "tim", x: r.left + r.width / 2, y: r.top + r.height * 0.15 }); ding(5); }
      else if (kind === "den") { jump(what!.firstElementChild, [0, -14, 11, -7, 0].map((d) => ({ transform: `rotate(${d}deg)` })), 1500); ding(1); }
      else { count++; shoot({ k: "hoa", x, y, p: held < 0.4 ? 0.85 : Math.min(2, 0.9 + held * 0.6), s: held > 1.3 || count % 5 === 0 ? "tim" : undefined }); }
    };
    // giữ tay lâu trên nền không được bật bảng chọn của trình duyệt
    const menu = (e: Event) => { if (from && !(e.target as Element).closest?.(SKIP)) e.preventDefault(); };
    addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", off); addEventListener("contextmenu", menu);
    return () => { off(); removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", off); removeEventListener("contextmenu", menu); };
  }, []);
  return <div ref={aim} className="ngam" aria-hidden="true" />;
}

const useNow = () => { const [now, set] = useState(() => Date.now()); useEffect(() => { let id = 0; const tick = () => { set(Date.now()); id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 8); }; tick(); return () => clearTimeout(id); }, []); return now; };
const two = (n: number) => String(n).padStart(2, "0");

/** Thẻ đếm ngược ở trang chủ, kèm lối vào đèn trời */
export function NewYearCard() {
  const { today, me, settings, preview } = useApp(), now = useNow(), year = newYear(today), left = Math.max(0, Math.ceil((midnight(year) - now) / 1000)), list = useWishes(year), other = nameOf(settings, me === "a" ? "b" : "a");
  const mine = list?.filter((w) => w.author === me).length ?? 0, theirs = (list?.length ?? 0) - mine;
  const say = !left ? (list?.length ? "Đã qua giao thừa, mở điều ước của nhau được rồi." : "Chưa có chiếc đèn nào.") : theirs ? `${other} đã thả ${theirs} đèn. ${mine ? `Bạn đã thả ${mine}.` : "Tới lượt bạn đó."}` : mine ? `Bạn đã thả ${mine} đèn. Đang đợi ${other}.` : "Viết một điều ước rồi thả lên trời Hà Nội.";
  return (
    <section className="card dem">
      {left ? <><h2>Còn bao lâu nữa tới {year}?</h2>
        <div className="dem-so" role="timer" aria-label={`Còn ${Math.floor(left / 86400)} ngày ${Math.floor(left / 3600) % 24} giờ ${Math.floor(left / 60) % 60} phút`}>{([[Math.floor(left / 86400), "ngày"], [Math.floor(left / 3600) % 24, "giờ"], [Math.floor(left / 60) % 60, "phút"], [left % 60, "giây"]] as const).map(([n, t]) => <span key={t}><b key={n}>{two(n)}</b>{t}</span>)}</div></>
        : <><h2>Chào năm {year}</h2><button type="button" className="btn" onClick={() => tell("xem")}>Xem lại màn pháo hoa</button></>}
      {left > 0 && preview === "nammoi" && <button type="button" className="btn soft" onClick={() => tell("xem")}>Xem thử màn giao thừa</button>}
      <Link href="/dieu-uoc" className="dem-uoc"><span><b>Đèn trời điều ước</b><small>{say}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></Link>
    </section>);
}

const SEEN = "giao-thua-da-xem";
/** 10 giây cuối và màn chúc mừng lúc 0:00. Ai mở trang muộn trong ngày 1/1 thì được xem một lần. */
export function Midnight() {
  const { today, settings: s } = useApp(), lively = useLively(), [year] = useState(() => newYear(today)), now = useNow(), [on, setOn] = useState<false | "that" | "xem">(false), [end, setEnd] = useState(false), done = useRef(false), box = useRef<HTMLDivElement>(null);
  const left = Math.ceil((midnight(year) - now) / 1000), free = () => !document.hidden && !document.querySelector("dialog[open]");
  useEffect(() => { try { done.current = localStorage.getItem(SEEN) === String(year); } catch {} return hear("xem", () => setOn("xem")); }, [year]);
  useEffect(() => { if (!on && !done.current && left <= 0 && left > -86400 && free()) { done.current = true; setOn("that"); } }, [on, left]);
  const close = useCallback(() => setOn(false), []);
  useEffect(() => {
    if (!on) return; const root = document.documentElement; root.dataset.giaoThua = ""; root.dataset.sky = "dem"; setEnd(false); box.current?.focus();
    if (on === "that") try { localStorage.setItem(SEEN, String(year)); } catch {}
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); }, timers: number[] = [], at = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms)), W = () => innerWidth, H = () => innerHeight, r = (a: number, b: number) => a + Math.random() * (b - a);
    addEventListener("keydown", key); at(lively ? 7000 : 0, () => setEnd(true));
    if (lively) {
      const one = (p = 1, k?: "tim" | "lieu") => { if (!document.hidden) shoot({ k: "hoa", x: W() * r(0.08, 0.92), y: H() * r(0.08, 0.42), p, s: k }); };
      for (let i = 0; i < 5; i++) at(i * 90, () => shoot({ k: "hoa", x: W() * (0.12 + i * 0.19), y: H() * (0.3 - 0.07 * (i % 2)), p: 1.3 }));
      at(1500, () => shoot({ k: "hoa", x: W() / 2, y: H() * 0.22, s: "chu", text: String(year) }));
      for (let i = 0; i < 9; i++) at(3600 + i * 330, () => one(r(0.8, 1.3)));
      at(7400, () => shoot({ k: "hoa", x: W() / 2, y: H() * 0.2, s: "chu", text: `${s.nameA} ♥ ${s.nameB}` }));
      for (let i = 0; i < 70; i++) at(9600 + i * 620 + r(0, 300), () => one(r(0.7, 1.5), i % 6 === 0 ? "tim" : i % 5 === 0 ? "lieu" : undefined));
      for (let i = 0; i < 16; i++) at(53500 + i * 150, () => one(r(1.1, 1.7)));
    }
    return () => { timers.forEach(clearTimeout); removeEventListener("keydown", key); delete root.dataset.giaoThua; if (root.dataset.theme === "nammoi" || root.dataset.theme === "noel") root.dataset.sky = skyNow(); };
  }, [on, year, lively, close, s.nameA, s.nameB]);
  const last = left > 0 && left <= 10; useEffect(() => { if (last && !on) boom(0.5); }, [last, left, on]);
  const day = s.startDate ? daysBetween(s.startDate, `${year}-01-01`) + 1 : 0;
  return (
    <>
      {last && !on && <div className="dem-cuoi" role="alert"><b key={left}>{left}</b></div>}
      {on && <div ref={box} className="giao" role="dialog" aria-modal="true" aria-label={`Chúc mừng năm mới ${year}`} tabIndex={-1}>
        <div className="giao-chu"><p>Chúc mừng năm mới</p><strong>{year}</strong><p className="giao-ten">{s.nameA} và {s.nameB}</p>{day > 0 && <p>Hôm nay là ngày thứ {day.toLocaleString("vi-VN")} bên nhau</p>}</div>
        {end && <div className="giao-nut"><Link href="/dieu-uoc" className="btn" onClick={close}>Mở điều ước</Link><button type="button" className="btn soft" onClick={close}>Về nhà</button></div>}
        <svg className="giao-doi" viewBox="-118 -206 236 210" aria-hidden="true"><Couple /></svg>
      </div>}
    </>);
}
