"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { Couple } from "./Couple";
import { relight } from "./Bien";
import { Goat, PotFire } from "./Que";
import { useWishes } from "./SkyLanterns";
import { boom, ding, inside, shoot, SKIP, skyNow, toWindow, useLively } from "@/lib/scene";
import { hear, midnight, newYear, tell } from "@/lib/nam-moi";
import { tetSeason } from "@/lib/tet";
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
      else if (kind === "khinh") jump(what!.querySelector(".lac"), [0, 5, -4, 2.5, -1.2, 0].map((d) => ({ transform: `rotate(${d}deg)` })), 3200); // chỉ đung đưa nhẹ
      else if (kind === "doi") { jump(what!.querySelector(".nhun"), [0, -11, 0, -7, 0].map((n) => ({ transform: `translateY(${n}px)` })), 900); const r = what!.getBoundingClientRect(); shoot({ k: "tim", x: r.left + r.width / 2, y: r.top + r.height * 0.15 }); ding(5); }
      else if (kind === "den") { jump(what!.firstElementChild, [0, -14, 11, -7, 0].map((d) => ({ transform: `rotate(${d}deg)` })), 1500); ding(1); }
      // ---- sân nhà quê ngày Tết ----
      else if (kind === "de") { jump(what!.querySelector(".de"), [0, -30, 0, -16, 0].map((n, i) => ({ transform: `translateY(${n}px) rotate(${i % 2 ? -8 : 0}deg)` })), 1100); ding(4); }
      else if (kind === "lan") { jump(what!.querySelector(".lan-dau"), [0, -26, 4, -20, 0].map((n, i) => ({ transform: `translateY(${n}px) rotate(${i % 2 ? -20 : 10}deg)` })), 1300); jump(what!.querySelector(".ong-dia"), [0, 180, 360].map((d) => ({ transform: `rotateY(${d}deg)` })), 1100); ding(2); setTimeout(() => ding(5), 220); }
      else if (kind === "tao") ding(3);
      else if (kind === "nguoi") { what!.querySelectorAll(".nhun-di,.gat").forEach((el, i) => el.animate([0, -7, 0, -4, 0].map((n) => ({ transform: `translateY(${n}px)` })), { duration: 800, delay: i * 90, easing: "ease-in-out" })); const r = what!.getBoundingClientRect(); shoot({ k: "tim", x: r.left + r.width / 2, y: r.top + 8 }); ding(4); }
      else if (kind === "dao") { jump(what!.querySelector(".cay-dao"), [0, 3, -3, 2, -1, 0].map((d) => ({ transform: `rotate(${d}deg)` })), 1300); const r = what!.getBoundingClientRect(); shoot({ k: "dao", x: r.left + r.width / 2, y: r.top + r.height * 0.4, w: r.width }); ding(1); }
      else if (kind === "noi") { const r = what!.getBoundingClientRect(); shoot({ k: "lua", x: r.left + r.width / 2, y: r.bottom - r.height * 0.12 }); ding(0); }
      // ---- bãi biển Valentine ----
      else if (kind === "nen") { relight(what!); const r = what!.getBoundingClientRect(); [0, 1, 2, 3].forEach((i) => setTimeout(() => { ding(i + 1); shoot({ k: "tim", x: r.left + r.width * (0.2 + i * 0.2), y: r.top + r.height * 0.4 }); }, 500 + i * 260)); }
      else if (kind === "cua") { jump(what!.querySelector(".cua-lac"), [0, -22, 0, -12, 0].map((n, i) => ({ transform: `translateY(${n}px) rotate(${[0, -12, 0, 12, 0][i]}deg)` })), 900); const r = what!.getBoundingClientRect(); shoot({ k: "tim", x: r.left + r.width / 2, y: r.top }); ding(4); }
      else if (kind === "ca") { document.querySelectorAll(".ca-nhay,.ca-tim").forEach((el) => el.getAnimations().forEach((a) => { a.currentTime = 0; })); ding(3); setTimeout(() => ding(5), 260); }
      else if (kind === "dua") { jump(what!.querySelector(".tan-dua"), [0, 6, -5, 3, -1.5, 0].map((d) => ({ transform: `rotate(${d}deg)` })), 1500); ding(0); }
      // ---- công viên sinh nhật ----
      else if (kind === "ngua" || kind === "tau") { const l = what!.getAnimations({ subtree: true }).filter((a) => a.effect && Number((a.effect as KeyframeEffect).getTiming().duration) > 5000), fast = kind === "ngua" ? 7 : 3; l.forEach((a) => { a.playbackRate = fast; }); ding(4); let v = fast; const slow = setInterval(() => { v = Math.max(1, v * 0.94); l.forEach((a) => { a.playbackRate = v; }); if (v <= 1) clearInterval(slow); }, 120); }
      else if (kind === "banh") { jump(what!.querySelector(".banh-to"), [1, 0.9, 1.06, 0.98, 1].map((n) => ({ transform: `scaleY(${n})` })), 750); const r = what!.getBoundingClientRect(); [0, 1, 2].forEach((i) => setTimeout(() => { ding(i + 2); shoot({ k: "hoa", x: r.left + r.width * (0.1 + 0.4 * i), y: r.top - 40 - 40 * (i % 2), p: 0.8 }); }, i * 180)); }
      else if (kind === "lau") { jump(what!.querySelector(".lau"), [1, 0.86, 1.08, 0.97, 1].map((n) => ({ transform: `scaleY(${n})` })), 700); ding(2); }
      else { count++; shoot({ k: "hoa", x, y, p: held < 0.4 ? 0.85 : Math.min(2, 0.9 + held * 0.6), s: held > 1.3 || count % 5 === 0 || document.documentElement.dataset.theme === "valentine" ? "tim" : undefined }); }
    };
    // giữ tay lâu trên nền không được bật bảng chọn của trình duyệt
    const menu = (e: Event) => { if (from && !(e.target as Element).closest?.(SKIP)) e.preventDefault(); };
    addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", off); addEventListener("contextmenu", menu);
    return () => { off(); removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", off); removeEventListener("contextmenu", menu); };
  }, []);
  return <div ref={aim} className="ngam" aria-hidden="true" />;
}

