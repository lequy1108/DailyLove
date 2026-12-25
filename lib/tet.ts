import { TET, daysBetween, todayVN } from "./dates";
import type { Slot } from "./types";

const CAN = ["Canh", "Tân", "Nhâm", "Quý", "Giáp", "Ất", "Bính", "Đinh", "Mậu", "Kỷ"], CHI = ["Thân", "Dậu", "Tuất", "Hợi", "Tý", "Sửu", "Dần", "Mão", "Thìn", "Tỵ", "Ngọ", "Mùi"];
export const canChi = (y: number) => `${CAN[y % 10]} ${CHI[y % 12]}`;
/** Các năm tháng Chạp đủ 30 ngày, những năm còn lại trong bảng TET có 29 ngày */
const LONG = [2033, 2034, 2035, 2036];

/** Mùa Tết đang tính: ngày mùng 1, còn mấy ngày (âm là trước Tết), tên ngày âm lịch, đã tới 23 tháng Chạp chưa */
export function tetSeason(today = todayVN()) {
  const date = TET.find((t) => daysBetween(t, today) < 15) ?? TET[TET.length - 1], year = Number(date.slice(0, 4)), off = daysBetween(date, today), len = LONG.includes(year) ? 30 : 29, tao = 22 - len;
  const name = off === -1 ? "Đêm giao thừa" : off >= 0 ? `Mùng ${off + 1} Tết` : off >= -len ? `${len + off + 1} tháng Chạp` : "";
  return { date, year, off, tao, name, chi: canChi(year), at: Date.parse(`${date}T00:00:00+07:00`) };
}

// ---------- Lì xì ----------
export type Lucky = { id: string; author: Slot; kind: "chuc" | "phieu" | null; body: string | null; created_at: string; opened_at: string | null; used_at: string | null }; // body là null khi còn dán kín
export const MAX_LUCKY = 6;
export type Couplet = { author: Slot; body: string; created_at: string };

// ---------- Nồi bánh chưng ----------
export type Wood = { author: Slot; at: string };
export const HOUR = 36e5, NEED = 12, MINE = 3;
/** Củi cháy lần lượt, mỗi thanh một giờ. Lửa tắt thì bánh ngừng chín chứ không hỏng. */
export function pot(list: Wood[], now: number, eve: number) {
  let end = 0, burnt = 0; const left: Record<Slot, number> = { a: 0, b: 0 };
  for (const w of [...list].sort((a, b) => a.at.localeCompare(b.at))) { const from = Math.max(end, Date.parse(w.at)); end = from + HOUR; burnt += Math.max(0, Math.min(now, eve, end) - from); if (end > now) left[w.author]++; }
  const done = burnt >= NEED * HOUR - 1;
  return { burnt, end, left, lit: end > now && now < eve && !done, done, full: list.length >= NEED, share: { a: list.filter((w) => w.author === "a").length, b: list.filter((w) => w.author === "b").length } };
}
