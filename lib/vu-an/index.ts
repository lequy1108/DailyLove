import type { Case, CaseNote, Question, Role } from "./types";
import type { Slot } from "../types";
import { nuHon } from "./nu-hon";
export * from "./types";
export const cases: Case[] = [nuHon];
/** Slot a đọc dấu vết, slot b lấy lời khai */
export const roleOf = (me: Slot): Role => (me === "a" ? "D" : "L");
export type Both = Record<Role, CaseNote>;
export const solved = (q: Question, n: Both) => q.D.includes(n.D.picks[q.id]) && q.L.includes(n.L.picks[q.id]);
export const isOpen = (c: Case, q: Question, n: Both) => (q.after ?? []).every((id) => solved(c.questions.find((x) => x.id === id)!, n));
export const placeOpen = (c: Case, need: string | undefined, n: Both) => !need || solved(c.questions.find((x) => x.id === need)!, n);
export const allSolved = (c: Case, n: Both) => c.questions.every((q) => solved(q, n));
export const isClosed = (c: Case, n: Both) => allSolved(c, n) && !!n.D.sure && !!n.L.sure && c.verdict.asks.every((a) => n.D.verdict[a.id] === a.ok && n.L.verdict[a.id] === a.ok);
const WHO: Record<Role, string> = { D: "D", L: "L" };
/** Đổi {D}, {L} thành ngôi kể theo người đang đọc */
export const tell = (s: string, me: Role) => s.replace(/\{([DL])(!?)\}/g, (_, r: Role, up: string) => (WHO[r] === me ? (up ? "Tôi" : "tôi") : up ? "Người cộng sự của tôi" : "người cộng sự của tôi"));