export const useNow = () => { const [now, set] = useState(() => Date.now()); useEffect(() => { let id = 0; const tick = () => { set(Date.now()); id = window.setTimeout(tick, 1000 - (Date.now() % 1000) + 8); }; tick(); return () => clearTimeout(id); }, []); return now; };
const two = (n: number) => String(n).padStart(2, "0");

/** Dãy số ngày, giờ, phút, giây */
export const Countdown = ({ left }: { left: number }) => <div className="dem-so" role="timer" aria-label={`Còn ${Math.floor(left / 86400)} ngày ${Math.floor(left / 3600) % 24} giờ ${Math.floor(left / 60) % 60} phút`}>{([[Math.floor(left / 86400), "ngày"], [Math.floor(left / 3600) % 24, "giờ"], [Math.floor(left / 60) % 60, "phút"], [left % 60, "giây"]] as const).map(([n, t]) => <span key={t}><b key={n}>{two(n)}</b>{t}</span>)}</div>;

/** Thẻ đếm ngược ở trang chủ, kèm lối vào đèn trời */
export function NewYearCard() {
  const { today, me, settings, preview } = useApp(), now = useNow(), year = newYear(today), left = Math.max(0, Math.ceil((midnight(year) - now) / 1000)), list = useWishes(year), other = nameOf(settings, me === "a" ? "b" : "a");
  const mine = list?.filter((w) => w.author === me).length ?? 0, theirs = (list?.length ?? 0) - mine;
  const say = !left ? (list?.length ? "Đã qua giao thừa, mở điều ước của nhau được rồi." : "Chưa có chiếc đèn nào.") : theirs ? `${other} đã thả ${theirs} đèn. ${mine ? `Bạn đã thả ${mine}.` : "Tới lượt bạn đó."}` : mine ? `Bạn đã thả ${mine} đèn. Đang đợi ${other}.` : "Viết một điều ước rồi thả lên trời Hà Nội.";
  return (
    <section className="card dem">
      {left ? <><h2>Còn bao lâu nữa tới {year}?</h2>
        <Countdown left={left} /></>
        : <><h2>Chào năm {year}</h2><button type="button" className="btn" onClick={() => tell("xem")}>Xem lại màn pháo hoa</button></>}
      {left > 0 && preview === "nammoi" && <button type="button" className="btn soft" onClick={() => tell("xem")}>Xem thử màn giao thừa</button>}
      <Link href="/dieu-uoc" className="dem-uoc"><span><b>Đèn trời điều ước</b><small>{say}</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></Link>
    </section>);
}

/** Hai đứa quây quần bên nồi bánh, mâm cỗ và chú dê con, cùng ngắm pháo hoa giao thừa */
const Together = () => <><g transform="translate(-6 0)"><Couple tet /></g><g transform="translate(-152 2) scale(.72)"><PotFire /></g><g transform="translate(136 2)"><path d="M-34 0-28-22H28L34 0Z" fill="#8f4a2a" /><path d="M-40-22H40v-6H-40Z" fill="#c9793f" /><rect x="-34" y="-52" width="26" height="24" rx="4" fill="#3f8a4a" /><path d="M-34-40h26M-21-52v24" stroke="#ffe9a8" strokeWidth="2.500" /><path d="M2-28h30l-5-9H7Z" fill="#fff6e2" /><circle cx="10" cy="-41" r="6" fill="#ffb627" /><circle cx="22" cy="-41" r="6" fill="#e8452f" /><circle cx="16" cy="-50" r="6" fill="#8fc25a" /></g><g transform="translate(174 6) scale(-.8 .8)"><Goat /></g></>;

