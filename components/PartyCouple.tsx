import type { Slot } from "@/lib/types";

/* Hai bạn của map sinh nhật, vẽ kiểu tranh minh họa: dáng người lớn, nhìn từ phía sau, nắm tay nhau ngắm công viên.
   Đáy giữa ở (0, 0), cao khoảng 206, chùm bóng lên tới khoảng 330. `who` là người có sinh nhật: đội vương miện. Người kia cầm chùm bóng. */
const SKIN = "#e8b491", SKIN2 = "#c98d6c";
const Crown = () => <path d="M-10 4-12.500-9-5.500-3 0-13 5.500-3 12.500-9 10 4Q0 7.500-10 4Z" fill="#f2b84b" stroke="#fff1c9" strokeWidth=".8" strokeLinejoin="round" />;
/** Chùm bóng: mỗi quả một màu trầm, chỉ có một vệt sáng mảnh */
const Bunch = () => <g className="chum-bong"><path d="M0 0C4-60-22-120-30-168M0 0C2-70 2-130 0-196M0 0C6-60 26-116 34-160M0 0C2-50-6-90-8-128M0 0C4-50 16-84 18-120" fill="none" stroke="var(--day-bong)" strokeWidth="1" />{[[-30, -190, 21, "#c8553f"], [34, -181, 20, "#e0a13c"], [0, -219, 23, "var(--nhan)"], [18, -141, 18, "#d98873"], [-8, -150, 19, "#f0d3a4"]].map(([x, y, r, f], i) => { const X = Number(x), Y = Number(y), k = Number(r); return <g key={i} transform={`translate(${X} ${Y})`}><path d={`M-3 ${k * 1.18 + 5}h6L0 ${k * 1.12}Z`} fill={f as string} /><ellipse rx={k} ry={k * 1.17} fill={f as string} /><path d={`M0 ${-k * 1.17}A${k} ${k * 1.17} 0 0 0 0 ${k * 1.17}A${k * 1.5} ${k * 1.5} 0 0 1 0 ${-k * 1.17}Z`} fill="#1a1030" opacity=".16" /><path d={`M${k * 0.62} ${-k * 0.56}Q${k * 0.86} ${-k * 0.1} ${k * 0.7} ${k * 0.34}`} fill="none" stroke="#fff6dd" strokeWidth="1.800" strokeLinecap="round" opacity=".75" /></g>; })}</g>;

