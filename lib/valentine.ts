import { todayVN } from "./dates";
import type { Slot } from "./types";

/** Mùa Valentine đang tính: hết tháng 2 thì chuyển sang năm sau. Hộp chocolate mở lúc 0:00 ngày 14/2 */
export function valSeason(today = todayVN()) { const y = Number(today.slice(0, 4)) + (Number(today.slice(5, 7)) > 2 ? 1 : 0); return { year: y, at: Date.parse(`${y}-02-14T00:00:00+07:00`) }; }
/** Ngày hiện hai trò trong mục Thêm: sớm hơn map vài hôm để kịp làm hộp, hết tháng 2 mới cất */
export const valShown = (today: string) => { const md = today.slice(5); return md >= "02-10" && md <= "02-29"; };

export type Choco = { id: string; author: Slot; cell: number; look: number | null; body: string | null; eaten_at: string | null }; // body và look là null khi hộp còn khóa
export const CELLS = 9, LOOKS = ["Trái tim", "Vỏ sò", "Vuông vân sữa", "Hoa dâu", "Ngôi sao", "Tròn hạt dẻ"];
export type Best = { author: Slot; best: number };
