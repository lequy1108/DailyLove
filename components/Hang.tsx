"use client";
import { useEffect, useState } from "react";
import { store } from "@/lib/store";
import { showDate } from "@/lib/dates";
import type { Photo } from "@/lib/types";

/** Ảnh kẹp trên dây */
export function Hang({ photos, onOpen }: { photos: Photo[]; onOpen?(p: Photo): void }) {
  const [urls, setUrls] = useState<Record<string, string>>({});
  const ids = photos.map((p) => p.id).join();
  useEffect(() => {
    let live = true;
    store.urls(photos, "thumb").then((u) => { if (live) setUrls(u); }).catch(() => {});
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ids]);
  return (
    <ul className="hang">
      {photos.map((p) => {
        const inner = <>{urls[p.id] ? <img src={urls[p.id]} alt={p.caption || `Ảnh ngày ${showDate(p.taken_on)}`} loading="lazy" /> : <span className="ph" />}
          <span className="cap">{p.caption || p.place || " "}</span><time dateTime={p.taken_on}>{showDate(p.taken_on)}</time></>;
        return <li key={p.id}>{onOpen ? <button onClick={() => onOpen(p)}>{inner}</button> : <div>{inner}</div>}</li>;
      })}
    </ul>
  );
}
