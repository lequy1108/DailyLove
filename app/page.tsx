"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/Shell";
import { HeroArt } from "@/components/SideDecor";
import { Hang } from "@/components/Hang";
import { GiftArea } from "@/components/Letter";
import { YardCard } from "@/components/YardCard";
import { CaseCard } from "@/components/CaseCard";
import { PushInvite } from "@/components/PushCard";
import { store, errorText } from "@/lib/store";
import { daysBetween, showDate, upcoming } from "@/lib/dates";
import { nameOf, type Confession, type Photo } from "@/lib/types";

export default function Home() {
  const { settings: s, me, today, theme } = useApp();
  const [photos, setPhotos] = useState<Photo[]>([]), [conf, setConf] = useState<Confession[]>([]), [err, setErr] = useState("");
  const load = useCallback(() => { Promise.all([store.photos(), store.confessions()]).then(([p, c]) => { setPhotos(p); setConf(c); }).catch((e) => setErr(errorText(e))); }, []);
  useEffect(load, [load]);
  const days = s.startDate ? daysBetween(s.startDate, today) + 1 : 0 /* tính cả ngày đầu */;
  const waiting = conf.filter((c) => c.author !== me && c.status === "pending").length;
  const past = photos.filter((p) => p.taken_on.slice(5) === today.slice(5) && p.taken_on.slice(0, 4) < today.slice(0, 4));
  return (
    <>
      <GiftArea />
      <div className="home">
      <section className={days > 999 ? "hero long" : "hero"}>
        <h1>{s.nameA} và {s.nameB}</h1>
        {days > 0 ? <p className="count"><strong>{days.toLocaleString("vi-VN")}</strong><span>ngày bên nhau, từ {showDate(s.startDate)}</span></p>
          : <p><Link className="btn" href="/cai-dat">Điền ngày bắt đầu yêu</Link></p>}
        <HeroArt theme={theme} />
      </section>
      <section className="soon">
        <h2>Sắp tới</h2>
        <ul className="next">{upcoming(s, today).slice(0, 4).map((u) => <li key={u.label}><span>{u.label}<small>{showDate(u.date)}</small></span><b>{u.left === 0 ? "Hôm nay" : `${u.left} ngày`}</b></li>)}</ul>
      </section>
      </div>
      <Link className="card focus-link" href="/tap-trung"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" /><path d="M12 9v4l2.500 2M9 2.500h6" /></svg><span><b>Tập trung cùng nhau</b><small>Đồng hồ Pomodoro kèm nhạc</small></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></Link>
      {theme === "noel" && <YardCard />}
      <CaseCard />
      <PushInvite />
      {err && <p className="err" role="alert">{err}</p>}
      {waiting > 0 && <Link className="notice" href="/thu-toi"><span>{nameOf(s, me === "a" ? "b" : "a")} có {waiting} lời thú tội đang chờ bạn phán xử</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg></Link>}
      {past.length > 0 && <section><h2>Ngày này năm xưa</h2><Hang photos={past.slice(0, 6)} onChanged={load} /></section>}
      <section>
        <div className="head"><h2>Ảnh mới nhất</h2>{photos.length > 0 && <Link className="more" href="/anh">Xem cả album ({photos.length})</Link>}</div>
        {photos.length ? <Hang photos={photos.slice(0, 6)} album={photos} onChanged={load} />
          : <div className="card blank"><p>Dây còn trống, chưa có tấm ảnh nào.</p><Link className="btn" href="/anh">Treo tấm ảnh đầu tiên</Link></div>}
      </section>
    </>
  );
}
