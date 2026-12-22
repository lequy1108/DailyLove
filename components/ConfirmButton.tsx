"use client";
import { useId, useRef } from "react";
/** Nút cần hỏi lại trước khi làm, thay cho hộp thoại mặc định của trình duyệt. */
export function ConfirmButton({ children, title, text, action, onConfirm, className = "btn soft", disabled }: { children: string; title: string; text: string; action: string; onConfirm(): void; className?: string; disabled?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null), id = useId();
  return (
    <>
      <button type="button" className={className} disabled={disabled} onClick={() => ref.current?.showModal()}>{children}</button>
      <dialog ref={ref} className="ask" aria-labelledby={id} onClose={(e) => e.stopPropagation()} onClick={(e) => { e.stopPropagation(); if (e.target === ref.current) ref.current?.close(); }}>
        <div className="ask-in"><h2 id={id}>{title}</h2><p>{text}</p>
          <div className="actions"><button type="button" className="btn soft" onClick={() => ref.current?.close()}>Giữ lại</button><button type="button" className="btn danger" onClick={() => { ref.current?.close(); onConfirm(); }}>{action}</button></div></div>
      </dialog>
    </>
  );
}
