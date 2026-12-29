"use client";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";

/** `opens`: mục này mở một bảng chọn (id của popover) thay vì chuyển trang, `within` là các trang nằm trong bảng đó. */
export type Destination = { href: string; label: string; icon: ReactNode; opens?: string; within?: string[] };
type Props = {
  items: Destination[];
  /** Đường dẫn đang mở, ví dụ từ usePathname() */
  current: string;
  /** true: có tất Giáng sinh. false: thanh trơn cho ngày thường. */
  festive?: boolean;
  label?: string;
  /** Đồ trang trí ngồi trên thanh, ví dụ <DockTop /> */
  topper?: ReactNode;
  /** Chấm báo có điều mới trên mục mở bảng chọn */
  news?: boolean;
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
export function StockingDock({ items, current, festive = false, label = "Mục chính", topper, news }: Props) {
  const active = items.findIndex((x) => x.href === current || x.within?.includes(current));
  const [swing, setSwing] = useState(0);
  const last = useRef(current);
  useEffect(() => { if (last.current !== current) { last.current = current; setSwing((n) => n + 1); } }, [current]);
  return (
    <nav className={festive ? "dock festive" : "dock"} aria-label={label} style={{ "--n": items.length, "--i": active } as CSSProperties}>
      {topper}
      {active >= 0 && <span className="dock-pill" />}
      <ul>
        {items.map((x, i) => {
          const near = active >= 0 ? Math.abs(i - active) : 9;
          return (
            <li key={x.href}>
              {(() => { const inner = <>{x.icon}<span>{x.label}</span>
                {festive && <span key={near < 2 ? swing : "yen"} className={`stocking${near === 0 ? " go" : near === 1 ? " nudge" : ""}`}><Stocking color={COLORS[i % COLORS.length]} /></span>}</>;
              return x.opens ? <button type="button" popoverTarget={x.opens} aria-current={i === active ? "true" : undefined} onClick={() => setSwing((n) => n + 1)}>{inner}{news && <i className="news"><span className="sr">, có điều mới</span></i>}</button>
                : <Link href={x.href} aria-current={i === active ? "page" : undefined} onClick={() => { if (i === active) setSwing((n) => n + 1); }}>{inner}</Link>; })()}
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
  { href: "", opens: "bang-them", within: ["/tap-trung", "/tuyet", "/dieu-uoc", "/li-xi", "/banh-chung", "/o-an-quan", "/khai-but", "/socola", "/cupid", "/banh-kem", "/hop-qua", "/pinata", "/vu-an", "/cai-dat"], label: "Thêm", icon: <I><rect x="4" y="4" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="4" width="6.5" height="6.5" rx="2" /><rect x="4" y="13.5" width="6.5" height="6.5" rx="2" /><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2" /></I> },
];
