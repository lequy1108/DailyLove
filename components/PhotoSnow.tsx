"use client";
import { useEffect, useRef, type RefObject } from "react";
import { shoot, useLively } from "@/lib/scene";

/** Mảng tuyết đậu trên mép một tấm ảnh. Độ dày lấy từ --pile (0 tới 1) đặt trên <li>. */
export function Drift({ seed }: { seed: number }) {
  const s = seed * 2.7 + 1, top: string[] = [], low: string[] = [];
  for (let x = 0; x <= 200; x += 10) {
    const e = Math.min(1, Math.min(x, 200 - x) / 26), k = Math.sqrt(e * (2 - e));
    top.push(`${x} ${(30 - k * (21 + 4 * Math.sin(x / 23 + s) + 2.5 * Math.sin(x / 9 + s * 2))).toFixed(1)}`);
    low.unshift(`${x} ${(30 + k * (5 + 3 * Math.sin(x / 13 + s * 3) + 2 * Math.sin(x / 6 + s))).toFixed(1)}`);
  }
  const d = `M${top.join("L")}L${low.join("L")}Z`;
  return <svg className="drift" viewBox="0 0 200 42" preserveAspectRatio="none" aria-hidden="true"><path className="under" d={d} transform="translate(0 2.500)" /><path d={d} /></svg>;
}

const Bear = () => (
  <svg viewBox="0 0 200 300" aria-hidden="true">
    <ellipse cx="100" cy="292" rx="70" ry="7" fill="#23405c" opacity=".16" />
    <g className="b-all">
      <g className="b-foot"><path d="M50 262q0-22 26-22t24 24q2 26-26 26-30 0-24-28Z" fill="#e3edf3" stroke="#bccfdb" strokeWidth="3" /><path d="M60 280v7M70 282v7M80 281v7" stroke="#8fa6b5" strokeWidth="3" strokeLinecap="round" /></g>
      <g className="b-foot two"><path d="M100 264q-2-24 24-24t26 22q6 28-24 28-28 0-26-26Z" fill="#e3edf3" stroke="#bccfdb" strokeWidth="3" /><path d="M120 281v7M130 282v7M140 280v7" stroke="#8fa6b5" strokeWidth="3" strokeLinecap="round" /></g>
      <path d="M100 116c44 0 62 44 62 90 0 44-24 66-62 66s-62-22-62-66c0-46 18-90 62-90Z" fill="#f8fbfd" stroke="#bccfdb" strokeWidth="3" /><path d="M100 160c26 0 38 24 38 50 0 28-14 46-38 46s-38-18-38-46c0-26 12-50 38-50Z" fill="#fff" /><circle cx="100" cy="226" r="3" fill="#c4d5e0" />
      <g className="b-arm"><path d="M44 142q16-10 26 4 8 40-6 82-6 14-20 8-14-8-12-24 0-46 12-70Z" fill="#f1f7fa" stroke="#bccfdb" strokeWidth="3" /><path d="M40 222v8M49 225v8M58 223v7" stroke="#8fa6b5" strokeWidth="3" strokeLinecap="round" /></g>
      <g className="b-arm right"><path d="M156 142q-16-10-26 4-8 40 6 82 6 14 20 8 14-8 12-24 0-46-12-70Z" fill="#f1f7fa" stroke="#bccfdb" strokeWidth="3" /><path d="M160 222v8M151 225v8M142 223v7" stroke="#8fa6b5" strokeWidth="3" strokeLinecap="round" /></g>
      <path d="M58 136q42 26 84 0l6 16q-46 28-96 0Z" fill="#ff6056" /><path d="M118 152l22-4 8 44-22 5Z" fill="#e2463d" /><path d="M126 194l22-5" stroke="#fff" strokeWidth="5" strokeDasharray="4 4" />
      <g className="b-head">
        <circle cx="62" cy="58" r="15" fill="#f1f7fa" stroke="#bccfdb" strokeWidth="3" /><circle cx="138" cy="58" r="15" fill="#f1f7fa" stroke="#bccfdb" strokeWidth="3" /><circle cx="62" cy="59" r="7" fill="#c9d9e3" /><circle cx="138" cy="59" r="7" fill="#c9d9e3" />
        <path d="M100 42c34 0 50 22 50 50s-18 52-50 52-50-24-50-52 16-50 50-50Z" fill="#fbfdfe" stroke="#bccfdb" strokeWidth="3" />
        <g className="b-eyes" fill="#1b2230"><circle cx="80" cy="88" r="5" /><circle cx="120" cy="88" r="5" /></g><circle cx="70" cy="104" r="8" fill="#ffb3aa" opacity=".6" /><circle cx="130" cy="104" r="8" fill="#ffb3aa" opacity=".6" />
        <ellipse cx="100" cy="112" rx="25" ry="19" fill="#eaf2f6" /><path d="M89 101q11-6 22 0 0 10-11 12-11-2-11-12Z" fill="#1b2230" /><path d="M100 113v6M90 120q10 8 20 0" fill="none" stroke="#1b2230" strokeWidth="3" strokeLinecap="round" />
        <path className="b-snow" d="M54 62q4-26 26-24 10-18 30-8 20-6 26 12 14 4 10 20-10 8-20 2-12 8-24 0-12 8-24 1-12 8-24-3Z" fill="#fff" stroke="#c6d8e4" strokeWidth="2.500" />
      </g>
    </g>
  </svg>);

