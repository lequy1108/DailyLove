/* Luật ô ăn quan. Bàn là một vòng 12 ô: 0 và 6 là ô quan, 1 tới 5 của người đi trước, 7 tới 11 của người kia.
   Nước đi = ô * 2 + chiều (0: tăng số ô, 1: giảm số ô). Cả ván chỉ cần lưu dãy nước đi. */
export type Board = { dan: number[]; quan: [boolean, boolean]; cap: [number, number]; turn: 0 | 1; over: boolean };
/** Một khung hình khi rải quân: ô vừa chạm, số quân đang cầm, số điểm vừa ăn */
export type Frame = { b: Board; at: number; hand: number; ate?: number; note?: string };
export const start = (): Board => ({ dan: [0, 5, 5, 5, 5, 5, 0, 5, 5, 5, 5, 5], quan: [true, true], cap: [0, 0], turn: 0, over: false });
const copy = (b: Board): Board => ({ dan: [...b.dan], quan: [...b.quan], cap: [...b.cap], turn: b.turn, over: b.over });
const mod = (n: number) => (n + 12) % 12;
export const own = (t: 0 | 1) => (t ? [7, 8, 9, 10, 11] : [1, 2, 3, 4, 5]);
export const isQuan = (i: number) => i % 6 === 0;
const big = (b: Board, i: number) => isQuan(i) && b.quan[i / 6];
const worth = (b: Board, i: number) => b.dan[i] + (big(b, i) ? 10 : 0);
export const legal = (b: Board, mv: number) => !b.over && own(b.turn).includes(mv >> 1) && b.dan[mv >> 1] > 0;

export function play(from: Board, mv: number): Frame[] {
  const b = copy(from), d = mv & 1 ? -1 : 1, out: Frame[] = [], snap = (at: number, hand: number, more?: Partial<Frame>) => out.push({ b: copy(b), at, hand, ...more });
  let at = mv >> 1, hand = b.dan[at]; b.dan[at] = 0; snap(at, hand);
  for (let guard = 0; guard < 900; guard++) {
    while (hand) { at = mod(at + d); b.dan[at]++; hand--; snap(at, hand); }
    const next = mod(at + d);
    if (worth(b, next) > 0) { if (isQuan(next)) break; at = next; hand = b.dan[at]; b.dan[at] = 0; snap(at, hand); continue; } // còn quân thì bốc rải tiếp, gặp ô quan thì dừng
    // ô kế trống: ăn ô liền sau, cứ cách một ô trống lại ăn tiếp
    let gap = next, prey = mod(gap + d), ate = false;
    while (worth(b, gap) === 0 && worth(b, prey) > 0) { const n = worth(b, prey); b.cap[b.turn] += n; b.dan[prey] = 0; if (isQuan(prey)) b.quan[prey / 6] = false; snap(prey, 0, { ate: n }); ate = true; at = prey; gap = mod(prey + d); prey = mod(gap + d); }
    if (ate || worth(b, gap) === 0) break;
  }
  if (!worth(b, 0) && !worth(b, 6)) { // hết quan tàn dân, thu quân kéo về
    for (const t of [0, 1] as const) for (const i of own(t)) { b.cap[t] += b.dan[i]; b.dan[i] = 0; }
    b.over = true; snap(-1, 0, { note: "Hết quan, tàn dân, thu quân, kéo về." }); return out;
  }
  b.turn = b.turn ? 0 : 1;
  if (own(b.turn).every((i) => !b.dan[i])) { for (const i of own(b.turn)) b.dan[i] = 1; b.cap[b.turn] -= 5; snap(at, 0, { note: "Hết quân trên sân nên rải lại 5 quân." }); } else snap(at, 0);
  return out;
}
export const replay = (moves: number[]) => { let b = start(); for (const m of moves) { if (!legal(b, m)) break; b = play(b, m).at(-1)!.b; } return b; };
