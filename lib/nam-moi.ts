import { todayVN } from "./dates";
import type { Slot } from "./types";

/** Năm mới mà mùa này đang đón: từ tháng 7 trở đi là năm sau, nửa đầu năm là chính năm nay */
export const newYear = (today = todayVN()) => Number(today.slice(0, 4)) + (Number(today.slice(5, 7)) >= 7 ? 1 : 0);
/** Mốc 0:00 ngày 1/1 theo giờ Việt Nam */
export const midnight = (year: number) => Date.parse(`${year}-01-01T00:00:00+07:00`);
export type Wish = { id: string; author: Slot; body: string | null; created_at: string }; // body là null khi còn giữ kín
export const MAX_WISH = 5;

/** Kênh báo: có đèn mới thả, hoặc bấm xem lại màn giao thừa */
const bus = typeof window === "undefined" ? null : new EventTarget();
export type Note = "den" | "xem";
export const tell = (n: Note) => { bus?.dispatchEvent(new Event(n)); };
export const hear = (n: Note, f: () => void) => { bus?.addEventListener(n, f); return () => bus?.removeEventListener(n, f); };
