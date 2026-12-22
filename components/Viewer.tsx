"use client";
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";
import { Comments } from "./Comments";
import { ConfirmButton } from "./ConfirmButton";
import { useApp } from "./Shell";
import { store, errorText } from "@/lib/store";
import { showDate } from "@/lib/dates";
import { notify } from "@/lib/push";
import { nameOf, type Photo } from "@/lib/types";

const HEART = "M12 20.500C2 13.500 2.500 4.500 8 4.500c2 0 3.400 1.200 4 2.600.6-1.400 2-2.600 4-2.600 5.500 0 6 9-4 16Z", told = new Set<string>();
export type Opened = { index: number; src: string; rect: DOMRect; talk?: boolean };
const EASE = "cubic-bezier(.32,.72,0,1)", MAX = 5, still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

/** Xem ảnh toàn màn hình: bấm, lăn chuột hoặc chụm hai ngón để phóng to; vuốt hay phím mũi tên để sang ảnh khác. */
export function Viewer({ photos, opened, onClose, onChanged, onDeleted }: { photos: Photo[]; opened: Opened; onClose(): void; onChanged?(): void; onDeleted?(): void }) {
  const { me, settings } = useApp();
  const dlg = useRef<HTMLDialogElement>(null), stage = useRef<HTMLDivElement>(null), img = useRef<HTMLImageElement>(null);
  const [i, setI] = useState(opened.index), [urls, setUrls] = useState<Record<string, string>>({}), [err, setErr] = useState("");
  const [v, setV] = useState({ s: 1, x: 0, y: 0 }), [drag, setDrag] = useState(false);
  const [mine, setMine] = useState<Record<string, Partial<Pick<Photo, "likes" | "comments">>>>({}), [talk, setTalk] = useState(!!opened.talk);
  const p = photos[i], src = p && (urls[p.id] || (i === opened.index ? opened.src : ""));
  const fingers = useRef(new Map<number, { x: number; y: number }>()), g = useRef({ x: 0, y: 0, d: 0, v, moved: 0, pinched: false }), asked = useRef(new Set<string>());

  useLayoutEffect(() => {
    const d = dlg.current!; if (!d.open) d.showModal();
    const s = stage.current!.getBoundingClientRect(), r = opened.rect;
    if (still() || !img.current || !r.width) return;
    const k = r.width / Math.min(s.width, s.height);
    img.current.animate([{ transform: `translate(${r.x + r.width / 2 - s.x - s.width / 2}px,${r.y + r.height / 2 - s.y - s.height / 2}px) scale(${k})`, borderRadius: "40px" }, { transform: "none" }], { duration: 480, easing: EASE });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    const need = [photos[i], photos[i + 1], photos[i - 1]].filter((x) => x && !asked.current.has(x.id));
    if (!need.length) return;
    need.forEach((x) => asked.current.add(x.id));
    store.urls(need, "full").then((u) => { setUrls((o) => ({ ...o, ...u })); Object.values(u).forEach((x) => { if (x) new Image().src = x; }); })
      .catch((e) => { need.forEach((x) => asked.current.delete(x.id)); setErr(errorText(e)); });
  }, [i, photos]);

  const close = useCallback(() => {
    const d = dlg.current; if (!d?.open) return;
    if (still()) return d.close();
    img.current?.animate([{}, { scale: ".88", opacity: 0 }], { duration: 240, easing: EASE, fill: "forwards" });
    d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: "forwards" }).onfinish = () => d.close();
  }, []);
  const go = (n: number) => {
    setV({ s: 1, x: 0, y: 0 });
    if (i + n < 0 || i + n >= photos.length) return;
    setI(i + n); setErr("");
    if (!still()) img.current?.animate([{ translate: `${n * 70}px 0`, opacity: 0 }, { translate: "0 0", opacity: 1 }], { duration: 380, easing: EASE });
  };
  /** Kích thước ảnh thật sự đang hiện trong khung */
  const shown = () => { const e = img.current, b = stage.current!.getBoundingClientRect(), k = e?.naturalWidth ? Math.min(b.width / e.naturalWidth, b.height / e.naturalHeight) : 0; return { b, w: (e?.naturalWidth ?? 0) * k, h: (e?.naturalHeight ?? 0) * k }; };
  const fit = (s: number, x: number, y: number) => {
    const { b, w, h } = shown(); s = Math.max(1, Math.min(MAX, s));
    const mx = Math.max(0, (w * s - b.width) / 2), my = Math.max(0, (h * s - b.height) / 2);
    return { s, x: Math.max(-mx, Math.min(mx, x)), y: Math.max(-my, Math.min(my, y)) };
  };
  const zoomAt = (s: number, cx: number, cy: number, from = v) => {
    const { b } = shown(), px = cx - b.x - b.width / 2, py = cy - b.y - b.height / 2, k = Math.max(1, Math.min(MAX, s)) / from.s;
    return fit(s, px - (px - from.x) * k, py - (py - from.y) * k);
  };
  const toggle = () => { const { b } = shown(); setV(v.s > 1 ? { s: 1, x: 0, y: 0 } : zoomAt(2.5, b.x + b.width / 2, b.y + b.height / 2)); };

  const begin = () => {
    const f = [...fingers.current.values()], c = f.length > 1 ? { x: (f[0].x + f[1].x) / 2, y: (f[0].y + f[1].y) / 2 } : f[0];
    if (c) Object.assign(g.current, c, { d: f.length > 1 ? Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y) : 0, v });
  };
  const down = (e: PointerEvent) => {
    if (e.button) return;
    stage.current!.setPointerCapture(e.pointerId);
    if (!fingers.current.size) Object.assign(g.current, { moved: 0, pinched: false });
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY }); begin(); setDrag(true);
  };
  const move = (e: PointerEvent) => {
    if (!fingers.current.has(e.pointerId)) return;
    fingers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const f = [...fingers.current.values()], o = g.current;
    if (f.length > 1) { o.pinched = true; return setV(zoomAt((o.v.s * Math.hypot(f[0].x - f[1].x, f[0].y - f[1].y)) / (o.d || 1), o.x, o.y, o.v)); }
    const dx = f[0].x - o.x, dy = f[0].y - o.y; o.moved = Math.max(o.moved, Math.hypot(dx, dy));
    if (o.moved < 8) return;
    setV(o.v.s > 1 ? fit(o.v.s, o.v.x + dx, o.v.y + dy) : { s: 1, x: Math.abs(dx) > Math.abs(dy) ? dx : 0, y: Math.abs(dy) >= Math.abs(dx) ? Math.max(0, dy) : 0 });
  };
  const up = (e: PointerEvent) => {
    if (!fingers.current.delete(e.pointerId)) return;
    if (fingers.current.size) return begin();
    setDrag(false);
    const o = g.current, dx = e.clientX - o.x, dy = e.clientY - o.y;
    if (o.pinched) return;
    if (o.moved < 8) {
      const { b, w, h } = shown(), hit = Math.abs(e.clientX - b.x - b.width / 2 - v.x) <= (w * v.s) / 2 && Math.abs(e.clientY - b.y - b.height / 2 - v.y) <= (h * v.s) / 2;
      if (e.type === "pointercancel") return;
      return hit ? setV(v.s > 1 ? { s: 1, x: 0, y: 0 } : zoomAt(2.5, e.clientX, e.clientY)) : close();
    }
    if (o.v.s > 1) return;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy)) return go(dx < 0 ? 1 : -1);
    if (dy > 110) return close();
    setV({ s: 1, x: 0, y: 0 });
  };
  const likes = p ? mine[p.id]?.likes ?? p.likes : [], said = p ? mine[p.id]?.comments ?? p.comments : 0, liked = likes.includes(me);
  const patch = (id: string, x: Partial<Pick<Photo, "likes" | "comments">>) => setMine((o) => ({ ...o, [id]: { ...o[id], ...x } }));
  async function like() {
    const id = p.id, before = likes; setErr("");
    patch(id, { likes: liked ? likes.filter((x) => x !== me) : [...likes, me] });
    try {
      await store.like(me, id, !liked);
      if (!liked && !told.has(id)) { told.add(id); notify("like", 1, id); } // mỗi ảnh chỉ báo một lần mỗi lượt mở app
    } catch (x) { patch(id, { likes: before }); setErr(errorText(x)); }
  }
  async function remove() {
    try { await store.deletePhoto(p); dlg.current?.close(); onDeleted?.(); } catch (x) { setErr(errorText(x)); }
  }
  if (!p) return null;
  return (
    <dialog ref={dlg} className={talk ? "viewer talking" : "viewer"} aria-label="Xem ảnh" onClose={(e) => { if (e.target !== dlg.current) return; onClose(); if (Object.keys(mine).length) onChanged?.(); }} onCancel={(e) => { if (e.target === dlg.current) { e.preventDefault(); if (talk) setTalk(false); else close(); } }}
      onKeyDown={(e) => { if ((e.target as HTMLElement).closest(".ask, textarea")) return; if (e.key === "ArrowRight") go(1); else if (e.key === "ArrowLeft") go(-1); }}>
      <div className="viewer-bar"><span aria-live="polite">{i + 1} / {photos.length}</span>
        <div><button type="button" className="glass" aria-label={v.s > 1 ? "Thu nhỏ" : "Phóng to"} onClick={toggle}><Icon d={`M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14ZM16 16l5 5M8 11h6${v.s > 1 ? "" : "M11 8v6"}`} /></button>
          <button type="button" className="glass" aria-label="Đóng" onClick={close}><Icon d="M6 6l12 12M18 6 6 18" /></button></div></div>
      <div ref={stage} className={`stage${v.s > 1 ? " zoomed" : ""}`} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}
        onWheel={(e) => setV(zoomAt(v.s * Math.exp(-e.deltaY / 400), e.clientX, e.clientY))}>
        {src ? <img ref={img} src={src} alt={p.caption || `Ảnh ngày ${showDate(p.taken_on)}`} draggable={false} style={{ transform: `translate(${v.x}px,${v.y}px) scale(${v.s})`, transition: drag ? "none" : undefined }} /> : <p>Đang tải ảnh…</p>}
      </div>
      {i > 0 && <button type="button" className="glass prev" aria-label="Ảnh trước" onClick={() => go(-1)}><Icon d="m14 6-6 6 6 6" /></button>}
      {i < photos.length - 1 && <button type="button" className="glass next-photo" aria-label="Ảnh sau" onClick={() => go(1)}><Icon d="m10 6 6 6-6 6" /></button>}
      <div className="viewer-info"><div>{p.caption && <p className="cap">{p.caption}</p>}<p>{[showDate(p.taken_on), p.place, `${nameOf(settings, p.author)} đăng`].filter(Boolean).join(", ")}</p>{err && <p className="err" role="alert">{err}</p>}</div>
        <div className="viewer-do">
          <button type="button" className={liked ? "glass wide like on" : "glass wide like"} aria-pressed={liked} aria-label={`Thả tim, ${likes.length} tim`} onClick={like}><svg key={String(liked)} viewBox="0 0 24 24" aria-hidden="true"><path d={HEART} /></svg>{likes.length > 0 && <span>{likes.length === 2 ? "Cả hai" : nameOf(settings, likes[0])}</span>}</button>
          <button type="button" className="glass wide" aria-expanded={talk} aria-label={`Bình luận, ${said} bình luận`} onClick={() => setTalk(!talk)}><Icon d="M12 20c-1.500 0-3-.3-4.300-.9L3 20l1.300-3.800A7.500 7.500 0 0 1 3 12c0-4.400 4-8 9-8s9 3.600 9 8-4 8-9 8Z" />{said > 0 && <span>{said}</span>}</button>
          {onDeleted && p.author === me && <ConfirmButton className="glass wide" title="Xóa ảnh này?" text="Ảnh sẽ mất hẳn, không lấy lại được." action="Xóa ảnh" onConfirm={remove}>Xóa ảnh</ConfirmButton>}</div></div>
      {talk && <Comments key={p.id} photo={p.id} onCount={(c) => { if (c !== said) patch(p.id, { comments: c }); }} onClose={() => setTalk(false)} />}
    </dialog>
  );
}
