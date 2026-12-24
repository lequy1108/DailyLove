/** D: người đọc dấu vết. L: người lấy lời khai. {D} và {L} trong lời thoại thành tên của hai đứa. */
export type Role = "D" | "L";
/** Kịch bản: mỗi dòng "AI[đạo cụ]@cảnh: lời". AI: N lời kể, D L hai thám tử, W M B E V A dân làng. Thêm ~ sau AI thì rung màn hình, [-] cất đạo cụ. */
export type Script = string;
export type Clue = { id: string; role: Role; at: string; ask: string; name: string; note: string; play: Script; spot?: [number, number] };
export type Question = { id: string; at: string; ask: string; after?: string[]; D: string[]; L: string[]; hint: string; title: string; play: Script };
export type Case = {
  id: string; title: string; intro: Script;
  places: { id: string; name: string; need?: string; host: string; D: Script; L: Script }[];
  clues: Clue[]; questions: Question[];
  verdict: { play: Script; asks: { id: string; ask: string; ok: number; opts: string[] }[]; wrong: string; differ: string };
  ending: { title: string; at: string; play: Script }[];
};
/** found: manh mối đã có, kèm "noi:x" và "cau:x" cho cảnh đã xem. miss: số lần ghép trượt, để mở gợi ý. */
export type CaseNote = { found: string[]; picks: Record<string, string>; miss: Record<string, number>; verdict: Record<string, number>; begun?: boolean; sure?: boolean; read?: number };
export const blankNote = (): CaseNote => ({ found: [], picks: {}, miss: {}, verdict: {} });