/** 10 giây cuối và màn chúc mừng lúc 0:00, dùng chung cho Tết dương và Tết ta. Ai mở trang muộn trong ngày đầu năm thì được xem một lần. */
export function Midnight() {
  const { today, theme, settings: s } = useApp(), lively = useLively(), [{ tet, year, first, at, big, SEEN }] = useState(() => { const t = tetSeason(today), y = newYear(today); return theme === "tet" ? { tet: true, year: t.year, first: t.date, at: t.at, big: t.chi, SEEN: "giao-thua-tet" } : { tet: false, year: y, first: `${y}-01-01`, at: midnight(y), big: String(y), SEEN: "giao-thua-da-xem" }; }), now = useNow(), [on, setOn] = useState<false | "that" | "xem">(false), [end, setEnd] = useState(false), done = useRef(false), box = useRef<HTMLDivElement>(null);
  const left = Math.ceil((at - now) / 1000), free = () => !document.hidden && !document.querySelector("dialog[open]");
  useEffect(() => { try { done.current = localStorage.getItem(SEEN) === String(year); } catch {} return hear("xem", () => setOn("xem")); }, [year, SEEN]);
  useEffect(() => { if (!on && !done.current && left <= 0 && left > -86400 && free()) { done.current = true; setOn("that"); } }, [on, left]);
  const close = useCallback(() => setOn(false), []);
  useEffect(() => {
    if (!on) return; const root = document.documentElement; root.dataset.giaoThua = ""; root.dataset.sky = "dem"; setEnd(false); box.current?.focus();
    if (on === "that") try { localStorage.setItem(SEEN, String(year)); } catch {}
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") close(); }, timers: number[] = [], run = (ms: number, f: () => void) => timers.push(window.setTimeout(f, ms)), W = () => innerWidth, H = () => innerHeight, r = (a: number, b: number) => a + Math.random() * (b - a);
    addEventListener("keydown", key); run(lively ? 7000 : 0, () => setEnd(true));
    if (lively) {
      const one = (p = 1, k?: "tim" | "lieu") => { if (!document.hidden) shoot({ k: "hoa", x: W() * r(0.08, 0.92), y: H() * r(0.08, 0.42), p, s: k }); };
      for (let i = 0; i < 5; i++) run(i * 90, () => shoot({ k: "hoa", x: W() * (0.12 + i * 0.19), y: H() * (0.3 - 0.07 * (i % 2)), p: 1.3 }));
      run(1500, () => shoot({ k: "hoa", x: W() / 2, y: H() * 0.22, s: "chu", text: big }));
      for (let i = 0; i < 9; i++) run(3600 + i * 330, () => one(r(0.8, 1.3)));
      run(7400, () => shoot({ k: "hoa", x: W() / 2, y: H() * 0.2, s: "chu", text: `${s.nameA} ♥ ${s.nameB}` }));
      for (let i = 0; i < 70; i++) run(9600 + i * 620 + r(0, 300), () => one(r(0.7, 1.5), i % 6 === 0 ? "tim" : i % 5 === 0 ? "lieu" : undefined));
      for (let i = 0; i < 16; i++) run(53500 + i * 150, () => one(r(1.1, 1.7)));
    }
    return () => { timers.forEach(clearTimeout); removeEventListener("keydown", key); delete root.dataset.giaoThua; if (root.dataset.theme === "nammoi" || root.dataset.theme === "noel" || root.dataset.theme === "tet") root.dataset.sky = skyNow(); };
  }, [on, year, lively, close, s.nameA, s.nameB, big, SEEN]);
  const last = left > 0 && left <= 10; useEffect(() => { if (last && !on) boom(0.5); }, [last, left, on]);
  const day = s.startDate ? daysBetween(s.startDate, first) + 1 : 0;
  return (
    <>
      {last && !on && <div className="dem-cuoi" role="alert"><b key={left}>{left}</b></div>}
      {on && <div ref={box} className={tet ? "giao tet" : "giao"} role="dialog" aria-modal="true" aria-label={`Chúc mừng năm mới ${big}`} tabIndex={-1}>
        <div className="giao-chu"><p>Chúc mừng năm mới</p><strong>{big}</strong><p className="giao-ten">{s.nameA} và {s.nameB}</p>{day > 0 && <p>Hôm nay là ngày thứ {day.toLocaleString("vi-VN")} bên nhau</p>}</div>
        {end && <div className="giao-nut">{tet ? <Link href="/li-xi" className="btn" onClick={close}>Bóc lì xì</Link> : <Link href="/dieu-uoc" className="btn" onClick={close}>Mở điều ước</Link>}<button type="button" className="btn soft" onClick={close}>Về nhà</button></div>}
        {tet ? <svg className="giao-doi" viewBox="-190 -206 380 214" aria-hidden="true"><Together /></svg> : <svg className="giao-doi" viewBox="-118 -206 236 210" aria-hidden="true"><Couple /></svg>}
      </div>}
    </>);
}
