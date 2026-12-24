"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { createPortal } from "react-dom";
import { PolarBear } from "./PolarBear";
import { drawTurn } from "@/lib/bear3d";
import { ground, shoot, useLively } from "@/lib/scene";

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

const FILL = 150; // giây để tuyết trên ảnh đầy lại
const REACH = 407, HIP = 300; // tầm với khi đứng thẳng và vị trí hông, theo đơn vị của hình vẽ
/** Tuyết dày dần trên từng hàng ảnh. Hàng nào đầy thì gấu Bắc Cực bò ra trên nền tuyết, đứng dậy rung dây cho rụng rồi đi vào. */
export function PhotoSnow({ list }: { list: RefObject<HTMLUListElement | null> }) {
  const bear = useRef<HTMLDivElement>(null), lively = useLively(), [den, setDen] = useState<HTMLElement | null>(null);
  useEffect(() => setDen(document.getElementById("cho-gau")), []);
  useEffect(() => {
    const ul = list.current!, b = bear.current, root = document.documentElement, still = !lively || matchMedia("(prefers-reduced-motion: reduce)").matches; if (!b) return;
    let depth = 0.4; try { const s = JSON.parse(localStorage.getItem("tuyet-day") ?? ""); depth = Math.min(1, s.d + (Date.now() - s.t) / 216e5) || 0; } catch {}
    const pile = new Map<Element, number>(), items = () => [...ul.children] as HTMLElement[], set = (li: HTMLElement, n: number) => { pile.set(li, n); li.style.setProperty("--pile", n.toFixed(3)); };
    const grow = (s: number) => { for (const li of items()) set(li, still ? 0.45 : Math.min(1, (pile.get(li) ?? 0.84 + depth * 0.05 + Math.random() * 0.03) + s / FILL)); };
    grow(0); if (still) { const o = new MutationObserver(() => grow(0)); o.observe(ul, { childList: true }); return () => o.disconnect(); }

    let live = true, busy = false, rest = 0, stopFollow = () => {}; const timers = new Set<number>();
    const wait = (ms: number) => new Promise<void>((ok) => { const id = window.setTimeout(() => { timers.delete(id); ok(); }, ms); timers.add(id); });
    /** Mặt tuyết trung bình dưới chân gấu */
    const snowAt = (x: number, s: number) => { let t = 0; for (let k = 0; k < 7; k++) t += ground.at(x + (90 + k * 38) * s); return t / 7; };
    /** Chỗ gấu đứng: nền tuyết ở đáy màn hình, còn trên điện thoại là mái tuyết của thanh điều hướng. Tính luôn góc đứng cho vừa tầm dây. */
    const spot = (row: HTMLElement[]) => {
      const end = row[row.length - 1].getBoundingClientRect(), dock = document.querySelector(".dock")?.getBoundingClientRect(), roof = !!dock && end.right - 60 < dock.right, w = root.clientWidth;
      const calc = (floor: number) => {
        const high = floor - end.top, s = Math.max(roof ? 0.42 : 0.45, Math.min(roof ? 0.62 : Math.max(1, innerHeight / 850), high / REACH)), up = Math.asin(Math.max(0.24, Math.min(0.95, (high / s - 253) / 164))), hand = 164 * Math.cos(up) + 57;
        return { s, up: (up * 180) / Math.PI, x: Math.min(end.right - 20, w - (hand + 62) * s) + hand * s - HIP * s };
      };
      let floor = roof ? dock.top - 6 : innerHeight - 60, p = calc(floor); if (!roof) { floor = innerHeight - snowAt(p.x, p.s) + 24 * p.s; p = calc(floor); }
      return { ...p, roof, top: end.top, floor };
    };
    const view = (li: HTMLElement) => { const t = li.getBoundingClientRect().top, d = document.querySelector(".dock")?.getBoundingClientRect().top ?? innerHeight; return t > 24 && t < d - 70; };
    const ready = (n: number) => { const l = items().filter((li) => (pile.get(li) ?? 0) >= n && view(li)); if (!l.length) return null; const low = l[l.length - 1]; return items().filter((li) => li.offsetTop === low.offsetTop); };
    const pose = (...c: string[]) => { b.className = ["bear", ...c].join(" "); };
    const show = async (row: HTMLElement[]) => {
      busy = true; const w = root.clientWidth, p = spot(row), out = w + 30, dist = out - p.x, speed = Math.max(127 * p.s, dist / 11), far = dist / speed;
      const go = (x: number, s: number) => { b.style.transition = s ? `transform ${s}s linear` : "none"; b.style.transform = `translateX(${x}px)`; };
      // đi theo chỗ cao chỗ thấp của mặt tuyết
      const step = b.firstElementChild as HTMLElement; let y = 0, raf = 0; const follow = () => { const x = b.getBoundingClientRect().left, to = (p.roof ? p.floor : innerHeight - snowAt(x, p.s) + 24 * p.s) - 285 * p.s; y = y ? y + (to - y) * 0.08 : to; step.style.transform = `translateY(${y.toFixed(1)}px)`; if (live && busy) raf = requestAnimationFrame(follow); }; stopFollow = () => cancelAnimationFrame(raf);
      b.style.setProperty("--b", `${420 * p.s}px`); b.style.setProperty("--up", `${p.up.toFixed(1)}deg`); b.style.setProperty("--step", `${((203 * p.s) / speed).toFixed(2)}s`); pose("walk"); go(out, 0); b.getBoundingClientRect(); follow(); go(p.x, far);
      // xoay người tại chỗ: canvas thay hình vẽ nghiêng trong lúc quay
      const around = () => new Promise<void>((ok) => {
        const c = b.querySelector("canvas")!, g = c.getContext("2d")!, k = p.s * Math.min(2, devicePixelRatio || 1), t0 = performance.now(); c.width = Math.ceil(420 * k); c.height = Math.ceil(320 * k);
        const draw = () => { if (!live) return ok(); const t = Math.min(1, (performance.now() - t0) / 1900); g.setTransform(k, 0, 0, k, 0, 0); g.clearRect(0, 0, 420, 320); drawTurn(g, t); if (t === 0 || !b.classList.contains("spin")) pose("spin"); if (t < 1) requestAnimationFrame(draw); else ok(); }; draw();
      });
      const leave = async () => { pose("calm"); await wait(620); if (!live) return; await around(); if (!live) return; pose("walk", "turn"); go(out + 40, far); await wait(far * 1000); if (!live) return; pose(); busy = false; };
      await wait(far * 1000); if (!live) return; pose("sniff"); await wait(800); if (!live) return;
      // trong lúc gấu đi, nếu bạn đã cuộn trang hay mở ảnh thì gấu ngửi một cái rồi về, lát nữa quay lại
      if (Math.abs(row[0].getBoundingClientRect().top - p.top) > 34 || document.querySelector("dialog[open]")) { rest = 8; return leave(); }
      pose("stand"); await wait(1250); if (!live) return;
      pose("stand", "tug"); row.forEach((li) => li.classList.add("sway"));
      [...row].reverse().forEach((li, i) => wait(320 + i * 200).then(() => { if (!live) return; const r = li.getBoundingClientRect(); set(li, 0); shoot({ k: "rung", x: r.left, y: r.top - 14, w: r.width, h: 26 }); }));
      await wait(1100 + row.length * 200); if (!live) return; row.forEach((li) => li.classList.remove("sway")); pose("stand", "snowy"); await wait(700); if (!live) return;
      pose("snowy"); await wait(820); if (!live) return; shoot({ k: "rung", x: p.x + 20 * p.s, y: p.floor - 40, w: 150 * p.s, h: 24 }); await wait(500); if (!live) return; // hạ hai chân trước xuống tuyết
      pose("snowy", "brr"); await wait(420); if (!live) return; shoot({ k: "rung", x: p.x, y: p.floor - 250 * p.s, w: 150 * p.s, h: 30 }); pose("brr"); await wait(520); if (!live) return; pose("sniff"); await wait(500); if (!live) return; await leave();
    };
    const id = setInterval(() => {
      if (document.hidden) return; grow(1); if (rest) rest--; const icy = document.querySelector<HTMLElement>(".frost")?.style.opacity === "1";
      // sắp tới lượt gấu thì băng nhường, không thì để yên màn hình sẽ đóng băng trước và gấu không bao giờ ra
      if (busy || (!icy && ready(0.6))) root.dataset.gau = ""; else delete root.dataset.gau;
      if (busy || rest || icy || document.querySelector("dialog[open],:popover-open")) return;
      const row = ready(0.98); if (row && row.every((li) => (pile.get(li) ?? 0) > 0.9)) show(row);
    }, 1000);
    return () => { live = false; stopFollow(); clearInterval(id); timers.forEach(clearTimeout); items().forEach((li) => li.classList.remove("sway")); delete root.dataset.gau; };
  }, [list, lively, den]);
  return den && createPortal(<div ref={bear} className="bear" aria-hidden="true"><div><PolarBear /><canvas /></div></div>, den);
}
