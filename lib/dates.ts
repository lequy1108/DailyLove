import type { Settings, Slot } from "./types";

// Mùng 1 Tết theo giờ Việt Nam
export const TET = ["2026-02-17", "2027-02-06", "2028-01-26", "2029-02-13", "2030-02-02", "2031-01-23",
  "2032-02-11", "2033-01-31", "2034-02-19", "2035-02-08", "2036-01-28"];

export const todayVN = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(new Date());
const num = (d: string) => { const [y, m, x] = d.split("-").map(Number); return Date.UTC(y, m - 1, x) / 864e5; };
const str = (n: number) => new Date(n * 864e5).toISOString().slice(0, 10);
export const daysBetween = (a: string, b: string) => num(b) - num(a);
export { num as toDay, str as fromDay };
export const showDate = (d: string) => d.slice(0, 10).split("-").reverse().join("/");
/** "20:00 ngày 24/12/2026" theo giờ Việt Nam */
export const showTime = (iso: string) => { const t = new Date(Date.parse(iso) + 7 * 36e5).toISOString(); return `${t.slice(11, 16)} ngày ${showDate(t)}`; };

function nextYearly(md: string, today: string) {
  const y = Number(today.slice(0, 4));
  const d = str(num(`${y}-${md}`));
  return d >= today ? d : str(num(`${y + 1}-${md}`));
}

export type Upcoming = { label: string; date: string; left: number; personal: boolean; who?: Slot };
export function upcoming(s: Settings, today: string): Upcoming[] {
  const list: [string, string | undefined, boolean?, Slot?][] = [
    ["Noel", nextYearly("12-24", today)], ["Năm mới", nextYearly("01-01", today)],
    ["Tết", TET.find((d) => d >= today)], ["Valentine", nextYearly("02-14", today)],
    ["Quốc tế Phụ nữ 8/3", nextYearly("03-08", today)], ["Phụ nữ Việt Nam 20/10", nextYearly("10-20", today)],
  ];
  if (s.birthdayA) list.push([`Sinh nhật ${s.nameA}`, nextYearly(s.birthdayA.slice(5), today), true, "a"]);
  if (s.birthdayB) list.push([`Sinh nhật ${s.nameB}`, nextYearly(s.birthdayB.slice(5), today), true, "b"]);
  if (s.startDate && s.startDate <= today) {
    const anniv = nextYearly(s.startDate.slice(5), today);
    const years = Number(anniv.slice(0, 4)) - Number(s.startDate.slice(0, 4));
    if (years > 0) list.push([`Kỷ niệm ${years} năm`, anniv, true]);
    const hundred = Math.ceil((daysBetween(s.startDate, today) + 1) / 100) * 100;
    list.push([`Tròn ${hundred.toLocaleString("vi-VN")} ngày`, str(num(s.startDate) + hundred - 1), true]);
  }
  return list.filter((x): x is [string, string, boolean?, Slot?] => !!x[1])
    .map(([label, date, personal = false, who]) => ({ label, date, left: daysBetween(today, date), personal, who }))
    .sort((a, b) => a.left - b.left);
}

/** Sinh nhật gần hôm nay nhất: `off` âm là còn mấy ngày nữa, dương là đã qua mấy ngày. Qua 30 ngày thì tính sang năm sau */
export type Bday = { who: Slot; date: string; year: number; off: number; age: number };
export function birthday(s: Settings | undefined, today: string): Bday | null {
  const one = (who: Slot, born: string): Bday | null => {
    const [by, m, d] = born.split("-").map(Number), y = Number(today.slice(0, 4)); if (!by || !m || !d) return null;
    for (const year of [y - 1, y, y + 1]) { const date = str(Date.UTC(year, m - 1, d) / 864e5), off = daysBetween(date, today); if (off <= 30) return { who, date, year, off, age: year - by }; } // sinh 29/2 thì năm thường rơi vào 1/3
    return null;
  };
  const l = [one("a", s?.birthdayA ?? ""), one("b", s?.birthdayB ?? "")].filter((x): x is Bday => !!x);
  return l.sort((p, q) => Math.abs(p.off) - Math.abs(q.off))[0] ?? null;
}

export const themes = {
  thuong: "Ngày thường", noel: "Noel", nammoi: "Năm mới", tet: "Tết", valentine: "Valentine",
  hoa: "8/3 và 20/10", sinhnhat: "Sinh nhật", kyniem: "Kỷ niệm",
} as const;
export type Theme = keyof typeof themes;

export function themeFor(today: string, s?: Settings): Theme {
  const md = today.slice(5);
  if (s?.startDate && s.startDate < today && s.startDate.slice(5) === md) return "kyniem";
  const b = birthday(s, today); if (b?.off === 0) return "sinhnhat";
  if (md >= "02-12" && md <= "02-14") return "valentine"; // ưu tiên hơn Tết khi trùng
  if (TET.some((t) => { const d = daysBetween(t, today); return d >= -14 && d <= 7; })) return "tet";
  if (md >= "12-10" && md <= "12-27") return "noel";
  if (md >= "12-28" || md <= "01-02") return "nammoi";
  if ((md >= "03-05" && md <= "03-08") || (md >= "10-17" && md <= "10-20")) return "hoa";
  if (b && b.off >= -2 && b.off <= 1) return "sinhnhat"; // trước 2 ngày, sau 1 ngày, nhường các dịp lễ khác nếu trùng
  return "thuong";
}
