"use client";
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties, type FormEvent } from "react";
import { useApp } from "@/components/Shell";
import { ConfirmButton } from "@/components/ConfirmButton";
import { Select } from "@/components/Select";
import { HeroArt } from "@/components/SideDecor";
import { YouTube } from "@/components/YouTube";
import { store, errorText } from "@/lib/store";
import { themes, type Theme } from "@/lib/dates";
import { music } from "@/lib/music";
import { clock, phaseName, pomo, type Phase } from "@/lib/pomodoro";
import { linkOf, parseLink } from "@/lib/youtube";
import { step as pickNext } from "@/lib/queue";
import { nameOf, type Focus, type Track } from "@/lib/types";

const MAX: Record<Phase, number> = { focus: 180, short: 60, long: 60 };
const vnDay = (iso: string | number) => new Date((typeof iso === "number" ? iso : Date.parse(iso)) + 7 * 36e5).toISOString().slice(0, 10);
type Pref = { src: string; rest: boolean; volume: number; shuffle: boolean; one: boolean };

export default function PomodoroPage() {
  const { me, settings, setSettings, theme, today } = useApp(), p = useSyncExternalStore(pomo.subscribe, pomo.get, pomo.server);
  const other = me === "a" ? "b" : "a", tracks = useMemo(() => (settings.tracks ?? []).filter((t) => t.by === me), [settings.tracks, me]) /* mỗi người một tủ nhạc */;
  const [pref, setPrefState] = useState<Pref>({ src: "nen", rest: true, volume: 60, shuffle: false, one: false }), [ready, setReady] = useState(false);
  const [list, setList] = useState<Focus[]>([]), [link, setLink] = useState(""), [msg, setMsg] = useState(""), [err, setErr] = useState(""), [busy, setBusy] = useState(false);
  useEffect(() => { try { setPrefState((o) => ({ ...o, ...JSON.parse(localStorage.getItem("pomodoro-nhac") ?? "{}") })); } catch {} setReady(true); }, []);
  const setPref = (x: Partial<Pref>) => setPrefState((o) => { const n = { ...o, ...x }; try { localStorage.setItem("pomodoro-nhac", JSON.stringify(n)); } catch {} return n; });

  // ---------- Nhạc ----------
  const track = tracks.find((t) => `yt:${t.id}` === pref.src), tune = !track && pref.src !== "tat";
  const playing = ready && p.running && (p.phase === "focus" || !pref.rest);
  useEffect(() => { if (playing && tune) return music.hold(pref.src in themes ? (pref.src as Theme) : undefined); }, [playing, tune, pref.src]);
  useEffect(() => { if (track) return music.mute(); }, [track]); // tránh hai nguồn nhạc chồng lên nhau

  const order = useRef<string[]>([]), [turn, setTurn] = useState(0);
  const jump = (dir: 1 | -1) => { if (!track) return; const n = pickNext(order.current, tracks.map((t) => t.id), track.id, dir, pref.shuffle); order.current = n.order; setPref({ src: `yt:${n.id}` }); setTurn((x) => x + 1); };

  const change = async (f: (l: Track[]) => Track[]) => { const now = await store.getSettings(), next = { ...now, tracks: f(now.tracks ?? []) }; await store.saveSettings(next); setSettings(next); }; // lấy bản mới nhất trước để không ghi đè của người kia
  const run = async (f: () => Promise<void>) => { setBusy(true); setErr(""); setMsg(""); try { await f(); } catch (e) { setErr(errorText(e)); } setBusy(false); };
  function add(e: FormEvent) {
    e.preventDefault(); const t = parseLink(link);
    if (!t) { setErr(/(list=)(RD|LM|LL|WL)/.test(link) ? "Danh sách này chỉ riêng tài khoản của bạn mở được. Bạn tạo một playlist mới, để chế độ Không công khai hoặc Công khai rồi dán link nhé." : "Mình không nhận ra link này. Bạn dán link video hoặc playlist của YouTube, YouTube Music nhé."); return; }
    run(async () => { if (tracks.length >= 40 && !tracks.some((x) => x.id === t.id)) throw new Error("Tủ nhạc đã đủ 40 mục, bạn bỏ bớt trước nhé."); await change((l) => (l.some((x) => x.id === t.id && x.by === me) ? l : [...l, { ...t, title: t.kind === "list" ? "Playlist mới" : "Bài mới", by: me }])); setLink(""); setPref({ src: `yt:${t.id}` }); setMsg("Đã thêm vào tủ nhạc của bạn."); });
  }
  const named = useRef(new Set<string>());
  const onTitle = useCallback((id: string, title: string) => { // tự lấy tên từ YouTube ở lần phát đầu
    const t = tracks.find((x) => x.id === id); if (!t || !/^(Playlist|Bài) mới$/.test(t.title) || named.current.has(id)) return; named.current.add(id);
    change((l) => l.map((x) => (x.id === id && x.by === me ? { ...x, title: (x.kind === "list" ? `Playlist: ${title}` : title).slice(0, 90) } : x))).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tracks]);

  // ---------- Thống kê, giữ sáng màn hình ----------
  const load = useCallback(() => { store.focus().then(setList).catch(() => {}); }, []);
  useEffect(() => { load(); const id = setInterval(load, 60000), off = pomo.onEnd(() => setTimeout(load, 1200)); return () => { clearInterval(id); off(); }; }, [load]);
  useEffect(() => {
    if (!p.running || !("wakeLock" in navigator)) return; let lock: WakeLockSentinel | null = null, live = true;
    const get = () => { if (!document.hidden) navigator.wakeLock.request("screen").then((l) => { if (live) lock = l; else l.release(); }).catch(() => {}); };
    get(); document.addEventListener("visibilitychange", get); return () => { live = false; document.removeEventListener("visibilitychange", get); lock?.release().catch(() => {}); };
  }, [p.running]);
  const sum = (who: "a" | "b", d: string) => list.filter((x) => x.author === who && vnDay(x.done_at) === d);
  const week = Array.from({ length: 7 }, (_, i) => vnDay(Date.parse(`${today}T00:00:00Z`) - 7 * 36e5 - (6 - i) * 864e5)), high = Math.max(60, ...week.flatMap((d) => (["a", "b"] as const).map((w) => sum(w, d).reduce((n, x) => n + x.minutes, 0))));

  const total = p[p.phase] * 60, part = 1 - p.left / total, dots = p.done % 4 || (p.phase === "long" ? 4 : 0);
  // ---------- Chỉnh giờ ngay trên đồng hồ ----------
  const [typing, setTyping] = useState<string | null>(null), idle = !p.running && p.left === total, min = p[p.phase];
  const setMin = (n: number) => pomo.set({ [p.phase]: Math.max(1, Math.min(MAX[p.phase], Math.round(n))) });
  const typed = () => { const n = parseInt(typing ?? "", 10); if (n > 0) setMin(n); setTyping(null); };
  const by = p.phase === "short" ? 1 : 5, less = min > by ? min - by : min - 1, more = min < by ? min + 1 : min + by;
  const step = (n: number, l: string, d: string) => idle && typing === null && <button type="button" className="round" aria-label={l} disabled={n < 1 || min >= MAX[p.phase] && n > min} onClick={() => setMin(n)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} /></svg></button>;
  return (
    <>
      <h1>Tập trung cùng nhau</h1>
      <div className="pomo">
        <section className={`card pomo-main ${p.phase}`}>
          <div className="seg" role="group" aria-label="Chặng">{(Object.keys(phaseName) as Phase[]).map((x) => <button key={x} type="button" aria-pressed={p.phase === x} onClick={() => pomo.go(x)}>{phaseName[x]}</button>)}</div>
          <div className="ring" style={{ "--p": part } as CSSProperties}>
            <svg viewBox="0 0 240 240" aria-hidden="true"><circle cx="120" cy="120" r="108" /><circle className="ring-on" cx="120" cy="120" r="108" pathLength="1" /></svg>
            <div><HeroArt theme={theme} /><div className="ring-time">{step(less, "Bớt thời gian", "M6 12h12")}
              <strong className={p.left >= 6000 ? "long" : ""} role={typing === null ? "timer" : undefined} aria-label={typing === null ? `Còn ${Math.floor(p.left / 60)} phút ${p.left % 60} giây` : undefined}>{typing !== null ? <input autoFocus type="number" inputMode="numeric" min={1} max={MAX[p.phase]} aria-label={`Số phút ${phaseName[p.phase].toLowerCase()}`} value={typing} onFocus={(e) => e.target.select()} onChange={(e) => setTyping(e.target.value.slice(0, 3))} onBlur={typed} onKeyDown={(e) => { if (e.key === "Enter") typed(); if (e.key === "Escape") setTyping(null); }} />
                : idle ? <button type="button" title="Nhập số phút" onClick={() => setTyping(String(min))}>{clock(p.left)}</button> : clock(p.left)}</strong>
              {step(more, "Thêm thời gian", "M6 12h12M12 6v12")}</div><span className="dots" aria-label={`${dots} trên 4 phiên của vòng này`}>{[0, 1, 2, 3].map((i) => <i key={i} className={i < dots ? "on" : ""} />)}</span></div>
          </div>
          {idle && <small className="pomo-hint">Bấm vào số để nhập phút bạn muốn.</small>}
          <div className="actions mid"><button type="button" className="btn big" onClick={p.running ? pomo.pause : pomo.start}>{p.running ? "Tạm dừng" : p.left < total ? "Tiếp tục" : "Bắt đầu"}</button>
            <button type="button" className="btn soft" onClick={() => pomo.go(p.left < total || p.running ? p.phase : p.phase === "focus" ? "short" : "focus")}>{p.left < total || p.running ? "Làm lại" : "Bỏ qua"}</button></div>
          <label className="task">Đang làm gì?<input value={p.task} maxLength={80} placeholder="Học tiếng Anh, làm báo cáo…" onChange={(e) => pomo.set({ task: e.target.value })} /></label>
          <label className="switch"><span>Tự chạy chặng tiếp theo</span><input type="checkbox" role="switch" checked={p.auto} onChange={(e) => pomo.set({ auto: e.target.checked })} /></label>
        </section>

        <section className="card stack pomo-nhac">
          <h2>Nhạc</h2>
          <Select label="Nghe gì khi tập trung" value={track || pref.src in themes || pref.src === "tat" ? pref.src : "nen"} onChange={(src) => setPref({ src })}
            options={[{ value: "nen", label: "Nhạc theo chủ đề hôm nay" }, { value: "tat", label: "Không nhạc" }, ...tracks.map((t) => ({ value: `yt:${t.id}`, label: t.title })), ...Object.entries(themes).map(([value, l]) => ({ value, label: `Nhạc ${l}`, swatch: value }))]} />
          {track && <><YouTube track={track} turn={turn} count={tracks.length} play={playing} volume={pref.volume} shuffle={pref.shuffle} one={pref.one} onShuffle={() => { order.current = []; setPref({ shuffle: !pref.shuffle }); }} onOne={() => setPref({ one: !pref.one })} onStep={jump} onTitle={onTitle} />
            <label className="range">Âm lượng<input type="range" min={0} max={100} value={pref.volume} style={{ "--v": `${pref.volume}%` } as CSSProperties} onChange={(e) => setPref({ volume: Number(e.target.value) })} /></label></>}
          <label className="switch"><span>Tạm dừng nhạc khi nghỉ</span><input type="checkbox" role="switch" checked={pref.rest} onChange={(e) => setPref({ rest: e.target.checked })} /></label>
          <form className="stack addlink" onSubmit={add}><label>Dán link YouTube hoặc YouTube Music<input value={link} inputMode="url" placeholder="https://music.youtube.com/playlist?list=…" onChange={(e) => { setLink(e.target.value); setErr(""); }} /></label>
            <div className="actions"><button className="btn" disabled={busy || !link.trim()}>Thêm vào tủ nhạc</button><span className="saved" role="status">{msg}</span></div></form>
          {err && <p className="err" role="alert">{err}</p>}
          {tracks.length > 0 && <ul className="shelf">{tracks.map((t) => <li key={t.id}><button type="button" className="shelf-pick" aria-pressed={track?.id === t.id} onClick={() => setPref({ src: `yt:${t.id}` })}><b>{t.title}</b><small>{t.kind === "list" ? "Playlist" : "Bài hát"}</small></button>
            <a className="round" href={linkOf(t)} target="_blank" rel="noreferrer" aria-label={`Mở ${t.title} trên YouTube`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5M19 5l-8 8M10 6H7a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-3" /></svg></a>
            <ConfirmButton className="text" disabled={busy} title="Bỏ khỏi tủ nhạc?" text="Muốn nghe lại thì bạn dán link thêm lần nữa." action="Bỏ" onConfirm={() => run(async () => { if (track?.id === t.id && tracks.length > 1) jump(1); await change((l) => l.filter((x) => x.id !== t.id || x.by !== me)); })}>Bỏ</ConfirmButton></li>)}</ul>}
        </section>

        <section className="card stack">
          <h2>Hai đứa hôm nay</h2>
          <div className="duo">{([me, other] as const).map((w) => { const l = sum(w, today); return <div key={w}><b>{nameOf(settings, w)}</b><strong>{l.length}</strong><small>phiên, {l.reduce((n, x) => n + x.minutes, 0)} phút</small></div>; })}</div>
          <div className="week" role="img" aria-label={`Bảy ngày qua: ${week.map((d) => `${d.slice(8)}/${d.slice(5, 7)} ${nameOf(settings, me)} ${sum(me, d).length} phiên, ${nameOf(settings, other)} ${sum(other, d).length} phiên`).join("; ")}`}>{week.map((d) => <div key={d}><span>{([me, other] as const).map((w, i) => <i key={w} className={i ? "two" : ""} style={{ height: `${(sum(w, d).reduce((n, x) => n + x.minutes, 0) / high) * 100}%` }} />)}</span><small>{d === today ? "Nay" : `${Number(d.slice(8))}/${Number(d.slice(5, 7))}`}</small></div>)}</div>
          <p className="legend"><span><i />{nameOf(settings, me)}</span><span><i className="two" />{nameOf(settings, other)}</span></p>
        </section>
      </div>
    </>
  );
}
