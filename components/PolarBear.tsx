/* Gấu Bắc Cực nhìn nghiêng, quay mặt sang trái, vẽ theo khớp xương. Khung 420 x 300, mặt đất ở y = 285, khớp hông (300, 150).
   Dáng đi, đứng dậy, rung dây nằm trong globals.css, phần "gấu Bắc Cực". */
const Claws = ({ x }: { x: number }) => <path d={`M${x} 279l-3 6M${x + 9} 281l-2 6M${x + 18} 282l-1 5`} stroke="#4a4648" strokeWidth="2.600" strokeLinecap="round" />;
const Fore = ({ far }: { far?: boolean }) => (
  <g className={far ? "g-fore far" : "g-fore"} fill={far ? "#ddd5cf" : "#f6f1ec"}>
    <path d="M110 128c10-18 48-18 56 12 3 30-6 52-12 74h-33c-9-24-19-56-11-86Z" />{!far && <path d="M160 128c10 22 4 46-6 70" fill="none" stroke="#d3c9c2" strokeWidth="3" strokeLinecap="round" />}
    <g className="g-wrist"><path d="M120 198h36c2 28-3 46-5 62 0 16-9 25-30 25-19 0-29-3-28-11 2-8 18-9 22-20 4-18 5-36 5-56Z" /><Claws x={98} /></g>
  </g>);
const Hind = ({ far }: { far?: boolean }) => (
  <g className={far ? "g-hind far" : "g-hind"} fill={far ? "#ddd5cf" : "#f6f1ec"}>
    <path d="M258 132c6-30 74-34 92 8 8 32-6 60-26 78h-38c-18-20-34-52-28-86Z" />{!far && <path d="M266 118c-14 22-6 58 18 86" fill="none" stroke="#d3c9c2" strokeWidth="3" strokeLinecap="round" />}
    <g className="g-knee"><path d="M284 200h42c5 28 0 46-2 62-1 16-11 23-32 23-19 0-31-3-30-11 2-8 18-9 22-20 3-18 2-34 0-54Z" /><Claws x={267} /></g>
  </g>);

export const PolarBear = () => (
  <svg viewBox="0 0 420 300" aria-hidden="true">
    <Hind far />
    <g className="g-body">
      <Fore far />
      <path d="M356 160c4-50-30-84-84-88-40-3-76 11-112 7-26-3-46 6-58 20-12 18-8 56 8 82 20 26 62 27 100 24 46-2 86 9 114 0 20-7 30-22 32-45Z" fill="#f6f1ec" />
      <path d="M112 184c22 24 62 22 98 20 46-2 86 9 114 0 14-5 23-13 28-25-30 14-72 6-112 6-50 2-96 14-128-1Z" fill="#ddd5cf" /><path d="M356 132q14 4 10 18-8 4-14-4Z" fill="#ebe3dd" />
      <g className="g-head">
        <path d="M152 84c-26-18-52-26-78-27-16 0-28 12-38 27-9 6-21 9-23 18-1 10 8 16 21 16 14 1 26 5 38 12 16 12 34 26 54 34 22-10 40-52 26-80Z" fill="#f6f1ec" />
        <path d="M34 118c14 1 26 5 38 12 16 12 34 26 54 34 8-4 15-11 20-20-28 4-50-10-68-22-14-8-30-10-44-4Z" fill="#ddd5cf" />
        <circle cx="84" cy="59" r="11" fill="#f6f1ec" /><circle cx="83" cy="60" r="6" fill="#cfc4bd" />
        <path d="M34 86c-8 5-19 9-21 17 6 4 20 3 27-3Z" fill="#e6ddd6" /><path d="M10 100c-1-6 5-9 11-8 3 5 0 11-5 12-4 0-6-2-6-4Z" fill="#23252d" /><path d="M20 111q14 3 26-4" fill="none" stroke="#5a5256" strokeWidth="2.400" strokeLinecap="round" />
        <circle className="g-eye" cx="50" cy="83" r="3.600" fill="#23252d" /><path d="M44 76q6-4 12-1" fill="none" stroke="#cfc4bd" strokeWidth="2.600" strokeLinecap="round" />
        <path className="g-cap" d="M46 74c-2-16 16-26 30-20 10-10 34-4 40 8 16 0 28 12 24 22-14 4-22-4-34 0-12-8-22 0-32-6-10 4-22 6-28-4Z" fill="#fff" stroke="#cfe0ea" strokeWidth="2" />
      </g>
      <Fore />
    </g>
    <Hind />
  </svg>);
