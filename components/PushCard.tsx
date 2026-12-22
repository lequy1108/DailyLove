"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "./Shell";
import { errorText } from "@/lib/store";
import { disablePush, enablePush, notify, pushState, type PushState } from "@/lib/push";

const HELP: Partial<Record<PushState, string>> = {
  demo: "Thông báo chỉ chạy khi web đã nối Supabase.",
  missing: "Web chưa có khóa thông báo. Thêm khóa vào biến môi trường rồi chạy lại.",
  install: "Trên iPhone, hãy thêm web vào màn hình chính bằng Safari, mở từ icon đó rồi quay lại đây để bật.",
  unsupported: "Trình duyệt này không nhận được thông báo. Bạn thử Chrome hoặc Safari bản mới nhé.",
  blocked: "Máy đang chặn thông báo của web. Mở cài đặt thông báo của máy hoặc trình duyệt, cho phép Daily Love rồi quay lại đây.",
};
export function PushCard() {
  const { me } = useApp();
  const [state, setState] = useState<PushState | null>(null), [busy, setBusy] = useState(false), [msg, setMsg] = useState("");
  useEffect(() => { pushState().then(setState); }, []);
  const run = async (f: () => Promise<string>) => { setBusy(true); setMsg(""); try { setMsg(await f()); } catch (e) { setMsg(errorText(e)); } setState(await pushState()); setBusy(false); };
  const on = state === "on", can = on || state === "off";
  return (
    <section className="card stack" id="thong-bao">
      <label className="switch"><span>Thông báo trên máy này<small>Khi người kia đăng ảnh, thú tội, phán xử, và lời nhắc ngày kỷ niệm mỗi sáng.</small></span>
        <input type="checkbox" role="switch" checked={on} disabled={!can || busy} onChange={() => run(async () => { if (on) { await disablePush(); return "Đã tắt thông báo."; } return (await enablePush(me)) === "on" ? "Đã bật thông báo." : ""; })} /></label>
      {state && HELP[state] && <p>{HELP[state]}</p>}
      {on && <button type="button" className="btn soft" disabled={busy} onClick={() => run(async () => ((await notify("test")) ? "Đã gửi, bạn xem thông báo trên máy nhé." : "Chưa gửi được. Bạn thử tắt rồi bật lại nhé."))}>Gửi thử</button>}
      <p className="saved" role="status">{msg}</p>
    </section>
  );
}
const SEEN = "da-nhac-bat-thong-bao";
/** Lời mời ở trang chủ, chỉ hiện khi máy bật được mà chưa bật. */
export function PushInvite() {
  const [show, setShow] = useState(false);
  useEffect(() => { let seen = false; try { seen = !!localStorage.getItem(SEEN); } catch {} if (!seen) pushState().then((s) => setShow(s === "off" || s === "install")); }, []);
  if (!show) return null;
  return (
    <div className="card invite"><p><b>Bật thông báo để không bỏ lỡ nhau</b>Ảnh mới, lời thú tội và ngày kỷ niệm sẽ báo về máy.</p>
      <div className="actions"><Link className="btn" href="/cai-dat#thong-bao">Bật</Link><button type="button" className="btn soft" onClick={() => { try { localStorage.setItem(SEEN, "1"); } catch {} setShow(false); }}>Để sau</button></div></div>
  );
}
