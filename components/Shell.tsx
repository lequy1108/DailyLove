"use client";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { store, errorText } from "@/lib/store";
import { disablePush, syncPush } from "@/lib/push";
import { birthday, themeFor, todayVN, type Theme } from "@/lib/dates";
import type { Settings, Slot } from "@/lib/types";
import type { AppIcon } from "@/lib/icons";
import { DockTop } from "./DockTop";
import { Garland } from "./Garland";
import { SideDecor } from "./SideDecor";
import { Scene } from "./Scene";
import { Hanoi } from "./Hanoi";
import { Que } from "./Que";
import { Bien } from "./Bien";
import { CongVien } from "./CongVien";
import { BdayShow } from "./BdayShow";
import { Midnight, NewYearPlay } from "./NewYear";
import { SkyLanterns } from "./SkyLanterns";
import { Frost } from "./Frost";
import { SnowPlay } from "./SnowPlay";
import { SnowRoll } from "./SnowRoll";
import { skyNow, useLively } from "@/lib/scene";
import { PomoPill } from "./PomoPill";
import { PlayButton, Weather } from "./Weather";
import { MusicButton } from "./MusicButton";
import { MoreMenu } from "./MoreMenu";
import { StockingDock, destinations } from "./StockingDock";

type Ctx = { icon: AppIcon; me: Slot; settings: Settings; setSettings(s: Settings): void; today: string; theme: Theme; preview: Theme | ""; setPreview(t: Theme | ""): void; signOut(): void };
const C = createContext<Ctx | null>(null);
export const useApp = () => useContext(C)!;

export default function Shell({ icon, children }: { icon: AppIcon; children: ReactNode }) {
  const path = usePathname();
  const [today, setToday] = useState("");
  const [me, setMe] = useState<Slot | null>(null);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [preview, setPreview] = useState<Theme | "">("");
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(""), lively = useLively(), [news, setNews] = useState(false);

  const load = useCallback(async () => {
    try {
      const slot = await store.me();
      if (slot) setSettings(await store.getSettings());
      setMe(slot);
      if (slot) syncPush(slot);
    } catch (e) { setError(errorText(e)); }
    setReady(true);
  }, []);
  useEffect(() => {
    setToday(todayVN()); load();
    const tick = () => setToday(todayVN());
    const id = setInterval(tick, 60000);
    return () => clearInterval(id);
  }, [load]);

  const theme: Theme = !today ? "thuong" : preview || themeFor(today, settings ?? undefined);
  const star = today ? birthday(settings ?? undefined, today) : null, nv = star?.who ?? "b"; // nhân vật chính của map sinh nhật
  useEffect(() => { const root = document.documentElement; root.dataset.theme = theme; root.dataset.nv = nv;
    // Noel, Năm mới, Tết, Valentine, sinh nhật: trời đổi theo giờ thật
    const sky = () => { if (root.dataset.giaoThua !== undefined) root.dataset.sky = "dem"; else if (theme === "noel" || theme === "nammoi" || theme === "tet" || theme === "valentine" || theme === "sinhnhat") root.dataset.sky = skyNow(); else delete root.dataset.sky; paint(); }, paint = () =>
    // thanh trạng thái của điện thoại đổi màu theo chủ đề
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getComputedStyle(document.documentElement).getPropertyValue("--bg").trim());
    sky(); const id = setInterval(sky, 60000); return () => clearInterval(id);
  }, [theme, nv]);
  useEffect(() => { window.scrollTo(0, 0); }, [path]); // để luôn thấy dây trang trí khi đổi trang

  if (!ready || !today) return <p className="wait">Đang mở cửa…</p>;
  const signOut = async () => { await disablePush().catch(() => {}); await store.signOut(); setMe(null); setSettings(null); setPreview(""); };

  return (
    <>
      {theme === "noel" && <><Scene quiet={!lively} />{lively && <><Frost /><SnowPlay />{me && <SnowRoll />}</>}</>}{theme === "nammoi" && <><Hanoi quiet={!lively} />{lively && <NewYearPlay />}</>}{theme === "tet" && <><Que quiet={!lively} today={today} />{lively && <NewYearPlay />}</>}{theme === "valentine" && <><Bien quiet={!lively} names={settings ? `${settings.nameA} ♥ ${settings.nameB}` : undefined} />{lively && <NewYearPlay />}</>}{theme === "sinhnhat" && <><CongVien quiet={!lively} age={star?.age} />{lively && <NewYearPlay />}</>}<SideDecor theme={theme} />{theme === "sinhnhat" && <i className="hat-giay" aria-hidden="true" />}<Garland theme={theme} /><Weather theme={theme} still={!lively} />
      {me && settings ? (
        <C.Provider value={{ icon, me, settings, setSettings, today, theme, preview, setPreview, signOut }}>
          <a className="skip" href="#noi-dung">Tới nội dung chính</a>
          <header className="top"><Link href="/" className="brand">{settings.siteName}</Link><span className="top-do"><MusicButton theme={theme} /><PomoPill me={me}><PlayButton theme={theme} /></PomoPill></span></header>
          {/* Tất và tuyết chỉ dành cho Noel */}
          <div id="cho-gau" />{/* gấu Bắc Cực đi ra từ đây, nằm dưới thanh điều hướng */}
          <StockingDock items={destinations} current={path.startsWith("/anh") ? "/anh" : path} festive={theme === "noel"} topper={<DockTop theme={theme} today={today} />} news={news} />
          <MoreMenu path={path} onNews={setNews} />
          {store.demo && <p className="demo">Đang dùng thử: dữ liệu chỉ lưu trong trình duyệt này. Đổi vai ở mục Cài đặt.</p>}
          {theme === "nammoi" && <><SkyLanterns /><Midnight /></>}{theme === "tet" && <Midnight key="tet" />}{theme === "sinhnhat" && star && <BdayShow star={star} />}
          <main id="noi-dung" tabIndex={-1} key={path}>{children}</main>
        </C.Provider>
      ) : <Login error={error} done={() => { setError(""); return load(); }} />}
    </>
  );
}

function Login({ error, done }: { error: string; done(): Promise<void> }) {
  const [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const enter = async (a: string, b: string) => {
    setBusy(true); setMsg("");
    try { await store.signIn(a, b); await done(); } catch (e) { setMsg(errorText(e)); }
    setBusy(false);
  };
  return (
    <main className="login">
      <h1>Nhà này chỉ có hai chìa khóa</h1>
      {store.demo ? (
        <div className="card stack">
          <p>Bạn đang dùng thử. Chọn một người để vào nhà:</p>
          <button className="btn" onClick={() => enter("a", "")}>Vào với vai người thứ nhất</button>
          <button className="btn soft" onClick={() => enter("b", "")}>Vào với vai người thứ hai</button>
        </div>
      ) : (
        <form className="card stack" onSubmit={(e) => { e.preventDefault(); const f = new FormData(e.currentTarget); enter(String(f.get("email")), String(f.get("password"))); }}>
          <label>Email<input name="email" type="email" autoComplete="username" required /></label>
          <label>Mật khẩu<input name="password" type="password" autoComplete="current-password" required /></label>
          <button className="btn" disabled={busy}>{busy ? "Đang mở…" : "Mở cửa"}</button>
        </form>
      )}
      {(msg || error) && <p className="err" role="alert">{msg || error}</p>}
    </main>
  );
}