export function PartyCouple({ who }: { who: Slot }) {
  const a = who === "a";
  return (
    <g data-cham="doi">
      <path d="M-52-2C-90 0-140 6-168 12-120 12-20 10 60 3 62-1 0-6-52-2Z" fill="#120a24" opacity=".2" />
      {/* bạn nam: sơ mi xắn tay, quần âu */}
      <g className="tho" transform="translate(-31 0)">
        {!a && <g transform="translate(-33 -112)"><Bunch /></g>}
        <path d="M-21-110H2L-1-70-5-5H-18L-23-62Z" fill="#2b3350" /><path d="M22-110H-2L1-70 5-5H18L24-62Z" fill="#343d5e" /><path d="M-20-6H-4Q-3 1-8 2H-19Q-24 1-20-6ZM4-6H19Q24 1 19 2H8Q3 1 4-6Z" fill="#1b1f33" />
        <path d="M-7-182H7V-164Q0-158-7-164Z" fill={SKIN2} />
        <path d="M-9-169C-20-167-27-161-28-150L-23-106Q0-101 24-106L28-150C27-161 20-167 9-169Q0-162-9-169Z" fill="#f1e7d6" /><path d="M0-164C-3-146-3-122 0-103L24-106 28-150C27-161 20-167 9-169Z" fill="#fff" opacity=".35" /><path d="M-23-112Q0-106 23-112L24-105Q0-99-23-105Z" fill="#6b4632" /><path d="M-13-150Q-8-132-12-116M12-152Q9-134 14-118" fill="none" stroke="#c9b9a2" strokeWidth="1.600" strokeLinecap="round" />
        {a ? <path d="M-25-153Q-35-132-32-112-31-100-29-92" fill="none" stroke={SKIN} strokeWidth="8" strokeLinecap="round" /> : <path d="M-25-153Q-38-138-35-124L-33-112" fill="none" stroke={SKIN} strokeWidth="8" strokeLinecap="round" />}
        <path d="M-25-155Q-33-142-33-129" fill="none" stroke="#e4d8c4" strokeWidth="13" strokeLinecap="round" /><path d="M25-155Q34-134 33-112L36-95" fill="none" stroke={SKIN} strokeWidth="8" strokeLinecap="round" /><path d="M25-155Q32-142 33-130" fill="none" stroke="#fbf4e6" strokeWidth="13" strokeLinecap="round" />
        <g className="dau-chang"><g transform="translate(0 -192) rotate(5)"><ellipse cx="10.500" cy="3" rx="2.600" ry="4" fill={SKIN} /><path d="M-11 2C-13-13-4-17 1-17 10-17 14-9 12 3 11 11 6 15 0 15-6 15-10 10-11 2Z" fill="#2a2030" /><path d="M2-16C10-15 14-8 12 3 11 10 8 13 5 14 9 5 9-8 2-16Z" fill="#4a3a48" />{a && <g transform="translate(0 -17)"><Crown /></g>}</g></g>
      </g>
      {/* bạn nữ: váy dài, tóc bay theo gió */}
      <g className="tho em" transform="translate(33 0)">
        {a && <g transform="translate(30 -100)"><Bunch /></g>}
        <path d="M-8-58-7-7M7-58 6-7" stroke={SKIN} strokeWidth="6.500" strokeLinecap="round" /><path d="M-11-8H-3L-4 2H-10ZM3-8H10L10 2H4Z" fill="#8c3b44" />
        <path d="M-5-166H5V-150H-5Z" fill={SKIN2} />
        <g className="vay-gio"><path d="M-13-112C-20-92-30-70-34-46-24-40-12-44-2-40 10-36 24-46 36-44 32-70 20-94 13-112Z" fill="var(--vay)" /><path d="M2-112C4-88 4-62 0-41 12-37 24-46 36-44 32-70 20-94 13-112Z" fill="#fff" opacity=".16" /><path d="M-8-106Q-14-74-18-46M6-106Q12-76 18-44" fill="none" stroke="#2a1030" strokeWidth="1.400" opacity=".22" strokeLinecap="round" /></g>
        <path d="M-14-150Q-17-134-13-110H13Q17-134 14-150 8-154 0-146-8-154-14-150Z" fill="var(--vay)" /><path d="M0-146C2-134 2-120 0-110H13Q17-134 14-150 8-154 0-146Z" fill="#fff" opacity=".16" />
        <path d="M-14-150Q-24-128-25-112L-27-95" fill="none" stroke={SKIN} strokeWidth="6.500" strokeLinecap="round" />{a ? <path d="M14-150Q26-134 30-118V-100" fill="none" stroke={SKIN} strokeWidth="6.500" strokeLinecap="round" /> : <path d="M14-150Q23-130 22-112L20-94" fill="none" stroke={SKIN} strokeWidth="6.500" strokeLinecap="round" />}
        <g className="dau-nang"><g transform="translate(0 -177) rotate(-7)"><path d="M-10 0C-12-12-4-15.500 1-15.500 9-15.500 13-9 11 1 10 9 6 13 0 13-6 13-9 8-10 0Z" fill="#4a2a26" /></g><g className="toc-gio"><path d="M-10-182C-15-160-17-142-13-124-6-116 0-122 6-117 14-112 20-120 27-116 20-128 18-142 14-160 13-172 12-180 10-184Z" fill="#4a2a26" /><path d="M4-186C12-172 10-146 27-116 20-128 18-142 14-160 13-172 12-182 4-186Z" fill="#7a4a3a" /></g>{!a && <g transform="translate(-1 -192) rotate(-7)"><Crown /></g>}</g>
      </g>
      <circle cx="5" cy="-93" r="5.500" fill={SKIN} /><circle cx="7" cy="-91" r="4.500" fill={SKIN2} opacity=".55" />
    </g>);
}
/** Vẽ sẵn cả hai trường hợp, thuộc tính data-nv trên trang quyết định hiện hình nào */
export const Party2 = () => <><g className="nv-a"><PartyCouple who="a" /></g><g className="nv-b"><PartyCouple who="b" /></g></>;
