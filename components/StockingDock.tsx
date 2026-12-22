"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";

export type Destination = { href: string; label: string; icon: ReactNode };
type Props = {
  items: Destination[];
  /** Đường dẫn đang mở, ví dụ từ usePathname() */
  current: string;
  /** true: có tuyết và tất Giáng sinh. false: thanh trơn cho ngày thường. */
  festive?: boolean;
  label?: string;
};
const COLORS = ["#ff6056", "#ffdf69", "#61f9d7", "#ffa855", "#9ad0ff"];

function Stocking({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 34 46" width="31" height="42" aria-hidden="true">
      <path d="M17 0v7" stroke="#152720" strokeWidth="2" strokeLinecap="round" />
      <path d="M10 12h14v16c0 2 1 3 3 4l3 1.500c3 1.500 4 4 3 6.500-1 2-3 3-5 3H17c-4 0-7-3-7-7Z" fill={color} />
      <path d="m27 32 3 1.500c3 1.500 4 4 3 6.500-1 2-3 3-5 3h-3c-1-4 0-8 2-11ZM10 31v5c0 4 3 7 7 7 0-5-2-10-7-12Z" fill="#fff" opacity=".7" />
      <rect x="7" y="6" width="20" height="9" rx="4.5" fill="#fff" />
    </svg>
  );
}

/** Thanh điều hướng nổi. Chọn một mục thì chiếc tất của mục đó đung đưa dưới mái tuyết. */
export function StockingDock({ items, current, festive = false, label = "Mục chính" }: Props) {
  const active = items.findIndex((x) => x.href === current);
  const [swing, setSwing] = useState(0);
  const last = useRef(current);
  useEffect(() => { if (last.current !== current) { last.current = current; setSwing((n) => n + 1); } }, [current]);
  return (
    <nav className={festive ? "dock festive" : "dock"} aria-label={label} style={{ "--n": items.length, "--i": active } as CSSProperties}>
      {festive && (
        <svg className="snowcap" viewBox="0 0 400 26" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 13C0 9 2 7 6 7Q40 0 74 7Q120 -3 166 7Q202 0 239 7Q282 -2 326 7Q360 1 394 7C398 7 400 9 400 13C397 22 369 22 366 13C361 26 325 26 320 13C317 21 293 21 290 13C285 27 243 27 238 13C234 23 204 23 200 13C197 20 175 20 172 13C167 26 129 26 124 13C120 22 92 22 88 13C83 25 43 25 38 13C34 21 4 21 0 13Z" fill="#fff" />
        </svg>)}
      {active >= 0 && <span className="dock-pill" />}
      <ul>
        {items.map((x, i) => {
          const near = active >= 0 ? Math.abs(i - active) : 9;
          return (
            <li key={x.href}>
              <Link href={x.href} aria-current={i === active ? "page" : undefined} onClick={() => { if (i === active) setSwing((n) => n + 1); }}>
                {x.icon}<span>{x.label}</span>
                {festive && <span key={near < 2 ? swing : "yen"} className={`stocking${near === 0 ? " go" : near === 1 ? " nudge" : ""}`}><Stocking color={COLORS[i % COLORS.length]} /></span>}
              </Link>
            </li>);
        })}
      </ul>
    </nav>
  );
}

const I = ({ children }: { children: ReactNode }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>;
export const destinations: Destination[] = [
  { href: "/", label: "Nhà", icon: <I><path d="M4 11 12 4l8 7v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2ZM10 20v-5h4v5" /></I> },
  { href: "/anh", label: "Ảnh", icon: <I><rect x="3" y="4" width="18" height="16" rx="4" /><circle cx="8.5" cy="9.5" r="1.5" /><path d="m4 18 5-5 3 3 4-4 5 5" /></I> },
  { href: "/thu", label: "Thư", icon: <I><rect x="3" y="5" width="18" height="14" rx="4" /><path d="m4.500 8 7.500 5.500L19.500 8" /></I> },
  { href: "/thu-toi", label: "Thú tội", icon: <I><path d="M12 20c-1.500 0-3-.3-4.300-.9L3 20l1.300-3.800A7.500 7.500 0 0 1 3 12c0-4.400 4-8 9-8s9 3.600 9 8-4 8-9 8Z" /><path d="M12 15.500c-4-2.500-3.500-5.500-1.700-5.500.9 0 1.500.6 1.700 1.200.2-.6.8-1.200 1.700-1.200 1.800 0 2.300 3-1.700 5.500Z" /></I> },
  { href: "/cai-dat", label: "Cài đặt", icon: <I><path d="M4 7h9M19 7h1M4 17h1M11 17h9" /><circle cx="16" cy="7" r="3" /><circle cx="8" cy="17" r="3" /></I> },
];
