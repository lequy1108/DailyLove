"use client";
import { useCallback, useEffect, useState } from "react";
import { useApp } from "@/components/Shell";
import { Wheel } from "@/components/Wheel";
import { DateField } from "@/components/DateField";
import { ConfirmButton } from "@/components/ConfirmButton";
import { store, errorText } from "@/lib/store";
import { showDate } from "@/lib/dates";
import { defaults, nameOf, type Confession } from "@/lib/types";

export default function Confessions() {
  const { me, settings, today } = useApp();
  const other = nameOf(settings, me === "a" ? "b" : "a");
  const [list, setList] = useState<Confession[] | null>(null), [err, setErr] = useState(""), [wheel, setWheel] = useState(""), [busy, setBusy] = useState(false), [round, setRound] = useState(0);
  const load = useCallback(() => store.confessions().then(setList).catch((e) => setErr(errorText(e))), []);
  useEffect(() => { load(); }, [load]);
  const run = async (f: () => Promise<void>) => { setBusy(true); setErr(""); try { await f(); } catch (e) { setErr(errorText(e)); } await load(); setBusy(false); };
  const punish = settings.punishments.length ? settings.punishments : defaults.punishments;
  return (
    <>
      <h1>Góc thú tội</h1>
      <form key={round} className="card stack" onSubmit={(e) => {
        e.preventDefault(); const f = new FormData(e.currentTarget), body = String(f.get("body")).trim();
        if (body) run(async () => { await store.confess(me, body, String(f.get("open")) || null); setRound((n) => n + 1); });
      }}>
        <label>Hôm nay bạn muốn thú nhận gì với {other}?<textarea name="body" rows={4} maxLength={3000} required placeholder="Hộp bánh trong tủ lạnh là do mình…" /></label>
        <DateField label="Hẹn ngày mở (không bắt buộc)" name="open" min={today} hint={`${other} sẽ không thấy gì cho tới ngày đó.`} />
        <button className="btn" disabled={busy}>Thú nhận</button>
      </form>
      {err && <p className="err" role="alert">{err}</p>}
      {list?.length === 0 && <div className="card blank"><p>Chưa ai có tội cả. Đáng ngờ thật.</p></div>}
      <ul className="conf">{list?.map((c) => {
        const mine = c.author === me, sealed = !!c.open_on && c.open_on > today;
        return (
          <li key={c.id} className="card">
            <p className="who">{nameOf(settings, c.author)}, {showDate(new Date(Date.parse(c.created_at) + 7 * 36e5).toISOString())}</p>
            <p className="body">{c.body}</p>
            {c.status === "forgiven" && <p className="stamp">Đã tha thứ</p>}
            {c.status === "punished" && <p className="stamp bad">Phạt: {c.punishment}</p>}
            {c.status === "pending" && (mine ? <p className="who">{sealed ? `Đang niêm phong tới ${showDate(c.open_on!)}` : `Đang chờ ${other} phán xử`}</p>
              : wheel === c.id ? <Wheel items={punish} onDone={(x) => run(async () => { await store.judge(c.id, "punished", x); setWheel(""); })} />
              : <div className="actions"><button className="btn" disabled={busy} onClick={() => run(() => store.judge(c.id, "forgiven", null))}>Tha thứ</button><button className="btn soft" disabled={busy} onClick={() => setWheel(c.id)}>Phạt</button></div>)}
            {mine && <ConfirmButton className="text" disabled={busy} title="Xóa lời thú tội này?" text="Cả hai sẽ không đọc lại được nữa." action="Xóa" onConfirm={() => run(() => store.deleteConfession(c.id))}>Xóa lời này</ConfirmButton>}
          </li>);
      })}</ul>
    </>
  );
}
