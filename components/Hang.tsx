"use client";
import { useEffect, useRef, useState } from "react";
import { useApp } from "./Shell";
import { Drift, PhotoSnow } from "./PhotoSnow";
import { Viewer, type Opened } from "./Viewer";
import { store } from "@/lib/store";
import { showDate } from "@/lib/dates";
import type { Photo } from "@/lib/types";

/** Ảnh kẹp trên dây, bấm vào để xem lớn. `album`: danh sách để lướt qua lại, mặc định là chính các ảnh trên dây. */
export function Hang({ photos, album = photos, onChanged, onDeleted }: { photos: Photo[]; album?: Photo[]; onChanged?(): void; onDeleted?(): void }) {
  const [urls, setUrls] = useState<Record<string, string>>({}), [opened, setOpened] = useState<Opened | null>(null), line = useRef<HTMLUListElement>(null), snowy = useApp().theme === "noel" && photos.length > 0;
  const ids = photos.map((p) => p.id).join();
  useEffect(() => {
    let live = true;
    store.urls(photos, "thumb").then((u) => { if (live) setUrls(u); }).catch(() => {});
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids]);
  return (
    <>
      <div className="hang-wrap"><ul className="hang" ref={line}>
        {photos.map((p, i) => (
          <li key={p.id}><button type="button" aria-haspopup="dialog" onClick={(e) => setOpened({ index: album.findIndex((x) => x.id === p.id), src: urls[p.id] ?? "", rect: (e.currentTarget.querySelector("img") ?? e.currentTarget).getBoundingClientRect() })}>
            {snowy && <Drift seed={i} />}{urls[p.id] ? <img src={urls[p.id]} alt={p.caption || `Ảnh ngày ${showDate(p.taken_on)}`} loading="lazy" /> : <span className="ph" />}
            <span className="cap">{p.caption || p.place || " "}</span><span className="hang-foot"><time dateTime={p.taken_on}>{showDate(p.taken_on)}</time>
              {(p.likes.length > 0 || p.comments > 0) && <span className="hang-count">{p.likes.length > 0 && <span aria-label={`${p.likes.length} tim`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C2 13.500 2.500 4.500 8 4.500c2 0 3.400 1.200 4 2.600.6-1.400 2-2.600 4-2.600 5.500 0 6 9-4 16Z" fill="#d92c3f" /></svg>{p.likes.length}</span>}
                {p.comments > 0 && <span aria-label={`${p.comments} bình luận`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20c-1.500 0-3-.3-4.300-.9L3 20l1.300-3.800A7.500 7.500 0 0 1 3 12c0-4.400 4-8 9-8s9 3.600 9 8-4 8-9 8Z" fill="#5b5b63" /></svg>{p.comments}</span>}</span>}</span></button></li>))}
      </ul>{snowy && <PhotoSnow list={line} />}</div>
      {opened && <Viewer photos={album} opened={opened} onClose={() => setOpened(null)} onChanged={onChanged} onDeleted={onDeleted} />}
    </>
  );
}
