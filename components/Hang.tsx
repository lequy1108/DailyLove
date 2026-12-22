"use client";
import { useEffect, useState } from "react";
import { Viewer, type Opened } from "./Viewer";
import { store } from "@/lib/store";
import { showDate } from "@/lib/dates";
import type { Photo } from "@/lib/types";

/** Ảnh kẹp trên dây, bấm vào để xem lớn. `album`: danh sách để lướt qua lại, mặc định là chính các ảnh trên dây. */
export function Hang({ photos, album = photos, onDeleted }: { photos: Photo[]; album?: Photo[]; onDeleted?(): void }) {
  const [urls, setUrls] = useState<Record<string, string>>({}), [opened, setOpened] = useState<Opened | null>(null);
  const ids = photos.map((p) => p.id).join();
  useEffect(() => {
    let live = true;
    store.urls(photos, "thumb").then((u) => { if (live) setUrls(u); }).catch(() => {});
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids]);
  return (
    <>
      <ul className="hang">
        {photos.map((p) => (
          <li key={p.id}><button type="button" aria-haspopup="dialog" onClick={(e) => setOpened({ index: album.findIndex((x) => x.id === p.id), src: urls[p.id] ?? "", rect: (e.currentTarget.querySelector("img") ?? e.currentTarget).getBoundingClientRect() })}>
            {urls[p.id] ? <img src={urls[p.id]} alt={p.caption || `Ảnh ngày ${showDate(p.taken_on)}`} loading="lazy" /> : <span className="ph" />}
            <span className="cap">{p.caption || p.place || " "}</span><time dateTime={p.taken_on}>{showDate(p.taken_on)}</time></button></li>))}
      </ul>
      {opened && <Viewer photos={album} opened={opened} onClose={() => setOpened(null)} onDeleted={onDeleted} />}
    </>
  );
}
