"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/Shell";
import { DockTop } from "@/components/DockTop";
import { Garland } from "@/components/Garland";
import { Select } from "@/components/Select";
import { HeroArt } from "@/components/SideDecor";
import { store, errorText } from "@/lib/store";
import { applyFilter, compose, cssFilter, filters, grab, layouts, loadArt, toJpeg, type Art, type Layout } from "@/lib/booth";
import { daysBetween, showDate, themes, type Theme } from "@/lib/dates";
import { notify } from "@/lib/push";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const camError = (e: unknown) => {
  const n = (e as DOMException)?.name;
  return n === "NotAllowedError" ? "Máy đang chặn camera của web. Cho phép camera trong cài đặt trình duyệt rồi thử lại, hoặc chọn ảnh có sẵn." : n === "NotFoundError" ? "Không tìm thấy camera. Bạn chọn ảnh có sẵn để ghép nhé." : n === "NotReadableError" ? "Camera đang được ứng dụng khác dùng. Tắt ứng dụng đó rồi thử lại." : "Không mở được camera. Bạn chọn ảnh có sẵn để ghép nhé.";
};

export default function Photobooth() {
  const { me, settings: s, today, theme } = useApp();
  const [layout, setLayout] = useState<Layout>("dai4"), [frame, setFrame] = useState<Theme>(theme), [filter, setFilter] = useState("goc"), [timer, setTimer] = useState("3"), [text, setText] = useState(`${s.nameA} và ${s.nameB}`);
  const [stream, setStream] = useState<MediaStream | null>(null), [front, setFront] = useState(true), [opening, setOpening] = useState(false);
  const [shots, setShots] = useState<HTMLCanvasElement[]>([]), [at, setAt] = useState(-1), [count, setCount] = useState(0), [flash, setFlash] = useState(0);
  const [err, setErr] = useState(""), [busy, setBusy] = useState(false), [saved, setSaved] = useState(false), [art, setArt] = useState<Art | null>(null);
  const video = useRef<HTMLVideoElement>(null), host = useRef<HTMLDivElement>(null), out = useRef<HTMLCanvasElement>(null), run = useRef(0), live = useRef<MediaStream | null>(null), result = useRef<HTMLDivElement>(null);
  const need = layouts[layout].shots, full = shots.filter(Boolean).length >= need, shooting = at >= 0, days = s.startDate ? daysBetween(s.startDate, today) + 1 : 0;

  const stop = useCallback(() => { run.current++; live.current?.getTracks().forEach((t) => t.stop()); live.current = null; setStream(null); setAt(-1); setCount(0); }, []);
  useEffect(() => { const hide = () => { if (document.hidden) stop(); }; document.addEventListener("visibilitychange", hide); return () => { document.removeEventListener("visibilitychange", hide); stop(); }; }, [stop]);
  useEffect(() => { if (video.current && stream) { video.current.srcObject = stream; video.current.play().catch(() => {}); } }, [stream]);

  async function openCam(face = front) {
    setErr(""); setOpening(true); live.current?.getTracks().forEach((t) => t.stop()); const mine = ++run.current;
    try {
      const got = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: face ? "user" : "environment", width: { ideal: 1440 }, height: { ideal: 1080 } } });
      if (mine !== run.current) { got.getTracks().forEach((t) => t.stop()); return; }
      live.current = got; setFront(face); setStream(got);
    } catch (e) { if (mine === run.current) { setErr(camError(e)); setStream(null); } }
    setOpening(false);
  }
  /** Chụp lần lượt các ô; `only` để chụp lại đúng một ô */
  async function shoot(only?: number) {
    const mine = ++run.current, next = only === undefined ? [] : [...shots]; setSaved(false); if (only === undefined) setShots([]);
    for (const i of only === undefined ? Array.from({ length: need }, (_, k) => k) : [only]) {
      setAt(i);
      for (let n = Number(timer); n > 0; n--) { setCount(n); await wait(1000); if (mine !== run.current) return; }
      const v = video.current; if (!v?.videoWidth) { setErr("Camera chưa sẵn sàng, bạn thử lại nhé."); break; }
      next[i] = grab(v, v.videoWidth, v.videoHeight, layout, front); setCount(0); setFlash((f) => f + 1); setShots([...next]); await wait(850); if (mine !== run.current) return;
    }
    setAt(-1); if (next.filter(Boolean).length >= need) { stop(); setTimeout(() => result.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 80); }
  }
  const [redo, setRedo] = useState<number | null>(null);
  async function retake(i: number) { await openCam(); setRedo(i); }
  async function fromFiles(picked: FileList | null) {
    const list = [...(picked ?? [])]; if (!list.length) return; /* chép ra trước vì ô chọn tệp sẽ được làm trống */ setErr(""); setSaved(false); const next = shots.filter(Boolean).length >= need ? [] : [...shots];
    try { for (const f of list) { const i = Array.from({ length: need }, (_, k) => k).find((k) => !next[k]); if (i === undefined) break; const b = await createImageBitmap(f, { imageOrientation: "from-image" }); next[i] = grab(b, b.width, b.height, layout, false); b.close(); } setShots(next); if (next.filter(Boolean).length >= need) stop(); }
    catch { setErr("Có tấm không đọc được. Bạn thử ảnh JPG hoặc PNG nhé."); }
  }
  const reset = (l: Layout) => { setLayout(l); setShots([]); setRedo(null); setSaved(false); };

  useEffect(() => { let on = true; setArt(null); loadArt(host.current!).then((a) => { if (on) setArt(a); }).catch(() => setErr("Không vẽ được khung, bạn thử khung khác nhé.")); return () => { on = false; }; }, [frame]);
  useEffect(() => {
    if (!art || !full || stream || !out.current) return; let on = true;
    document.fonts.load('900 60px "Nunito Variable"', text).catch(() => {}).then(() => {
      if (!on || !out.current) return;
      const c = compose(shots.map((x) => applyFilter(x, filter)), layout, frame, art, text.trim(), days > 0 ? `${showDate(today)}, ngày thứ ${days.toLocaleString("vi-VN")}` : showDate(today));
      out.current.width = c.width; out.current.height = c.height; out.current.getContext("2d")!.drawImage(c, 0, 0);
    });
    return () => { on = false; };
  }, [art, full, stream, shots, filter, layout, frame, text, today, days]);

  async function hang() {
    setBusy(true); setErr("");
    try { await store.addPhoto(me, await toJpeg(out.current!, 1200, 0.86), await toJpeg(out.current!, 420, 0.78), { caption: text.trim(), place: "Photobooth", taken_on: today }); setSaved(true); notify("photo"); } catch (e) { setErr(errorText(e)); }
    setBusy(false);
  }
  async function keep() {
    const file = new File([await toJpeg(out.current!, 2000, 0.93)], `photobooth-${today}.jpg`, { type: "image/jpeg" });
    if (matchMedia("(pointer: coarse)").matches && navigator.canShare?.({ files: [file] })) { try { await navigator.share({ files: [file] }); } catch {} return; } // điện thoại: bảng chia sẻ có mục Lưu ảnh
    const a = document.createElement("a"), u = URL.createObjectURL(file); a.href = u; a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(u), 5000);
  }
  const done = full && !stream;
  return (
    <>
      <div className="head"><h1>Photobooth</h1><Link className="more" href="/anh">Về album</Link></div>
      <div className="booth">
        <div className="booth-main" ref={result}>
          {done ? <canvas ref={out} className={`booth-out ${layout}`} role="img" aria-label={`Ảnh photobooth: ${layouts[layout].label}, khung ${themes[frame]}`} /> : (
            <div className="cam" style={{ aspectRatio: `${layouts[layout].cw}/${layouts[layout].ch}` }}>
              {stream ? <video ref={video} playsInline muted autoPlay style={{ filter: cssFilter(filter), transform: front ? "scaleX(-1)" : undefined }} />
                : <div className="cam-off"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle cx="12" cy="13.500" r="3.500" /></svg>
                  <button type="button" className="btn" disabled={opening} onClick={() => openCam()}>{opening ? "Đang mở camera…" : "Mở camera"}</button><p>Hình chỉ xử lý trên máy bạn, chưa treo lên thì chưa gửi đi đâu.</p></div>}
              {count > 0 && <b key={`${at}-${count}`} className="cam-count" aria-live="assertive">{count}</b>}
              {flash > 0 && <i key={flash} className="cam-flash" />}
              {stream && <span className="cam-step">{shooting ? `Kiểu ${at + 1} / ${need}` : redo !== null ? `Chụp lại kiểu ${redo + 1}` : `${need} kiểu`}</span>}
              {stream && <div className="cam-go">{shooting ? <button type="button" className="glass wide" onClick={() => { run.current++; setAt(-1); setCount(0); }}>Dừng lại</button> : <button type="button" className="btn big" onClick={() => { const r = redo; setRedo(null); shoot(r ?? undefined); }}>{redo !== null ? "Chụp lại" : "Bắt đầu chụp"}</button>}</div>}
              {stream && !shooting && <button type="button" className="glass cam-flip" aria-label="Đổi camera trước, sau" onClick={() => openCam(!front)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11a8 8 0 0 1 14-4l2 2M20 5v4h-4M20 13a8 8 0 0 1-14 4l-2-2M4 19v-4h4" /></svg></button>}
            </div>)}
          {!done && <ul className="booth-shots" aria-label="Các kiểu đã chụp">{Array.from({ length: need }, (_, i) => <li key={i} className={i === at ? "now" : ""} style={{ aspectRatio: `${layouts[layout].cw}/${layouts[layout].ch}` }}>{shots[i] ? <Shot c={shots[i]} filter={filter} /> : i + 1}</li>)}</ul>}
          {!done && <div className="actions mid">
            {stream && !shooting && redo !== null && <button type="button" className="btn soft" onClick={() => { setRedo(null); stop(); }}>Giữ kiểu cũ</button>}
            {!shooting && redo === null && <label className="btn soft pickfile">Chọn ảnh có sẵn<input type="file" accept="image/*" multiple onChange={(e) => { fromFiles(e.target.files); e.target.value = ""; }} /></label>}</div>}
        </div>
        <div className="card stack booth-side">
          {done && <><div className="actions"><button type="button" className="btn" disabled={busy || saved || !art} onClick={hang}>{saved ? "Đã treo lên dây" : busy ? "Đang treo…" : "Treo lên dây"}</button><button type="button" className="btn soft" disabled={!art} onClick={keep}>Lưu về máy</button></div>
            {saved && <p role="status">Xong rồi! <Link href="/anh">Xem trong album</Link></p>}
            <div className="field"><span className="label">Chụp lại một kiểu</span><ul className="booth-shots">{shots.slice(0, need).map((c, i) => <li key={i} style={{ aspectRatio: `${layouts[layout].cw}/${layouts[layout].ch}` }}><button type="button" aria-label={`Chụp lại kiểu ${i + 1}`} onClick={() => retake(i)}><Shot c={c} filter={filter} /></button></li>)}</ul></div>
            <label>Chữ trên khung<input value={text} maxLength={36} onChange={(e) => { setText(e.target.value); setSaved(false); }} /></label></>}
          <Select label="Khung" value={frame} onChange={(v) => { setFrame(v as Theme); setSaved(false); }} options={Object.entries(themes).map(([value, label]) => ({ value, label, swatch: value }))} />
          <fieldset className="chips" disabled={shooting}><legend>Màu ảnh</legend>{Object.entries(filters).map(([id, f]) => <button key={id} type="button" aria-pressed={filter === id} onClick={() => { setFilter(id); setSaved(false); }}>{f.label}</button>)}</fieldset>
          {!done && <><fieldset className="chips" disabled={shooting}><legend>Kiểu ghép</legend>{Object.entries(layouts).map(([id, l]) => <button key={id} type="button" aria-pressed={layout === id} onClick={() => reset(id as Layout)}>{l.label}</button>)}</fieldset>
            <fieldset className="chips" disabled={shooting}><legend>Đếm ngược mỗi kiểu</legend>{["3", "5", "10"].map((n) => <button key={n} type="button" aria-pressed={timer === n} onClick={() => setTimer(n)}>{n} giây</button>)}</fieldset></>}
          {done && <button type="button" className="btn soft" onClick={() => { reset(layout); openCam(); }}>Chụp bộ mới</button>}
        </div>
      </div>
      {err && <p className="err" role="alert">{err}</p>}
      <div ref={host} data-theme={frame} style={{ display: "none" }} aria-hidden="true"><DockTop theme={frame} today={today} /><HeroArt theme={frame} /><Garland theme={frame} /></div>
    </>
  );
}
function Shot({ c, filter }: { c: HTMLCanvasElement; filter: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => { const o = ref.current!; o.width = 240; o.height = (240 * c.height) / c.width; o.getContext("2d")!.drawImage(c, 0, 0, o.width, o.height); }, [c]);
  return <canvas ref={ref} style={{ filter: cssFilter(filter) }} />;
}
