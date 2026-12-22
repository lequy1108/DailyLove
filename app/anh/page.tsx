"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/components/Shell";
import { Hang } from "@/components/Hang";
import { DateField } from "@/components/DateField";
import { ConfirmButton } from "@/components/ConfirmButton";
import { store, errorText } from "@/lib/store";
import { compress } from "@/lib/image";
import { showDate } from "@/lib/dates";
import { nameOf, type Photo } from "@/lib/types";

const fileDay = (f: File) => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(f.lastModified);

export default function Album() {
  const { me, settings, today } = useApp();
  const [photos, setPhotos] = useState<Photo[] | null>(null), [show, setShow] = useState(48);
  const [files, setFiles] = useState<File[]>([]), [day, setDay] = useState(today);
  const [busy, setBusy] = useState(""), [err, setErr] = useState("");
  const [open, setOpen] = useState<Photo | null>(null), [full, setFull] = useState("");
  const dlg = useRef<HTMLDialogElement>(null), input = useRef<HTMLInputElement>(null);
  const load = useCallback(() => store.photos().then(setPhotos).catch((e) => setErr(errorText(e))), []);
  useEffect(() => { load(); }, [load]);

  const reset = () => { setFiles([]); if (input.current) input.current.value = ""; };
  async function upload(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr("");
    const f = new FormData(e.currentTarget);
    const meta = { caption: String(f.get("caption")).trim(), place: String(f.get("place")).trim(), taken_on: day };
    const left = [...files];
    try {
      while (left.length) {
        setBusy(`Đang treo ${files.length - left.length + 1}/${files.length}…`);
        const { full, thumb } = await compress(left[0]);
        await store.addPhoto(me, full, thumb, meta);
        left.shift();
      }
      reset();
    } catch (x) { setErr(errorText(x)); setFiles(left); }
    setBusy(""); load();
  }
  async function view(p: Photo) {
    setOpen(p); setFull(""); dlg.current?.showModal();
    try { setFull((await store.urls([p], "full"))[p.id]); } catch (x) { setErr(errorText(x)); }
  }
  async function remove() {
    if (!open) return;
    try { await store.deletePhoto(open); } catch (x) { setErr(errorText(x)); }
    dlg.current?.close(); load();
  }

  const months = new Map<string, Photo[]>();
  photos?.slice(0, show).forEach((p) => { const k = p.taken_on.slice(0, 7); months.set(k, [...(months.get(k) ?? []), p]); });
  return (
    <>
      <div className="head"><h1>Ảnh của hai đứa</h1>
        <label className="btn pick">Chọn ảnh<input ref={input} type="file" accept="image/*" multiple disabled={!!busy} onChange={(e) => { const l = [...(e.target.files ?? [])]; setFiles(l); if (l[0]) setDay(fileDay(l[0])); }} /></label></div>
      {files.length > 0 && (
        <form className="card stack" onSubmit={upload}>
          <h2>{files.length} ảnh sắp được treo</h2>
          <label>Chú thích<input name="caption" maxLength={500} placeholder="Hôm đó mưa to mà vẫn đi" /></label>
          <div className="row"><DateField label="Ngày chụp" required max={today} value={day} onChange={setDay} />
            <label>Ở đâu<input name="place" maxLength={120} placeholder="Đà Lạt" /></label></div>
          <div className="actions"><button className="btn" disabled={!!busy}>{busy || "Treo ảnh"}</button><button type="button" className="btn soft" disabled={!!busy} onClick={reset}>Thôi</button></div>
        </form>)}
      {err && <p className="err" role="alert">{err}</p>}
      {photos?.length === 0 && !files.length && <div className="card blank"><p>Chưa có tấm nào. Chọn vài ảnh hai đứa thích nhất để treo lên trước nhé.</p></div>}
      {[...months].map(([m, list]) => <section key={m}><h2>Tháng {Number(m.slice(5))}, {m.slice(0, 4)}</h2><Hang photos={list} onOpen={view} /></section>)}
      {photos && photos.length > show && <button className="btn soft" onClick={() => setShow(show + 48)}>Xem thêm</button>}
      <dialog ref={dlg} onClose={() => setOpen(null)} onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }} aria-label="Xem ảnh">
        {open && <figure>{full ? <img src={full} alt={open.caption || "Ảnh"} /> : <p>Đang tải ảnh…</p>}
          <figcaption>{open.caption && <p className="cap">{open.caption}</p>}
            <p>{[showDate(open.taken_on), open.place, `${nameOf(settings, open.author)} đăng`].filter(Boolean).join(", ")}</p>
            <div className="actions"><button className="btn" onClick={() => dlg.current?.close()}>Đóng</button>{open.author === me && <ConfirmButton title="Xóa ảnh này?" text="Ảnh sẽ mất hẳn, không lấy lại được." action="Xóa ảnh" onConfirm={remove}>Xóa ảnh</ConfirmButton>}</div></figcaption></figure>}
      </dialog>
    </>
  );
}
