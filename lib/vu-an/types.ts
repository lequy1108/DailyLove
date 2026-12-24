/** D: người đọc dấu vết. L: người lấy lời khai. Trong lời văn, {D} và {L} thành "tôi" hoặc "người cộng sự của tôi" tùy người đọc. */
export type Role = "D" | "L";
export type Clue = { id: string; role: Role; at: string; ask: string; name: string; text: string };
export type Question = { id: string; ask: string; after?: string[]; D: string[]; L: string[]; hint: string; title: string; text: string };
export type Case = {
  id: string; title: string; intro: string;
  places: { id: string; name: string; need?: string; D: string; L: string }[];
  clues: Clue[]; questions: Question[];
  verdict: { intro: string; asks: { id: string; ask: string; ok: number; opts: string[] }[]; wrong: string; differ: string };
  ending: { title: string; text: string }[];
};
/** Tiến độ của một người. miss: số lần ghép trượt của từng câu, để mở gợi ý. */
export type CaseNote = { found: string[]; picks: Record<string, string>; miss: Record<string, number>; verdict: Record<string, number>; begun?: boolean; sure?: boolean; read?: number };
export const blankNote = (): CaseNote => ({ found: [], picks: {}, miss: {}, verdict: {} });
