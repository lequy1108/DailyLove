"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/Shell";
import { Hang } from "@/components/Hang";
import { Viewer } from "@/components/Viewer";
import { UploadDialog } from "@/components/UploadDialog";
import { store, errorText } from "@/lib/store";
import type { Photo } from "@/lib/types";

export default function Album() {
  const { me, today } = useApp();
  const [photos, setPhotos] = useState<Photo[] | null>(null), [show, setShow] = useState(48), [err, setErr] = useState("");
  const load = useCallback(() => store.photos().then(setPhotos).catch((e) => setErr(errorText(e))), []);
  useEffect(() => { load(); }, [load]);
  // Bấm thông báo tim, bình luận thì mở thẳng tấm ảnh đó
  const [linked, setLinked] = useState(-1);
  useEffect(() => {
    const id = photos && new URLSearchParams(location.search).get("xem"); if (!id) return;
    history.replaceState(history.state, "", "/anh"); setLinked(photos.findIndex((p) => p.id === id));
  }, [photos]);

  const months = new Map<string, Photo[]>();
  photos?.slice(0, show).forEach((p) => { const k = p.taken_on.slice(0, 7); months.set(k, [...(months.get(k) ?? []), p]); });
  return (
    <>
      <div className="head"><h1>Ảnh của hai đứa</h1><div className="actions"><Link className="btn soft" href="/anh/photobooth">Photobooth</Link><UploadDialog me={me} today={today} onDone={load} /></div></div>
      {err && <p className="err" role="alert">{err}</p>}
      {photos?.length === 0 && <div className="card blank"><p>Chưa có tấm nào. Kéo vài ảnh hai đứa thích nhất vào trang này để treo lên trước nhé.</p></div>}
      {[...months].map(([m, list]) => <section key={m}><h2>Tháng {Number(m.slice(5))}, {m.slice(0, 4)}</h2><Hang photos={list} album={photos!} onChanged={load} onDeleted={load} /></section>)}
      {photos && linked >= 0 && <Viewer photos={photos} opened={{ index: linked, src: "", rect: new DOMRect(), talk: photos[linked]?.comments > 0 }} onClose={() => setLinked(-1)} onChanged={load} onDeleted={load} />}
      {photos && photos.length > show && <button className="btn soft" onClick={() => setShow(show + 48)}>Xem thêm</button>}
    </>
  );
}
