"use client";
import { useEffect, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { clock, phaseName, pomo } from "@/lib/pomodoro";
import type { Slot } from "@/lib/types";

/** Khi đồng hồ đang chạy mà ở trang khác thì hiện giờ còn lại thay cho nút trò chơi. */
export function PomoPill({ me, children }: { me: Slot; children: ReactNode }) {
  const p = useSyncExternalStore(pomo.subscribe, pomo.get, pomo.server), here = usePathname() === "/tap-trung";
  useEffect(() => pomo.boot(me), [me]);
  useEffect(() => { if (!p.running) return; const old = document.title; document.title = `${clock(p.left)} ${phaseName[p.phase]}`; return () => { document.title = old; }; }, [p.running, p.left, p.phase]);
  return p.running && !here ? <Link href="/tap-trung" className="play pill-time" aria-label={`${phaseName[p.phase]}, còn ${clock(p.left)}, mở đồng hồ`}><i aria-hidden="true" />{clock(p.left)}</Link> : children;
}
