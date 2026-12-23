"use client";
import { useEffect, useRef } from "react";
import type { Theme } from "@/lib/dates";
import { actions, startWeather } from "@/lib/weather";
import { onShot } from "@/lib/scene";

const bus = typeof window === "undefined" ? null : new EventTarget();

/** Lớp hiệu ứng theo chủ đề. `only="sky"`: chỉ phần rơi phía sau, dùng trong cảnh mở thư. */
export function Weather({ theme, only, still }: { theme: Theme; only?: "sky"; still?: boolean }) {
  const sky = useRef<HTMLCanvasElement>(null), front = useRef<HTMLCanvasElement>(null), mover = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let run: ReturnType<typeof startWeather>;
    const act = () => run.act(), start = () => { run?.stop(); run = startWeather(sky.current!, front.current, mover.current, theme, mq.matches || !!still); };
    // chờ data-theme đổi xong để lấy đúng màu
    const id = requestAnimationFrame(() => { start(); mq.addEventListener("change", start); bus?.addEventListener("bam", act); });
    const off = only ? undefined : onShot((s) => run?.shot(s));
    return () => { cancelAnimationFrame(id); mq.removeEventListener("change", start); bus?.removeEventListener("bam", act); off?.(); run?.stop(); };
  }, [theme, only, still]);
  return (
    <>
      <canvas ref={sky} key={`${theme}-s`} className="sky" aria-hidden="true" />
      {!only && <canvas ref={front} key={`${theme}-f`} className="front" aria-hidden="true" />}
      {!only && (theme === "noel" || theme === "thuong") && <div ref={mover} key={theme} className={theme === "noel" ? "mover" : "mover cat"} aria-hidden="true">{theme === "noel" ? <Plow /> : <Cat />}</div>}
    </>
  );
}
export const PlayButton = ({ theme }: { theme: Theme }) => (
  <button type="button" className="play" onClick={() => bus?.dispatchEvent(new Event("bam"))}>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 3.500 11.900 9.100 17.500 11 11.900 12.900 10 18.500 8.100 12.900 2.500 11 8.100 9.100ZM18.500 14.500l.9 2.600 2.600.9-2.600.9-.9 2.600-.9-2.600-2.600-.9 2.600-.9Z" /></svg>{actions[theme]}
  </button>);

const Wheel = ({ x, r }: { x: number; r: number }) => (
  <g transform={`translate(${x} ${148 - r})`}><g className="wheel-turn"><circle r={r} fill="#22302c" /><circle r={r - 3} fill="none" stroke="#3b4c46" strokeWidth="4" strokeDasharray="6 5" /><circle r={r * 0.5} fill="#cfd8d5" /><path d={`M${-r * 0.42} 0H${r * 0.42}M0 ${-r * 0.42}V${r * 0.42}`} stroke="#77857f" strokeWidth="3.500" /></g></g>);
/** Xe dọn tuyết, đầu quay sang phải, mũi lưỡi ủi chạm mép phải khung */
const Plow = () => (
  <svg viewBox="0 0 270 150">
    <path d="M34 108h176v16H34Z" fill="#2b3a35" />
    <path d="M14 46h108v64H30Q14 110 14 94Z" fill="#ff8a2b" /><path d="M14 46h108v12H14Z" fill="#ffb05c" /><path d="M8 38h120v12H8Z" fill="#e06f14" rx="4" />
    <path d="M12 40q10-16 24-10 10-14 26-6 12-10 26 0 18-6 26 8 8 0 10 8Z" fill="#fff" />
    <path d="M36 72c-13-9-9-19-3-19 3 0 5 2 5 4 0-2 2-4 5-4 6 0 10 10-7 19Z" transform="translate(30 14) scale(1.3)" fill="#fff" />
    <path d="M128 24q0-8 8-8h42q9 0 13 8l12 34 18 6q8 3 8 12v38H128Z" fill="#ff8a2b" /><path d="M138 26h36q5 0 7 5l9 27h-52Z" fill="#cfeef8" /><path d="M138 26h16l-12 32h-4Z" fill="#fff" opacity=".6" />
    <circle cx="160" cy="46" r="8" fill="#f7c9a4" /><path d="M150 42q10-14 20 0Z" fill="#ff5d55" /><circle cx="160" cy="34" r="3" fill="#fff" />
    <path d="M128 66h100" stroke="#e06f14" strokeWidth="4" /><rect x="146" y="74" width="16" height="4" rx="2" fill="#a84e08" />
    <circle className="beam" cx="220" cy="84" r="7" fill="#fff6c9" /><path className="beam" d="m226 78 44-14v40l-44-14Z" fill="#fff6c9" opacity=".35" />
    <rect x="148" y="6" width="16" height="11" rx="5" fill="#ffc21f" className="beacon" /><rect x="144" y="14" width="24" height="5" rx="2" fill="#2b3a35" />
    <path d="M206 116h30M206 104l30 6" stroke="#2b3a35" strokeWidth="7" strokeLinecap="round" />
    <path d="M238 82q-18 32 4 66h26q-24-30-14-66 1-5-6-5-8 0-10 5Z" fill="#ffdf69" /><path d="M254 82q-10 36 14 66h-8q-22-30-12-66Z" fill="#fff3b8" /><path d="M236 138h32v10h-26Z" fill="#8c9a95" />
    <Wheel x={52} r={21} /><Wheel x={98} r={21} /><Wheel x={184} r={21} />
  </svg>);
/** Mèo cam đi dạo */
const Leg = ({ x, d, c }: { x: number; d: number; c: string }) => <g transform={`translate(${x} 84)`}><rect className="leg" style={{ animationDelay: `${d}s` }} x="-7" width="14" height="44" rx="7" fill={c} /></g>;
const Cat = () => (
  <svg viewBox="0 0 190 130">
    <path className="cat-tail" d="M34 76C8 70 6 40 22 22" fill="none" stroke="#ffb84d" strokeWidth="13" strokeLinecap="round" />
    <Leg x={52} d={-0.35} c="#eda035" /><Leg x={116} d={0} c="#eda035" /><rect x="26" y="52" width="112" height="50" rx="25" fill="#ffb84d" /><path d="M56 52v18M74 52v22M92 52v18" stroke="#eda035" strokeWidth="6" strokeLinecap="round" />
    <Leg x={42} d={0} c="#ffb84d" /><Leg x={126} d={-0.35} c="#ffb84d" />
    <path d="M112 24 110 2q0-6 6-3l16 12h20l16-12q6-3 6 3l-2 22c8 28-8 44-30 44s-38-16-30-44Z" fill="#ffb84d" transform="translate(6 4)" /><circle cx="140" cy="38" r="4" fill="#1c1c1e" /><circle cx="162" cy="38" r="4" fill="#1c1c1e" /><path d="M148 46h9l-4.500 5Z" fill="#ff6b5e" /><path d="M146 55q4 4 7-1 3 5 7 1M172 46l16-3M172 52l16 3" fill="none" stroke="#1c1c1e" strokeWidth="2.500" strokeLinecap="round" />
  </svg>);
