"use client";
import { useState } from "react";
import { useApp } from "@/components/Shell";
import { IconPicker } from "@/components/IconPicker";
import { PushCard } from "@/components/PushCard";
import { Select } from "@/components/Select";
import { DateField } from "@/components/DateField";
import { store, errorText } from "@/lib/store";
import { themes, type Theme } from "@/lib/dates";
import { defaults } from "@/lib/types";
import { setLively, useLively } from "@/lib/scene";

export default function SettingsPage() {
  const { settings: s, setSettings, preview, setPreview, signOut, today } = useApp();
  const lively = useLively(), [msg, setMsg] = useState(""), [err, setErr] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr("");
    const f = new FormData(e.currentTarget), g = (k: string) => String(f.get(k)).trim();
    const next = {
      ...s,
      siteName: g("siteName") || defaults.siteName, nameA: g("nameA") || defaults.nameA, nameB: g("nameB") || defaults.nameB,
      startDate: g("startDate"), birthdayA: g("birthdayA"), birthdayB: g("birthdayB"),
      punishments: g("punishments").split("\n").map((x) => x.trim().slice(0, 200)).filter(Boolean).slice(0, 12),
    };
    try { next.tracks = (await store.getSettings()).tracks; await store.saveSettings(next); setSettings(next); setMsg("Đã lưu."); } catch (x) { setErr(errorText(x)); }
  }
  return (
    <>
      <h1>Cài đặt</h1>
      <section className="card stack">
        <Select label="Xem thử giao diện" value={preview} onChange={(v) => setPreview(v as Theme | "")} hint="Chỉ đổi trên máy bạn và về tự động khi tải lại trang."
          options={[{ value: "", label: "Tự động theo ngày" }, ...Object.entries(themes).map(([value, label]) => ({ value, label, swatch: value }))]} />
        <label className="switch"><span>Cảnh động<small>Đóng băng, ném tuyết và thứ rơi trên trời. Tắt nếu máy bị nóng hoặc giật.</small></span><input type="checkbox" role="switch" checked={lively} onChange={(e) => setLively(e.target.checked)} /></label>
        <IconPicker />
      </section>
      <PushCard />
      <form onSubmit={save}>
        <section className="card stack">
          <h2>Hai đứa mình</h2>
          <label>Tên website<input name="siteName" defaultValue={s.siteName} maxLength={40} /></label>
          <div className="row"><label>Người thứ nhất<input name="nameA" defaultValue={s.nameA} maxLength={30} /></label><DateField label="Sinh nhật người thứ nhất" name="birthdayA" max={today} defaultValue={s.birthdayA} /></div>
          <div className="row"><label>Người thứ hai<input name="nameB" defaultValue={s.nameB} maxLength={30} /></label><DateField label="Sinh nhật người thứ hai" name="birthdayB" max={today} defaultValue={s.birthdayB} /></div>
          <DateField label="Ngày bắt đầu yêu" name="startDate" max={today} defaultValue={s.startDate} />
        </section>
        <section className="card stack">
          <h2>Vòng quay hình phạt</h2>
          <label>Mỗi dòng một hình phạt, tối đa 12<textarea name="punishments" rows={7} defaultValue={s.punishments.join("\n")} /></label>
        </section>
        <div className="actions"><button className="btn">Lưu cài đặt</button><button type="button" className="btn soft" onClick={signOut}>{store.demo ? "Đổi vai" : "Đăng xuất"}</button><span className="saved" role="status">{msg}</span></div>
        {err && <p className="err" role="alert">{err}</p>}
      </form>
    </>
  );
}
