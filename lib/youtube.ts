import type { Track } from "./types";

/** Đọc link YouTube hoặc YouTube Music (video, playlist). Trả về null nếu không nhận ra. */
export function parseLink(raw: string): Pick<Track, "kind" | "id"> | null {
  let u: URL; try { u = new URL(/^https?:\/\//i.test(raw.trim()) ? raw.trim() : `https://${raw.trim()}`); } catch { return null; }
  const host = u.hostname.replace(/^(www|m|music)\./, ""), list = u.searchParams.get("list") ?? u.pathname.match(/^\/browse\/VL([\w-]+)/)?.[1] ?? "";
  if (host !== "youtube.com" && host !== "youtu.be" && host !== "youtube-nocookie.com") return null;
  // Danh sách "RD..." là đài phát tự sinh theo tài khoản, trình phát nhúng không mở được nên chỉ lấy bài hát
  if (/^[\w-]{12,}$/.test(list) && !/^(RD|LM|WL|LL)/.test(list)) return { kind: "list", id: list };
  const v = host === "youtu.be" ? u.pathname.slice(1).split("/")[0] : u.searchParams.get("v") ?? u.pathname.match(/^\/(?:shorts|live|embed|v)\/([\w-]{11})/)?.[1] ?? "";
  return /^[\w-]{11}$/.test(v) ? { kind: "video", id: v } : null;
}
export const linkOf = (t: Track) => (t.kind === "list" ? `https://www.youtube.com/playlist?list=${t.id}` : `https://www.youtube.com/watch?v=${t.id}`);

export interface Player { playVideo(): void; pauseVideo(): void; setVolume(n: number): void; seekTo(s: number, ahead: boolean): void; getPlayerState(): number; getVideoData?(): { title?: string; video_id?: string }; loadVideoById(id: string): void; cueVideoById(id: string): void; loadPlaylist(o: object): void; cuePlaylist(o: object): void; nextVideo(): void; previousVideo(): void; playVideoAt(i: number): void; setShuffle(on: boolean): void; getPlaylist?(): string[] | null; getPlaylistIndex?(): number; destroy(): void }
type Api = { Player: new (el: HTMLElement, o: object) => Player };
let loading: Promise<Api> | null = null;
export function loadApi() {
  return (loading ??= new Promise<Api>((ok, no) => {
    const w = window as unknown as { YT?: Api; onYouTubeIframeAPIReady?: () => void };
    if (w.YT?.Player) return ok(w.YT);
    w.onYouTubeIframeAPIReady = () => ok(w.YT!);
    const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; s.onerror = () => { loading = null; s.remove(); no(new Error("Không tải được trình phát YouTube. Bạn kiểm tra mạng nhé.")); }; document.head.append(s);
  }));
}
export const playError = (code: number) => code === 100 ? "Video này đã bị xóa hoặc để riêng tư." : code === 101 || code === 150 ? "Chủ bài hát không cho phát ngoài YouTube. Bạn thử bản khác nhé." : code === 153 ? "Trình duyệt đang giấu địa chỉ trang nên YouTube từ chối phát. Bạn thử tắt tiện ích chặn theo dõi." : code === 2 ? "Link này không hợp lệ." : "YouTube không phát được bài này.";
