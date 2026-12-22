import { upcoming } from "./dates";
import { nameOf, type Settings, type Slot } from "./types";

type Data = { opened: Slot[]; memories: number };
/** Lời nhắc buổi sáng cho một người, null nếu hôm nay không có gì. */
export function reminderFor(me: Slot, s: Settings, today: string, { opened, memories }: Data) {
  const lines: string[] = [], other = nameOf(s, me === "a" ? "b" : "a"); let url = "/";
  for (const u of upcoming(s, today)) {
    if (u.who === me) { if (u.left === 0) lines.unshift(`Chúc mừng sinh nhật ${nameOf(s, me)}!`); continue; }
    const label = u.personal ? u.label[0].toLowerCase() + u.label.slice(1) : u.label;
    if (u.left === 0) lines.push(`Hôm nay là ${label}.`);
    else if (u.personal ? u.left === 1 || u.left === 7 : u.left === 3) lines.push(`Còn ${u.left} ngày nữa là ${label}.`);
  }
  if (opened.some((x) => x !== me)) { lines.push(`Lời thú tội ${other} hẹn hôm nay đã mở niêm phong.`); url = "/thu-toi"; }
  if (memories > 0) lines.push(`Ngày này năm xưa hai đứa có ${memories} tấm ảnh.`);
  return lines.length ? { title: "Daily Love", body: lines.slice(0, 4).join("\n"), url, tag: `nhac-${today}` } : null;
}
