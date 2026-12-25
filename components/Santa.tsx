import type { CSSProperties } from "react";

/* Ông già Noel và ba con tuần lộc bay ngang trời. Khung 430 x 150, bay sang phải. Chuyển động nằm trong globals.css, phần "Xe Noel". */
const late = (s: number) => ({ "--tre": `${s}s` }) as CSSProperties;
const Leg = ({ x, hind, far }: { x: number; hind?: boolean; far?: boolean }) => (
  <g transform={`translate(${x} 7)`}><g className={`tl-dui ${hind ? "sau" : "truoc"}${far ? " xa" : ""}`} stroke={far ? "#7a4c2b" : "#96603a"} strokeLinecap="round" fill="none">
    <path d={hind ? "M0 0Q-3 6 0 13" : "M0 0V13"} strokeWidth={hind ? 8.5 : 7} /><g className="tl-cang"><path d="M0 13V23" strokeWidth="5" /><path d="M0 24.500h2" stroke="#3d2a20" strokeWidth="5.500" /></g>
  </g></g>);
const Deer = ({ x, y, d, lead }: { x: number; y: number; d: number; lead?: boolean }) => (
  <g transform={`translate(${x} ${y})`} style={late(-d)}><g className="tl">
    <Leg x={-15} hind far /><Leg x={15} far />
    <path className="tl-duoi" d="M-25-5q-10-6-9 2 2 5 10 3Z" fill="#f3e4d3" />
    <path d="M-27 0C-28-12-14-14-2-12 8-11 14-16 19-24L33-18C32-8 30 6 20 11 8 15-10 13-18 12-25 11-27 6-27 0Z" fill="#a86c42" /><path d="M-18 11C-8 8 8 9 22 9 14 15-8 14-18 11Z" fill="#e9cfb2" /><path d="M31-14q-1 12-6 19-6-6-4-16Z" fill="#e9cfb2" />
    <Leg x={-17} hind /><Leg x={17} />
    <g className="tl-dau">
      <g fill="none" stroke="#6b4a33" strokeWidth="2.800" strokeLinecap="round" strokeLinejoin="round"><path d="M27-41q-2-9-9-13M24-48q-6 1-9-2M31-41q2-9-2-16M31-49q5-2 6-7" /></g>
      <path d="M21-36q-10-5-11 1 3 6 12 3Z" fill="#96603a" /><path d="M20-35c1-9 14-11 19-4 3 4 9 5 11 9 1 6-6 8-12 7-9 1-19-1-18-12Z" fill="#a86c42" /><path d="M41-34c5 0 9 2 9 5 0 5-6 6-11 5-3-3-2-9 2-10Z" fill="#e9cfb2" />
      <circle cx="35" cy="-34" r="2.300" fill="#2a1d18" /><circle cx="35.800" cy="-34.800" r=".8" fill="#fff" />{lead && <circle cx="50" cy="-31" r="9" fill="#ff5a48" opacity=".3" className="d-blink" />}<circle cx="50" cy="-31" r={lead ? 4.2 : 3} fill={lead ? "#ff4636" : "#3d2a20"} /><ellipse cx="30" cy="-28" rx="3" ry="2" fill="#ff9d86" opacity=".6" />
    </g>
    <path d="M18-20q7 7 15 5" fill="none" stroke="#d63a30" strokeWidth="5" strokeLinecap="round" /><circle cx="27" cy="-12" r="3.400" fill="#ffcf4a" />
  </g></g>);

