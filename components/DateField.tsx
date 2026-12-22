"use client";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { fromDay, showDate, toDay, todayVN } from "@/lib/dates";
import { usePopover } from "@/lib/popover";

type Props = { label: string; hint?: string; name?: string; defaultValue?: string; value?: string; onChange?(v: string): void; min?: string; max?: string; required?: boolean };
const WEEK = [["T2", "Thứ Hai"], ["T3", "Thứ Ba"], ["T4", "Thứ Tư"], ["T5", "Thứ Năm"], ["T6", "Thứ Sáu"], ["T7", "Thứ Bảy"], ["CN", "Chủ Nhật"]];
const full = (d: string) => `${WEEK[(toDay(d) + 3) % 7][1]}, ngày ${Number(d.slice(8))} tháng ${Number(d.slice(5, 7))} năm ${d.slice(0, 4)}`;
function addMonths(d: string, n: number) {
  const m = Number(d.slice(0, 4)) * 12 + Number(d.slice(5, 7)) - 1 + n;
  const first = `${String(Math.floor(m / 12)).padStart(4, "0")}-${String((m % 12) + 1).padStart(2, "0")}-01`;
  const y = Math.floor((m + 1) / 12), last = Number(fromDay(toDay(`${y}-${String(((m + 1) % 12) + 1).padStart(2, "0")}-01`) - 1).slice(8));
  return first.slice(0, 8) + String(Math.min(Number(d.slice(8)), last)).padStart(2, "0");
}

