"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { DateField } from "./DateField";
import { store, errorText } from "@/lib/store";
import { compress } from "@/lib/image";
import { notify } from "@/lib/push";
import type { Slot } from "@/lib/types";

type Item = { id: string; file: File; url: string };
const dayOf = (f: File) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(f.lastModified);
const isImage = (f: File) => f.type.startsWith("image/") || /\.(heic|heif)$/i.test(f.name);
const hasFiles = (e: { dataTransfer: DataTransfer | null }) => !!e.dataTransfer?.types.includes("Files");

/** Nút "Chọn ảnh" và popup đăng ảnh. Kéo ảnh vào bất cứ đâu trên trang cũng mở popup. */
export function UploadDialog({ me, today, onDone }: { me: Slot; today: string; onDone(): void }) {
  const dlg = useRef<HTMLDialogElement>(null), input = useRef<HTMLInputElement>(null), depth = useRef(0), itemsRef = useRef<Item[]>([]);
  const [items, setItems] = useState<Item[]>([]), [over, setOver] = useState(false), [day, setDay] = useState(today);
  const [progress, setProgress] = useState<[number, number] | null>(null), [err, setErr] = useState("");
  const busy = !!progress, busyRef = useRef(false); busyRef.current = busy;
  const save = (next: Item[]) => { itemsRef.current = next; setItems(next); };

  const add = useCallback((list: Iterable<File>) => {
    if (busyRef.current) return;
    const old = itemsRef.current, all = [...list], fresh = all.filter((f) => isImage(f) && !old.some((o) => o.file.name === f.name && o.file.size === f.size && o.file.lastModified === f.lastModified));
    setErr(all.every(isImage) ? "" : "Chỉ treo được ảnh thôi, mình đã bỏ qua các tệp khác.");
    if (!fresh.length) return;
    if (!old.length) { const d = dayOf(fresh[0]); setDay(d > today ? today : d); }
    save([...old, ...fresh.map((file) => ({ id: crypto.randomUUID(), file, url: URL.createObjectURL(file) }))]);
  }, [today]);
  const drop1 = (x: Item) => { URL.revokeObjectURL(x.url); save(itemsRef.current.filter((o) => o.id !== x.id)); };
  const open = () => { if (!dlg.current?.open) dlg.current?.showModal(); };

  useEffect(() => {
    const enter = (e: globalThis.DragEvent) => { if (!hasFiles(e)) return; depth.current++; setOver(true); if (!dlg.current?.open && !document.querySelector("dialog[open]")) dlg.current?.showModal(); };
    const leave = (e: globalThis.DragEvent) => { if (!hasFiles(e)) return; depth.current = Math.max(0, depth.current - 1); if (!depth.current) setOver(false); };
    const hover = (e: globalThis.DragEvent) => { if (hasFiles(e)) e.preventDefault(); };
    const drop = (e: globalThis.DragEvent) => { if (!hasFiles(e)) return; e.preventDefault(); depth.current = 0; setOver(false); if (dlg.current?.open) add(e.dataTransfer!.files); };
    const on = { dragenter: enter, dragleave: leave, dragover: hover, drop } as const;
    for (const k in on) window.addEventListener(k as keyof typeof on, on[k as keyof typeof on]);
    return () => { for (const k in on) window.removeEventListener(k as keyof typeof on, on[k as keyof typeof on]); itemsRef.current.forEach((x) => URL.revokeObjectURL(x.url)); };
  }, [add]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); if (busy || !items.length) return;
    const form = e.currentTarget, f = new FormData(form), total = items.length;
    const meta = { caption: String(f.get("caption")).trim(), place: String(f.get("place")).trim(), taken_on: day };
    setErr(""); let done = 0;
    try {
      for (let i = 0; i < total; i++) {
        setProgress([i, total]);
        const x = itemsRef.current[0], { full, thumb } = await compress(x.file);
        await store.addPhoto(me, full, thumb, meta);
        drop1(x); done++;
      }
      form.reset(); dlg.current?.close();
    } catch (x) { setErr(errorText(x)); }
    setProgress(null); onDone();
    if (done) notify("photo", done);
  }
  const cancel = () => { items.forEach((x) => URL.revokeObjectURL(x.url)); save([]); setErr(""); dlg.current?.close(); };

  return (
    <>
      <button type="button" className="btn" onClick={open}>Thêm ảnh</button>
      <dialog ref={dlg} className="upload" aria-labelledby="up-title" onCancel={(e) => { if (busy) e.preventDefault(); }} onClick={(e) => { if (e.target === dlg.current && !busy && !items.length) dlg.current?.close(); }}>
        <form className="upload-in" onSubmit={submit}>
          <div className="upload-head"><h2 id="up-title">{items.length ? `${items.length} ảnh sắp được treo` : "Treo ảnh lên dây"}</h2>
            <button type="button" className="round" aria-label="Đóng" disabled={busy} onClick={cancel}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button></div>
          <label className={`drop${over ? " over" : ""}${items.length ? " small" : ""}`}>
            <svg viewBox="0 0 64 48" aria-hidden="true"><rect x="6" y="10" width="34" height="30" rx="8" transform="rotate(-8 23 25)" /><rect x="24" y="8" width="34" height="30" rx="8" transform="rotate(7 41 23)" /><path d="M41 16v14M34 23h14" /></svg>
            <span><b>{over ? "Thả ảnh vào đây" : items.length ? "Thêm ảnh nữa" : "Kéo ảnh vào đây"}</b><small>{over ? "Buông chuột là được" : "hoặc bấm để chọn từ máy"}</small></span>
            <input ref={input} type="file" accept="image/*" multiple disabled={busy} onChange={(e) => { add(e.target.files ?? []); e.target.value = ""; }} />
          </label>
          {err && <p className="err" role="alert">{err}</p>}
          {items.length > 0 && <>
            <ul className="thumbs">{items.map((x) => (
              <li key={x.id}><span>{x.file.name}</span><img src={x.url} alt={x.file.name} onError={(e) => { e.currentTarget.hidden = true; }} />
                <button type="button" aria-label={`Bỏ ${x.file.name}`} disabled={busy} onClick={() => drop1(x)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg></button></li>))}</ul>
            <label>Chú thích{items.length > 1 && " chung"}<input name="caption" maxLength={500} placeholder="Hôm đó mưa to mà vẫn đi" /></label>
            <div className="row"><DateField label="Ngày chụp" required max={today} value={day} onChange={setDay} /><label>Ở đâu<input name="place" maxLength={120} placeholder="Đà Lạt" /></label></div>
            {progress && <progress value={progress[0]} max={progress[1]} aria-label="Tiến độ đăng ảnh" />}
            <div className="actions"><button className="btn" disabled={busy}>{progress ? `Đang treo ${progress[0] + 1}/${progress[1]}…` : "Treo ảnh"}</button><button type="button" className="btn soft" disabled={busy} onClick={cancel}>Thôi</button></div>
          </>}
        </form>
      </dialog>
    </>
  );
}
