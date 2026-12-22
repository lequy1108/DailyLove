"use client";
import { useCallback, useEffect, useState } from "react";
import { useApp } from "@/components/Shell";
import { Hang } from "@/components/Hang";
import { UploadDialog } from "@/components/UploadDialog";
import { store, errorText } from "@/lib/store";
import type { Photo } from "@/lib/types";

export default function Album() {
  const { me, today } = useApp();
  const [photos, setPhotos] = useState<Photo[] | null>(null), [show, setShow] = useState(48), [err, setErr] = useState("");
  const load = useCallback(() => store.photos().then(setPhotos).catch((e) => setErr(errorText(e))), []);
  useEffect(() => { load(); }, [load]);

  const months = new Map<string, Photo[]>();
  photos?.slice(0, show).forEach((p) => { const k = p.taken_on.slice(0, 7); months.set(k, [...(months.get(k) ?? []), p]); });
  return (
    <>
      <div className="head"><h1>Ảnh của hai đứa</h1><UploadDialog me={me} today={today} onDone={load} /></div>
      {err && <p className="err" role="alert">{err}</p>}
      {photos?.length === 0 && <div className="card blank"><p>Chưa có tấm nào. Kéo vài ảnh hai đứa thích nhất vào trang này để treo lên trước nhé.</p></div>}
      {[...months].map(([m, list]) => <section key={m}><h2>Tháng {Number(m.slice(5))}, {m.slice(0, 4)}</h2><Hang photos={list} album={photos!} onDeleted={load} /></section>)}
      {photos && photos.length > show && <button className="btn soft" onClick={() => setShow(show + 48)}>Xem thêm</button>}
    </>
  );
}
