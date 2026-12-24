const PIN: Record<string, [number, number]> = { "quan-tro": [118, 150], xuong: [238, 238], "nha-nguyen": [112, 338], ho: [430, 214], "nha-thuyen": [706, 372] };
const pine = (x: number, y: number, s: number) => `M${x} ${y - 30 * s}l${9 * s} ${14 * s}h${-4 * s}l${8 * s} ${16 * s}h${-26 * s}l${8 * s} ${-16 * s}h${-4 * s}Z`;
const WOODS = [[40, 70, 1], [72, 52, 1.2], [180, 60, 1], [30, 250, 1], [52, 430, 1.3], [205, 420, 1.1], [240, 440, 1.3], [500, 60, 1.2], [560, 88, 1], [610, 60, 1.4], [672, 110, 1.1], [730, 80, 1.3], [770, 180, 1.2], [742, 260, 1], [778, 330, 1.2], [650, 440, 1.2], [590, 450, 1], [770, 445, 1.3]].map(([x, y, s]) => pine(x, y, s)).join("");
/** Bản đồ làng Bạch Tùng. Chỉ là hình, nút chọn nơi có bản chữ ở bên dưới. */
export function CaseMap({ at, open, go }: { at: string; open(id: string): boolean; go(id: string): void }) {
  const far = open("nha-thuyen");
  return (
    <svg className="case-map" viewBox="0 0 800 470" aria-hidden="true">
      <defs><radialGradient id="ho-sang"><stop offset="0" stopColor="#3f5f7c" /><stop offset="1" stopColor="#22384f" /></radialGradient><radialGradient id="nen-sang"><stop offset="0" stopColor="#ffc56b" stopOpacity=".5" /><stop offset="1" stopColor="#ffc56b" stopOpacity="0" /></radialGradient></defs>
      <rect width="800" height="470" fill="#18222f" />
      <path d={WOODS} fill="#0f1822" />
      <path d="M296 62c60-34 130-8 168 52 42 66 116 104 182 160 60 50 84 110 32 134-66 30-150-4-226-32-86-32-162-72-186-150-18-60-16-138 30-164Z" fill="url(#ho-sang)" stroke="#5d7f9d" strokeWidth="2" />
      <path d="M318 84c40 60 74 100 124 150s110 88 172 124" fill="none" stroke="#a9c4d8" strokeWidth="7" strokeLinecap="round" opacity=".5" /><rect x="600" y="336" width="44" height="28" rx="4" fill="#0d151e" stroke="#5d7f9d" transform="rotate(28 622 350)" />
      <path d="M276 250 392 214" stroke="#eef6fb" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 9" />
      <path d="M166 40c-8 60 26 90 20 150s-34 120-8 230" fill="none" stroke="#2c3a4b" strokeWidth="12" strokeLinecap="round" />
      {/* bến và hầm băng */}<path d="M276 74h34v14h-34Z" fill="#6b5138" /><path d="M236 84V62l18-13 18 13v22Z" fill="#33465a" />
      {/* quán trọ */}<path d="M84 160v-28l34-22 34 22v28Z" fill="#4b3a33" /><path d="M78 134 118 106l40 28" fill="none" stroke="#dfeaf2" strokeWidth="7" strokeLinecap="round" />
      {/* xưởng */}<path d="M212 254v-26l26-18 26 18v26Z" fill="#4b3a33" /><path d="M206 230l32-22 32 22" fill="none" stroke="#dfeaf2" strokeWidth="7" strokeLinecap="round" />
      {/* nhà nguyện */}<path d="M84 356v-32h40v32Z" fill="#46505d" /><path d="M124 356v-54l12-26 12 26v54Z" fill="#535f6e" /><path d="M80 326l24-18 22 16" fill="none" stroke="#dfeaf2" strokeWidth="6" strokeLinecap="round" /><circle cx="136" cy="312" r="6" fill="#ffe2a6" />
      {[[108, 146], [126, 146], [232, 240]].map(([x, y]) => <g key={x}><circle cx={x} cy={y} r="24" fill="url(#nen-sang)" className="candle" /><rect x={x - 5} y={y - 6} width="10" height="11" rx="1" fill="#ffc56b" /></g>)}
      {/* Nhà Thuyền */}<g opacity={far ? 1 : 0.35}><path d="M680 392v-26l26-20 26 20v26Z" fill="#2b2f38" /><path d="M674 368l32-24 32 24" fill="none" stroke={far ? "#dfeaf2" : "#5d6f80"} strokeWidth="6" strokeLinecap="round" /></g>
      {Object.entries(PIN).map(([id, [x, y]]) => (open(id) ? <g key={id} className={id === at ? "pin on" : "pin"} onClick={() => go(id)}><circle cx={x} cy={y} r="46" fill="transparent" /><circle className="halo" cx={x} cy={y + (id === "ho" ? 0 : 2)} r="38" /></g> : null))}
    </svg>);
}