export const Santa = () => (
  <svg className="santa" viewBox="0 0 430 150" data-cham="noel">
    {[[4, 106, 5], [-16, 86, 3.6], [-32, 114, 4.6], [-54, 96, 3.4], [-74, 112, 4.2], [-96, 98, 3]].map(([x, y, r], i) => <path key={i} className="bui-sao" style={late(-i * 0.35)} d={`M${x} ${y - r * 2.4}l${r * 0.7} ${r * 1.7} ${r * 1.7} ${r * 0.7}-${r * 1.7} ${r * 0.7}-${r * 0.7} ${r * 1.7}-${r * 0.7}-${r * 1.7}-${r * 1.7}-${r * 0.7} ${r * 1.7}-${r * 0.7}Z`} fill="#ffe08a" />)}
    <path className="day-cuong" d="M112 74Q160 92 206 76T292 70 374 62" fill="none" stroke="#8a5a34" strokeWidth="2" />
    <Deer x={186} y={90} d={0} /><Deer x={272} y={84} d={0.2} /><Deer x={356} y={78} d={0.42} lead />
    <g className="xe-noel">
      <path d="M14 126h92q16-1 15-16M32 108v17M92 108v17" fill="none" stroke="#e9b949" strokeWidth="5" strokeLinecap="round" />
      <path d="M22 78C6 62 14 38 34 38c18 0 24 22 14 42Z" fill="#8a5a34" /><path d="M28 40q6-8 13 0" fill="none" stroke="#5f3c22" strokeWidth="4" strokeLinecap="round" /><path d="M44 54h16v24H44Z" fill="#3aa17e" /><path d="M50 54h4v24h-4Z" fill="#ffe08a" /><path d="M52 54q-9-9-9-2t9 2q9-9 9-2t-9 2Z" fill="#ffe08a" />
      <g className="ong-gia">
        <path d="M58 88c-2-22 8-32 20-32s20 12 18 32Z" fill="#d63a30" /><path d="M58 80h39v6H58Z" fill="#2d2320" /><path d="M73 78h9v10h-9Z" fill="#ffcf4a" />
        <path className="tay-cuong" d="M90 68q9 9 20 6" fill="none" stroke="#c02f27" strokeWidth="9" strokeLinecap="round" /><circle cx="112" cy="74" r="5" fill="#fff" />
        <g className="dau-ong">
          <circle cx="78" cy="42" r="17" fill="#f9cfae" /><path d="M61 42c-3 18 6 27 18 27 13 0 21-10 17-27-3 7-9 8-15 7-7 2-16 1-20-7Z" fill="#fff" /><path d="M76 49q6-5 12 0-3 5-6 1-3 4-6-1Z" fill="#fff" stroke="#e3e9ef" strokeWidth="1" /><circle cx="82" cy="45" r="3.200" fill="#f2a184" /><circle cx="77" cy="39" r="2" fill="#2a1d18" /><circle cx="88" cy="39" r="2" fill="#2a1d18" /><circle cx="71" cy="45" r="3" fill="#ff9d86" opacity=".6" /><path d="M79 54q4 4 8 0" fill="none" stroke="#b4473c" strokeWidth="1.800" strokeLinecap="round" />
          <path d="M60 33c1-17 12-22 20-22 9 0 15 9 16 21Z" fill="#d63a30" /><g className="chop-mu"><path d="M80 11C66 5 52 9 47 21l8 5c5-6 14-9 27-2Z" fill="#d63a30" /><circle cx="48" cy="25" r="6" fill="#fff" /></g><path d="M61 32q17-8 35 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round" />
        </g>
        <g className="tay-vay"><path d="M66 68Q52 62 50 46" fill="none" stroke="#d63a30" strokeWidth="9.500" strokeLinecap="round" /><path d="M46 45h9" stroke="#fff" strokeWidth="5.500" strokeLinecap="round" /><circle cx="49" cy="37" r="5.800" fill="#2f7d5d" /></g>
      </g>
      <path d="M6 66C2 92 16 112 36 112h58c18 0 27-12 26-34 0-8 10-9 9-2 6-14-14-20-18-6-3 10-9 14-20 14H46C32 84 26 60 12 58 6 57 3 60 6 66Z" fill="#c4332a" /><path d="M10 68c0 22 12 36 28 37h54c13 0 20-8 22-20" fill="none" stroke="#ffcf4a" strokeWidth="2.500" strokeLinecap="round" /><path d="m66 90 2.500 5 5.500.8-4 3.900 1 5.500-5-2.600-5 2.600 1-5.500-4-3.900 5.500-.8Z" fill="#ffcf4a" />
    </g>
  </svg>);