const FILL = 150; // giây để tuyết trên ảnh đầy lại
/** Tuyết dày dần trên từng hàng ảnh. Hàng nào đầy thì gấu Bắc Cực ra rung dây cho rụng. */
export function PhotoSnow({ list }: { list: RefObject<HTMLUListElement | null> }) {
  const lane = useRef<HTMLDivElement>(null), bear = useRef<HTMLDivElement>(null), lively = useLively();
  useEffect(() => {
    const ul = list.current!, box = lane.current!, b = bear.current!, still = !lively || matchMedia("(prefers-reduced-motion: reduce)").matches;
    let depth = 0.4; try { const s = JSON.parse(localStorage.getItem("tuyet-day") ?? ""); depth = Math.min(1, s.d + (Date.now() - s.t) / 216e5) || 0; } catch {}
    const pile = new Map<Element, number>(), items = () => [...ul.children] as HTMLElement[], set = (li: HTMLElement, n: number) => { pile.set(li, n); li.style.setProperty("--pile", n.toFixed(3)); };
    const grow = (s: number) => { for (const li of items()) set(li, still ? 0.45 : Math.min(1, (pile.get(li) ?? 0.15 + depth * 0.55 + Math.random() * 0.06) + s / FILL)); };
    grow(0); if (still) { const o = new MutationObserver(() => grow(0)); o.observe(ul, { childList: true }); return () => o.disconnect(); }

    let live = true, busy = false; const timers = new Set<number>();
    const wait = (ms: number) => new Promise<void>((ok) => { const id = window.setTimeout(() => { timers.delete(id); ok(); }, ms); timers.add(id); });
    const seen = (r: DOMRect) => r.top > 40 && r.top < innerHeight - 190;
    const fullRow = () => { const l = items().filter((li) => (pile.get(li) ?? 0) >= 0.98 && seen(li.getBoundingClientRect())); return l.length ? items().filter((li) => li.offsetTop === l[0].offsetTop) : null; };
    const pose = (...c: string[]) => { b.className = ["bear", ...c].join(" "); };
    const show = async (row: HTMLElement[]) => {
      busy = true; const u = box.parentElement!.getBoundingClientRect(), w = document.documentElement.clientWidth, end = row[row.length - 1].getBoundingClientRect(), size = Math.min(170, Math.max(118, end.width * 0.8));
      box.style.left = `${-u.left}px`; box.style.width = `${w}px`; box.style.top = `${end.top - u.top - 90}px`; box.style.height = `${size * 1.5 + 110}px`;
      const stop = Math.min(w - size + 8, end.right - size * 0.62), go = (x: number, s: number) => { b.style.transition = s ? `transform ${s}s linear` : "none"; b.style.transform = `translateX(${x}px)`; };
      b.style.width = `${size}px`; b.style.top = `${90 - size * 0.33}px`; pose("walk"); go(w + 20, 0); b.getBoundingClientRect(); const far = Math.max(1.6, Math.min(3.4, (w + 20 - stop) / 130)); go(stop, far);
      await wait(far * 1000); if (!live) return; pose("up"); await wait(480); if (!live) return;
      pose("up", "tug"); row.forEach((li) => li.classList.add("sway"));
      [...row].reverse().forEach((li, i) => wait(260 + i * 170).then(() => { if (!live) return; const r = li.getBoundingClientRect(); set(li, 0); shoot({ k: "rung", x: r.left, y: r.top - 14, w: r.width, h: 26 }); }));
      await wait(900 + row.length * 170); if (!live) return; row.forEach((li) => li.classList.remove("sway")); pose("snowy"); await wait(700); if (!live) return;
      pose("snowy", "brr"); await wait(420); if (!live) return; { const r = b.getBoundingClientRect(); shoot({ k: "rung", x: r.left + r.width * 0.2, y: r.top + 4, w: r.width * 0.6, h: 24 }); } pose("brr"); await wait(480); if (!live) return;
      pose("wave"); await wait(1500); if (!live) return; pose("walk", "back"); go(w + 20, far); await wait(far * 1000); pose(); busy = false;
    };
    const id = setInterval(() => {
      if (document.hidden) return; grow(1); if (busy || document.querySelector("dialog[open],:popover-open") || document.querySelector<HTMLElement>(".frost")?.style.opacity === "1") return; // màn hình đang đóng băng thì đợi
      const row = fullRow(); if (row) show(row);
    }, 1000);
    return () => { live = false; clearInterval(id); timers.forEach(clearTimeout); items().forEach((li) => li.classList.remove("sway")); };
  }, [list, lively]);
  return <div ref={lane} className="bear-lane" aria-hidden="true"><div ref={bear} className="bear"><Bear /></div></div>;
}
