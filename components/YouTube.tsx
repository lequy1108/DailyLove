"use client";
import { useEffect, useRef, useState } from "react";
import { loadApi, playError, type Player } from "@/lib/youtube";
import type { Track } from "@/lib/types";

/** Trình phát YouTube chính thức. Luôn hiện trên trang vì YouTube không cho phát ẩn. */
export function YouTube({ track, play, volume, onTitle }: { track: Track; play: boolean; volume: number; onTitle(id: string, t: string): void }) {
  const box = useRef<HTMLDivElement>(null), player = useRef<Player | null>(null), want = useRef(play), vol = useRef(volume), title = useRef(onTitle); title.current = onTitle; want.current = play; vol.current = volume;
  const [err, setErr] = useState(""), [tap, setTap] = useState(false);
  useEffect(() => {
    let live = true, p: Player | null = null; setErr(""); setTap(false);
    const el = document.createElement("div"); box.current!.append(el);
    loadApi().then((YT) => {
      if (!live) return;
      p = new YT.Player(el, {
        width: "100%", height: "100%", ...(track.kind === "video" ? { videoId: track.id } : {}),
        playerVars: { playsinline: 1, rel: 0, origin: location.origin, ...(track.kind === "list" ? { listType: "playlist", list: track.id } : { loop: 1, playlist: track.id }) },
        events: {
          onReady: () => { if (!live) return; player.current = p; p!.setVolume(vol.current); if (want.current) p!.playVideo(); },
          onStateChange: (e: { data: number }) => { if (e.data === 1) { setTap(false); setErr(""); const t = p?.getVideoData?.().title; if (t) title.current(track.id, t); } },
          onAutoplayBlocked: () => setTap(true), onError: (e: { data: number }) => setErr(playError(e.data)),
        },
      });
    }).catch((e) => { if (live) setErr((e as Error).message); });
    const wrap = box.current!;
    return () => { live = false; player.current = null; try { p?.destroy(); } catch {} wrap.replaceChildren(); };
  }, [track.id, track.kind]);
  useEffect(() => { if (play) player.current?.playVideo(); else player.current?.pauseVideo(); }, [play]);
  useEffect(() => { player.current?.setVolume(volume); }, [volume]);
  return (
    <div className="yt"><div ref={box} className="yt-box" />
      {tap && <p role="status">Trình duyệt chặn tự phát. Bạn bấm nút phát ngay trên video một lần nhé.</p>}{err && <p className="err" role="alert">{err}</p>}</div>
  );
}
