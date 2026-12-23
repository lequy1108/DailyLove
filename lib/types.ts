export type Slot = "a" | "b";
export type Settings = {
  siteName: string; nameA: string; nameB: string;
  startDate: string; birthdayA: string; birthdayB: string; // YYYY-MM-DD hoặc rỗng
  punishments: string[];
  tracks?: Track[]; // tủ nhạc của từng người ở trang Tập trung, phân theo by
};
export type Track = { kind: "video" | "list"; id: string; title: string; by: Slot };
export type Focus = { id: string; author: Slot; minutes: number; done_at: string };
export type SnowDrawing = { id: string; author: Slot; strokes: number[][]; created_at: string };
export type SnowSlot = "mu" | "mat" | "mui" | "khan" | "tay" | "cuc";
export type SnowPart = { slot: SnowSlot; look: number; author: Slot; day: string };
export type Photo = { id: string; author: Slot; caption: string; place: string; taken_on: string; created_at: string; likes: Slot[]; comments: number };
export type Confession = {
  id: string; author: Slot; body: string; open_on: string | null;
  status: "pending" | "forgiven" | "punished"; punishment: string | null; created_at: string;
};
export type Letter = { id: string; author: Slot; body: string; open_at: string; read_at: string | null; created_at: string; replies: number };
export type Reply = { id: string; author: Slot; body: string; created_at: string };
export type PushSub = { endpoint: string; slot: Slot; p256dh: string; auth: string };
export const defaults: Settings = {
  siteName: "Góc của hai đứa", nameA: "Mình", nameB: "Người ấy", startDate: "", birthdayA: "", birthdayB: "",
  punishments: ["Rửa bát 3 ngày", "Bao trà sữa", "Massage 10 phút", "Ôm 5 phút", "Hát một bài", "Nấu bữa tối"],
};
export const nameOf = (s: Settings, slot: Slot) => (slot === "a" ? s.nameA : s.nameB);
