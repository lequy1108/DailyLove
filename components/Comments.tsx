"use client";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ConfirmButton } from "./ConfirmButton";
import { useApp } from "./Shell";
import { store, errorText } from "@/lib/store";
import { notify } from "@/lib/push";
import { showTime } from "@/lib/dates";
import { nameOf, type Reply } from "@/lib/types";

/** Khung bình luận của một tấm ảnh: tấm trượt ở dưới trên điện thoại, cột bên phải trên máy tính. */
export function Comments({ photo, onCount, onClose }: { photo: string; onCount(n: number): void; onClose(): void }) {
  const { me, settings } = useApp(), box = useRef<HTMLDivElement>(null), title = useRef<HTMLHeadingElement>(null), count = useRef(onCount); count.current = onCount;
  const [list, setList] = useState<Reply[] | null>(null), [body, setBody] = useState(""), [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const load = useCallback(async () => { try { const l = await store.comments(photo); setList(l); count.current(l.length); } catch (e) { setErr(errorText(e)); } }, [photo]);
  useEffect(() => { title.current?.focus({ preventScroll: true }); load(); const id = setInterval(load, 15000); return () => clearInterval(id); }, [load]);
  const n = list?.length ?? 0;
  useEffect(() => { box.current?.scrollTo({ top: box.current.scrollHeight }); }, [n]);
  const run = async (f: () => Promise<void>) => { setBusy(true); setErr(""); try { await f(); await load(); } catch (e) { setErr(errorText(e)); } setBusy(false); };
  const send = (e: FormEvent) => {
    e.preventDefault(); const text = body.trim();
    if (text && !busy) run(async () => { await store.comment(me, photo, text); setBody(""); notify("comment", 1, photo); });
  };
  return (
    <aside className="comments" aria-labelledby="cm-title">
      <header><h2 id="cm-title" ref={title} tabIndex={-1}>Bình luận</h2><button type="button" className="round" aria-label="Đóng bình luận" onClick={onClose}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg></button></header>
      <div ref={box} className="comments-list replies">
        {list && !n && <p>Chưa có bình luận nào. Bạn mở lời trước nhé.</p>}
        <ul aria-live="polite">{list?.map((c) => (
          <li key={c.id} className={c.author === me ? "mine" : ""}><p>{c.body}</p><small>{nameOf(settings, c.author)}, {showTime(c.created_at)}</small>
            {c.author === me && <ConfirmButton className="text" disabled={busy} title="Xóa bình luận này?" text="Bình luận sẽ mất ở cả hai máy." action="Xóa" onConfirm={() => run(() => store.deleteComment(c.id))}>Xóa</ConfirmButton>}</li>))}</ul>
      </div>
      {err && <p className="err" role="alert">{err}</p>}
      <form onSubmit={send}><textarea rows={1} maxLength={1000} aria-label="Viết bình luận" placeholder="Viết bình luận…" value={body} onChange={(e) => setBody(e.target.value)} />
        <button className="btn" disabled={busy || !body.trim()}>Gửi</button></form>
    </aside>
  );
}
