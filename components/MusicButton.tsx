"use client";
import { useEffect, useSyncExternalStore } from "react";
import { music } from "@/lib/music";
import type { Theme } from "@/lib/dates";

export function MusicButton({ theme }: { theme: Theme }) {
  const on = useSyncExternalStore(music.subscribe, music.on, () => false);
  useEffect(() => { music.setTheme(theme); }, [theme]);
  useEffect(() => music.start(), []);
  return (
    <button type="button" className={on ? "play tune on" : "play tune"} aria-pressed={on} aria-label="Nhạc nền" title={on ? "Tắt nhạc" : "Bật nhạc"} onClick={music.toggle}>
      {on ? <span className="bars" aria-hidden="true"><i /><i /><i /><i /></span>
        : <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4.600 20 2.500v12.700a3.300 3.300 0 1 1-2-3V7.400L11 8.700v8.500a3.300 3.300 0 1 1-2-3Z" /></svg>}
    </button>
  );
}
