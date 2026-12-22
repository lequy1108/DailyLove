"use client";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { usePopover } from "@/lib/popover";

export type Option = { value: string; label: string; swatch?: string };
type Props = { label: string; hint?: string; options: Option[]; value: string; onChange(v: string): void };

export function Select({ label, hint, options, value, onChange }: Props) {
  const id = useId(), [at, setAt] = useState(0), typed = useRef({ s: "", t: 0 });
  const p = usePopover<HTMLUListElement>((r) => ({ w: Math.max(r.width, 220), h: Math.min(options.length * 48 + 16, 336) }));
  const chosen = options.find((o) => o.value === value) ?? options[0];
  const move = (i: number) => {
    const n = Math.max(0, Math.min(options.length - 1, i));
    setAt(n); document.getElementById(`${id}-${n}`)?.scrollIntoView({ block: "nearest" });
  };
  const choose = (i: number) => { onChange(options[i].value); p.close(); };
  const onKey = (e: KeyboardEvent) => {
    const jump: Record<string, number> = { ArrowDown: at + 1, ArrowUp: at - 1, Home: 0, End: options.length - 1 };
    if (e.key in jump) { e.preventDefault(); move(jump[e.key]); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(at); }
    else if (e.key === "Tab") p.close();
    else if (e.key.length === 1) {
      const k = typed.current, now = Date.now();
      k.s = now - k.t > 700 ? e.key : k.s + e.key; k.t = now;
      const i = options.findIndex((o) => o.label.toLocaleLowerCase("vi").startsWith(k.s.toLocaleLowerCase("vi")));
      if (i >= 0) move(i);
    }
  };
  const swatch = (o: Option) => o.swatch && <i className="swatch" data-theme={o.swatch} />;
  return (
    <div className="field">
      <span className="label" id={`${id}-l`}>{label}</span>
      <button ref={p.trigger} type="button" className="control" id={`${id}-b`} popoverTarget={`${id}-p`} aria-haspopup="listbox" aria-expanded={p.open}
        aria-labelledby={`${id}-l ${id}-v`} aria-describedby={hint ? `${id}-h` : undefined}
        onKeyDown={(e) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); p.pop.current?.showPopover(); } }}>
        {swatch(chosen)}<span id={`${id}-v`}>{chosen.label}</span>
        <svg className="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m8 10 4-4 4 4M8 14l4 4 4-4" /></svg>
      </button>
      <ul ref={p.pop} id={`${id}-p`} popover="auto" className="pop list" role="listbox" tabIndex={-1} aria-labelledby={`${id}-l`} aria-activedescendant={`${id}-${at}`} onKeyDown={onKey}
        onBeforeToggle={(e) => { if (e.newState === "open") p.place(); }}
        onToggle={(e) => { const o = e.newState === "open"; p.setOpen(o); if (o) { p.pop.current?.focus({ preventScroll: true }); move(options.indexOf(chosen)); } else if (document.activeElement === document.body) p.trigger.current?.focus({ preventScroll: true }); }}>
        {options.map((o, i) => (
          <li key={o.value} id={`${id}-${i}`} role="option" aria-selected={o === chosen} className={i === at ? "at" : ""} onPointerMove={() => setAt(i)} onClick={() => choose(i)}>
            {swatch(o)}<span>{o.label}</span>{o === chosen && <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 13 4 4L19 7" /></svg>}
          </li>))}
      </ul>
      {hint && <small id={`${id}-h`}>{hint}</small>}
    </div>
  );
}
