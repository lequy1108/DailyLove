"use client";
import { useEffect, useRef, useState } from "react";
import { loadApi, playError, type Player } from "@/lib/youtube";
import type { Track } from "@/lib/types";

type Props = { track: Track; turn: number; count: number; play: boolean; volume: number; shuffle: boolean; one: boolean; onShuffle(): void; onOne(): void; onStep(dir: 1 | -1): void; onTitle(id: string, t: string): void };
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg>;

/** Trình phát YouTube chính thức. Luôn hiện trên trang vì YouTube không cho phát ẩn.
 *  Dùng một trình phát cho mọi bài, chỉ nạp bài mới vào, để điện thoại không chặn khi tự sang bài. */
export function YouTube(props: Props) {
  const { track, turn, play, volume, shuffle, one } = props;
  const box = useRef<HTMLDivElement>(null), player = useRef<Player | null>(null), now = useRef(props); now.current = props;
  // on: đang phát thật (kể cả khi bấm phát ngay trên video); at: bài thứ mấy trong playlist; bad: số mục hỏng liên tiếp
  const r = useRef({ on: false, at: 0, fresh: true, bad: 0, badIn: 0, timer: 0, loaded: "" }).current;
  const [err, setErr] = useState(""), [note, setNote] = useState(""), [tap, setTap] = useState(false);

  const next = () => { const p = player.current, n = p?.getPlaylist?.()?.length ?? 0; if (now.current.track.kind === "list" && r.at < n - 1) p!.nextVideo(); else now.current.onStep(1); };
  const prev = () => { if (now.current.track.kind === "list" && r.at > 0) player.current!.previousVideo(); else now.current.onStep(-1); };
  const ended = () => {
    const p = player.current; if (!p) return; const { track: t, one: again } = now.current;
    if (t.kind === "video") { if (again) { p.seekTo(0, true); p.playVideo(); } else now.current.onStep(1); return; }
    if (again) return p.playVideoAt(r.at);
    if (r.at >= (p.getPlaylist?.()?.length ?? 0) - 1) return now.current.onStep(1);
    r.timer = window.setTimeout(() => { if (player.current?.getPlayerState() === 0) player.current.nextVideo(); }, 2500); // bình thường YouTube tự sang bài
  };
  const failed = (code: number) => {
    const p = player.current, { track: t, count } = now.current, why = playError(code);
    if (code === 153) return setErr(why);
    if (t.kind === "list") { const n = p?.getPlaylist?.()?.length ?? 0, i = p?.getPlaylistIndex?.() ?? 0; if (i >= 0 && i < n - 1 && ++r.badIn < Math.min(n, 15)) { r.at = i; setNote("Đã bỏ qua một bài trong playlist vì không phát được ở đây."); return p!.nextVideo(); } }
    if (++r.bad >= count) return setErr(count > 1 ? `Không mục nào trong tủ phát được. ${why}` : why);
    setNote(`Đã bỏ qua "${t.title}". ${why}`); now.current.onStep(1);
  };

  useEffect(() => {
    let live = true, p: Player | null = null; const wrap = box.current!, el = document.createElement("div"); wrap.append(el);
    const first = now.current.track; r.loaded = `${first.id}|${now.current.turn}`;
    loadApi().then((YT) => {
      if (!live) return;
      p = new YT.Player(el, {
        width: "100%", height: "100%", ...(first.kind === "video" ? { videoId: first.id } : {}),
        playerVars: { playsinline: 1, rel: 0, origin: location.origin, ...(first.kind === "list" ? { listType: "playlist", list: first.id } : {}) },
        events: {
          onReady: () => { if (!live) return; player.current = p; p!.setVolume(now.current.volume); if (r.loaded !== `${now.current.track.id}|${now.current.turn}`) load(); else if (now.current.play) p!.playVideo(); },
          onStateChange: ({ data }: { data: number }) => {
            if (!live) return; if (data !== 0) clearTimeout(r.timer);
            if (data === 2) r.on = false;
            if (data === 0) ended();
            if (data !== 1) return;
            const t = now.current.track, v = p?.getVideoData?.();
            r.on = true; r.bad = r.badIn = 0; setTap(false); setErr("");
            if (t.kind === "list") {
              r.at = Math.max(0, p?.getPlaylistIndex?.() ?? 0);
              if (r.fresh) { r.fresh = false; p!.setShuffle(now.current.shuffle); if (now.current.shuffle) p!.playVideoAt(0); }
            }
            if (v?.title && (t.kind === "list" || !v.video_id || v.video_id === t.id)) now.current.onTitle(t.id, v.title);
          },
          onAutoplayBlocked: () => setTap(true), onError: ({ data }: { data: number }) => { if (live) failed(data); },
        },
      });
    }).catch((e) => { if (live) setErr((e as Error).message); });
    return () => { live = false; clearTimeout(r.timer); player.current = null; try { p?.destroy(); } catch {} wrap.replaceChildren(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const load = () => {
    const p = player.current; if (!p) return; const { track: t, turn: n, play: want } = now.current, go = want || r.on;
    clearTimeout(r.timer); r.loaded = `${t.id}|${n}`; r.at = 0; r.fresh = true; r.badIn = 0; setErr("");
    if (t.kind === "video") (go ? p.loadVideoById(t.id) : p.cueVideoById(t.id));
    else { const l = { listType: "playlist", list: t.id, index: 0 }; if (go) p.loadPlaylist(l); else p.cuePlaylist(l); }
  };
  useEffect(() => { if (r.loaded !== `${track.id}|${turn}`) load(); /* eslint-disable-next-line react-hooks/exhaustive-deps */ }, [track.id, turn]);
  useEffect(() => { if (play) player.current?.playVideo(); else { r.on = false; player.current?.pauseVideo(); } }, [play, r]);
  useEffect(() => { player.current?.setVolume(volume); }, [volume]);
  useEffect(() => { if (now.current.track.kind === "list" && !r.fresh) player.current?.setShuffle(shuffle); }, [shuffle, r]);
  useEffect(() => { if (!note) return; const id = setTimeout(() => setNote(""), 12000); return () => clearTimeout(id); }, [note]);

  return (
    <div className="yt"><div ref={box} className="yt-box" />
      <div className="yt-keys">
        <button type="button" className="round" aria-label="Xáo trộn" title="Xáo trộn" aria-pressed={shuffle} onClick={props.onShuffle}><Icon d="M3 7h3c5 0 6 10 11 10h4M3 17h3c2 0 3.3-1.6 4.4-3.5M13.6 10.5C14.7 8.6 15.5 7 17 7h4M18 4l3 3-3 3M18 14l3 3-3 3" /></button>
        <button type="button" className="round" aria-label="Bài trước" title="Bài trước" onClick={prev}><Icon d="M18 6v12l-9-6zM6 6v12" /></button>
        <button type="button" className="round" aria-label="Bài kế" title="Bài kế" onClick={next}><Icon d="M6 6v12l9-6zM18 6v12" /></button>
        <button type="button" className="round" aria-label="Lặp lại một bài" title="Lặp lại một bài" aria-pressed={one} onClick={props.onOne}><Icon d="M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4M11 10.5l1.5-1v5" /></button>
      </div>
      {tap && <p role="status">Trình duyệt chặn tự phát. Bạn bấm nút phát ngay trên video một lần nhé.</p>}{note && <p role="status">{note}</p>}{err && <p className="err" role="alert">{err}</p>}</div>
  );
}
