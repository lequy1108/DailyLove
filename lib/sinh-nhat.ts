import type { Bday } from "./dates";
import type { Slot } from "./types";

export const other = (s: Slot): Slot => (s === "a" ? "b" : "a");
/** 0:00 ngày sinh nhật, giờ Việt Nam */
export const bdayAt = (b: Bday) => Date.parse(`${b.date}T00:00:00+07:00`);
/** Khi nào các mục sinh nhật hiện trong Thêm. Người có sinh nhật chỉ thấy từ đúng ngày, để không lộ chuyện đang được chuẩn bị */
export const bdayShown = (b: Bday | null, me: Slot): b is Bday => !!b && b.off <= 14 && b.off >= (b.who === me ? 0 : -14);

// ---------- Bánh ----------
export type CakeLook = { tang: number; cot: number; kem: number; vien: number; than: number; tren: number[]; chu: string };
export const COT = [["Vani", "#ffe3b0"], ["Chocolate", "#8a5139"], ["Dâu", "#ffb7c5"], ["Trà xanh", "#bfd9a0"], ["Khoai môn", "#cdb8ee"], ["Dừa trắng", "#fff7ec"]] as const;
export const KEM = [["Kem tươi", "#fffaf2"], ["Hồng", "#ff8fb0"], ["Chocolate", "#6d3f2c"], ["Vàng chanh", "#ffd65e"], ["Xanh biển", "#86cfe4"], ["Tím", "#ab8be0"]] as const;
export const VIEN = ["Chảy", "Bông kem", "Dải nơ"], THAN = ["Trơn", "Chấm bi", "Trái tim", "Lượn sóng", "Cốm màu"], TREN = ["Bỏ trống", "Dâu tây", "Cherry", "Việt quất", "Ngôi sao", "Trái tim", "Macaron", "Bông hoa"];
export const MAX_CHU = 22;
export const plain: CakeLook = { tang: 2, cot: 0, kem: 0, vien: 0, than: 0, tren: [1, 3, 1, 3, 1], chu: "" };
const pick = (v: unknown, n: number, d = 0) => (Number.isInteger(v) && (v as number) >= 0 && (v as number) < n ? (v as number) : d);
/** Dữ liệu từ máy chủ về thì soát lại từng trường trước khi vẽ */
export function cakeFrom(v: unknown): CakeLook { const o = (v ?? {}) as Partial<CakeLook>, t = Array.isArray(o.tren) ? o.tren : []; return { tang: pick(o.tang, 4, 2) || 1, cot: pick(o.cot, COT.length), kem: pick(o.kem, KEM.length), vien: pick(o.vien, VIEN.length), than: pick(o.than, THAN.length), tren: [0, 1, 2, 3, 4].map((i) => pick(t[i], TREN.length)), chu: String(o.chu ?? "").slice(0, MAX_CHU) }; }

// ---------- Quà ----------
export type Present = { id: string; who: Slot; author: Slot; kind: "chuc" | "phieu" | "anh"; body: string; photo: string | null; wrap: number; opened_at: string | null; used_at: string | null };
export const MAX_GIFT = 6, KIND = { chuc: "Lời chúc", phieu: "Phiếu quà", anh: "Ảnh" } as const;
export const WRAP = [["#e8483f", "#ffd65e"], ["#3f8fd6", "#fff3d0"], ["#ff8fb0", "#ffffff"], ["#3aa58f", "#ffd65e"], ["#8f6bc8", "#ffb7d2"], ["#ffc23d", "#e8483f"]] as const;

// ---------- Điều ước và piñata ----------
export type BdayWish = { author: Slot; year: number; body: string };
export type Pinata = { a: number; b: number };
export const HITS = 100, MINE_HITS = 70;
/** Tất cả những gì máy này được phép thấy của một mùa sinh nhật */
export type Party = { cake: { author: Slot; look: CakeLook } | null; gifts: Present[]; wishes: BdayWish[]; pinata: Pinata };
const CANDY = ["Được chọn phim tối nay", "Một cái ôm thật lâu", "Miễn rửa bát một ngày", "Một ly trà sữa", "Được ngủ nướng, không ai gọi", "Một bài hát theo yêu cầu", "Một lần được nhường điều khiển", "Mười phút xoa vai", "Một món ăn vặt tự chọn", "Một tấm ảnh chụp chung ngay bây giờ", "Được khen ba câu liền", "Một chuyến đi dạo buổi tối"];
/** Phiếu rơi ra từ piñata: người có sinh nhật được 4, người kia được 2. Hai máy tự tính ra giống nhau */
export function candies(who: Slot, year: number) { let h = year * 7919 + (who === "a" ? 13 : 101); const l = [...CANDY], out: string[] = []; for (let i = 0; i < 6; i++) { h = (h * 1103515245 + 12345) & 0x7fffffff; out.push(l.splice(h % l.length, 1)[0]); } return { star: out.slice(0, 4), guest: out.slice(4) }; }
