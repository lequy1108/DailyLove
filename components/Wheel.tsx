"use client";
import { useState } from "react";

export function Wheel({ items, onDone }: { items: string[]; onDone(x: string): Promise<void> }) {
  const [turn, setTurn] = useState(0), [pick, setPick] = useState(-1), [stopped, setStopped] = useState(false), [busy, setBusy] = useState(false);
  const n = items.length, step = 360 / n;
  const at = (deg: number, r: number) => { const a = ((deg - 90) * Math.PI) / 180; return `${r * Math.cos(a)} ${r * Math.sin(a)}`; };
  const spin = () => {
    const i = Math.floor(Math.random() * n);
    setPick(i); setTurn(1800 - i * step);
    setTimeout(() => setStopped(true), matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 4100);
  };
  return (
    <div className="wheel">
      <svg viewBox="-110 -118 220 230" role="img" aria-label={`Vòng quay hình phạt: ${items.join(", ")}`}>
        <g className="disc" style={{ transform: `rotate(${turn}deg)` }}>
          {n === 1 ? <circle r="100" fill="var(--o1)" /> : items.map((x, i) => (
            <path key={i} d={`M0 0L${at((i - 0.5) * step, 100)}A100 100 0 0 1 ${at((i + 0.5) * step, 100)}Z`} fill={`var(--o${i === n - 1 && n % 3 === 1 ? 2 : (i % 3) + 1})`} stroke="var(--surface)" strokeWidth="2" />))}
          {items.map((_, i) => <text key={i} transform={`rotate(${i * step}) translate(0 -72)`} textAnchor="middle">{i + 1}</text>)}
        </g>
        <circle r="12" fill="var(--surface)" /><path d="M-9-117H9L0-94Z" fill="var(--ink)" />
      </svg>
      <div>
        <ol>{items.map((x, i) => <li key={i} className={stopped && i === pick ? "hit" : ""}>{x}</li>)}</ol>
        <div aria-live="polite">{stopped && <p className="verdict">Hình phạt: {items[pick]}</p>}</div>
        {stopped
          ? <button className="btn" disabled={busy} onClick={async () => { setBusy(true); await onDone(items[pick]); setBusy(false); }}>Tuyên án</button>
          : <button className="btn" disabled={pick >= 0} onClick={spin}>{pick >= 0 ? "Đang quay…" : "Quay"}</button>}
      </div>
    </div>
  );
}