/** Ô chọn ngày. Bấm vào tên tháng để nhảy nhanh tới năm, tháng khác. */
export function DateField({ label, hint, name, defaultValue = "", value, onChange, min = "1940-01-01", max = "2060-12-31", required }: Props) {
  const id = useId(), [own, setOwn] = useState(defaultValue), val = value ?? own;
  const [view, setView] = useState<"day" | "month" | "year">("day"), [cur, setCur] = useState("2026-01-01");
  const focusDay = useRef(false);
  const p = usePopover<HTMLDivElement>(() => ({ w: 336, h: 436 }));
  const clamp = (d: string) => (d < min ? min : d > max ? max : d);
  const set = (d: string) => { if (value === undefined) setOwn(d); onChange?.(d); p.close(); };
  const go = (d: string, focus = false) => { focusDay.current = focus; setCur(clamp(d)); };
  useEffect(() => {
    if (!p.open || !focusDay.current) return;
    focusDay.current = false;
    p.pop.current?.querySelector<HTMLElement>(view === "day" ? `[data-d="${cur}"]` : "[data-on=true]")?.focus({ preventScroll: true });
    if (view === "year") p.pop.current?.querySelector("[data-on=true]")?.scrollIntoView({ block: "center" });
  }, [cur, view, p.open, p.pop]);
  const show = (v: typeof view) => { focusDay.current = true; setView(v); };

  const y = Number(cur.slice(0, 4)), m = Number(cur.slice(5, 7)), first = `${cur.slice(0, 8)}01`;
  const start = toDay(first) - ((toDay(first) + 3) % 7), today = todayVN();
  const onKey = (e: KeyboardEvent) => {
    const dow = (toDay(cur) + 3) % 7, by = (n: number) => fromDay(toDay(cur) + n);
    const to: Record<string, () => string> = { ArrowLeft: () => by(-1), ArrowRight: () => by(1), ArrowUp: () => by(-7), ArrowDown: () => by(7), Home: () => by(-dow), End: () => by(6 - dow), PageUp: () => addMonths(cur, -1), PageDown: () => addMonths(cur, 1) };
    if (to[e.key]) { e.preventDefault(); go(to[e.key](), true); }
  };
  const years = Array.from({ length: Number(max.slice(0, 4)) - Number(min.slice(0, 4)) + 1 }, (_, i) => Number(max.slice(0, 4)) - i);
  const Arrow = ({ n }: { n: number }) => {
    const other = addMonths(first, n).slice(0, 7), off = n < 0 ? other < min.slice(0, 7) : other > max.slice(0, 7);
    return <button type="button" className="round" disabled={off} aria-label={n < 0 ? "Tháng trước" : "Tháng sau"} onClick={() => go(addMonths(cur, n))}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={n < 0 ? "m14 6-6 6 6 6" : "m10 6 6 6-6 6"} /></svg></button>;
  };
  return (
    <div className="field">
      <span className="label" id={`${id}-l`}>{label}</span>
      {name && <input type="hidden" name={name} value={val} />}
      <button ref={p.trigger} type="button" className="control" popoverTarget={`${id}-p`} aria-haspopup="dialog" aria-expanded={p.open} aria-labelledby={`${id}-l ${id}-v`} aria-describedby={hint ? `${id}-h` : undefined}>
        <span id={`${id}-v`} className={val ? "" : "empty"}>{val ? showDate(val) : "Chọn ngày"}</span>
        <svg className="chev" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="4" /><path d="M4 10h16M8 3v4M16 3v4" /></svg>
      </button>
      <div ref={p.pop} id={`${id}-p`} popover="auto" className="pop cal" role="dialog" aria-label={`Chọn ngày: ${label}`}
        onBeforeToggle={(e) => { if (e.newState === "open") { p.place(); setView("day"); go(val || today, true); } }}
        onToggle={(e) => p.setOpen(e.newState === "open")}>
        <div className="cal-head">
          <button type="button" className="cal-title" aria-label={`Tháng ${m} năm ${y}, đổi năm và tháng`} onClick={() => show(view === "day" ? "year" : "day")}>
            <span aria-live="polite">{view === "month" ? y : `Tháng ${m}, ${y}`}</span><svg viewBox="0 0 24 24" className={view === "day" ? "" : "turned"} aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></button>
          {view === "day" && <div><Arrow n={-1} /><Arrow n={1} /></div>}
        </div>
        {view === "day" && (
          <table role="grid" aria-label={`Tháng ${m} năm ${y}`} onKeyDown={onKey} key={first}>
            <thead><tr>{WEEK.map(([s, l]) => <th key={s} scope="col" abbr={l}>{s}</th>)}</tr></thead>
            <tbody>{[0, 1, 2, 3, 4, 5].map((w) => <tr key={w}>{WEEK.map((_, i) => {
              const d = fromDay(start + w * 7 + i);
              if (d.slice(0, 7) !== cur.slice(0, 7)) return <td key={d} />;
              return <td key={d} aria-selected={d === val}><button type="button" data-d={d} tabIndex={d === cur ? 0 : -1} disabled={d < min || d > max} aria-label={full(d)} aria-current={d === today ? "date" : undefined} className={d === val ? "sel" : ""} onClick={() => set(d)}>{Number(d.slice(8))}</button></td>;
            })}</tr>)}</tbody>
          </table>)}
        {view === "year" && <div className="cells years">{years.map((n) => <button type="button" key={n} data-on={n === y} className={n === y ? "sel" : ""} onClick={() => { setCur(clamp(addMonths(cur, (n - y) * 12))); show("month"); }}>{n}</button>)}</div>}
        {view === "month" && <div className="cells months">{Array.from({ length: 12 }, (_, i) => { const k = `${y}-${String(i + 1).padStart(2, "0")}`; return <button type="button" key={i} data-on={i + 1 === m} disabled={k < min.slice(0, 7) || k > max.slice(0, 7)} className={i + 1 === m ? "sel" : ""} onClick={() => { setCur(clamp(addMonths(cur, i + 1 - m))); show("day"); }}>Tháng {i + 1}</button>; })}</div>}
        <div className="cal-foot">
          {!required && val ? <button type="button" className="text" onClick={() => set("")}>Bỏ ngày</button> : <span />}
          {today >= min && today <= max && <button type="button" className="text" onClick={() => set(today)}>Hôm nay</button>}
        </div>
      </div>
      {hint && <small id={`${id}-h`}>{hint}</small>}
    </div>
  );
}
