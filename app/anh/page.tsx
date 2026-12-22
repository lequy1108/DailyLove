"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { useApp } from "@/components/Shell";
import { Hang } from "@/components/Hang";
import { UploadDialog } from "@/components/UploadDialog";
import { ConfirmButton } from "@/components/ConfirmButton";
import { store, errorText } from "@/lib/store";
import { showDate } from "@/lib/dates";
import { nameOf, type Photo } from "@/lib/types";

export default function Album() {
  const { me, settings, today } = useApp();
  const [photos, setPhotos] = useState<Photo[] | null>(null), [show, setShow] = useState(48);
  const [err, setErr] = useState("");
  const [open, setOpen] = useState<Photo | null>(null), [full, setFull] = useState("");
  const dlg = useRef<HTMLDialogElement>(null);
  const load = useCallback(() => store.photos().then(setPhotos).catch((e) => setErr(errorText(e))), []);
  useEffect(() => { load(); }, [load]);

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
        <UploadDialog me={me} today={today} onDone={load} /></div>
      {err && <p className="err" role="alert">{err}</p>}
      {photos?.length === 0 && <div className="card blank"><p>Chưa có tấm nào. Kéo vài ảnh hai đứa thích nhất vào trang này để treo lên trước nhé.</p></div>}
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
