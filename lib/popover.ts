import { useCallback, useEffect, useRef, useState } from "react";

/** Khung nổi dùng Popover API: tự đóng khi bấm ra ngoài hoặc nhấn Esc, luôn nằm trên cùng. */
export function usePopover<P extends HTMLElement>(size: (trigger: DOMRect) => { w: number; h: number }) {
  const trigger = useRef<HTMLButtonElement>(null), pop = useRef<P>(null);
  const [open, setOpen] = useState(false);
  const sizeRef = useRef(size); sizeRef.current = size;
  const place = useCallback(() => {
    if (!trigger.current || !pop.current) return;
    const r = trigger.current.getBoundingClientRect(), { w, h } = sizeRef.current(r), gap = 8, edge = 12;
    const below = innerHeight - r.bottom - gap - edge, above = r.top - gap - edge, up = below < h && above > below;
    const s = pop.current.style;
    s.width = `${Math.min(w, innerWidth - edge * 2)}px`;
    s.left = `${Math.max(edge, Math.min(r.left, innerWidth - w - edge))}px`;
    s.top = `${Math.max(edge, Math.min(up ? r.top - gap - h : r.bottom + gap, innerHeight - h - edge))}px`;
    s.transformOrigin = up ? "50% 100%" : "50% 0";
  }, []);
  useEffect(() => {
    if (!open) return;
    addEventListener("scroll", place, { passive: true, capture: true }); addEventListener("resize", place);
    return () => { removeEventListener("scroll", place, true); removeEventListener("resize", place); };
  }, [open, place]);
  return { trigger, pop, open, setOpen, place, close: () => pop.current?.hidePopover() };
}
