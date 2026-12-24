import type { ReactNode } from "react";

/* Nhân vật nửa người, khung 300 x 400, đầu ở (150, 150). talk: miệng cử động, wow: giật mình. */
export type Who = "D" | "L" | "W" | "M" | "B" | "E" | "V" | "A";
type Look = { skin: string; brow: string; back?: ReactNode; body: ReactNode; front?: ReactNode; eye?: string; browD?: [string, string]; mouth?: string; lid?: number; cheek?: string; under?: ReactNode };
const INK = "#1b2230";

const LOOK: Record<Who, Look> = {
  // Bột: mũ lưỡi trai nâu, áo măng tô xanh đêm, khăn vàng, kính lúp
  D: { skin: "#f3c8a2", brow: "#2a1d18", cheek: "#ee9f7f",
    back: <path d="M94 138q-4 44 10 58h92q14-14 10-58Z" fill="#2a1d18" />,
    body: <><path d="M20 400q0-118 78-140h104q78 22 78 140Z" fill="#26436b" /><path d="M98 262 70 300l40 40 34-60ZM202 262l28 38-40 40-34-60Z" fill="#1c3354" /><path d="M104 250q46 30 92 0l8 26q-54 32-108 0Z" fill="#f0b43c" /><path d="M158 282l30-4 8 62-28 6Z" fill="#dc9a24" /><circle cx="118" cy="372" r="6" fill="#f0b43c" /></>,
    front: <><path d="M90 128q-2-22 10-34h100q12 12 10 34-20-14-60-14t-60 14Z" fill="#2a1d18" /><path d="M82 106q4-58 68-58t68 58q-30 14-68 14t-68-14Z" fill="#8a5a34" /><path d="M150 48q-34 2-46 62M150 48q34 2 46 62" fill="none" stroke="#6d4526" strokeWidth="4" /><path d="M78 108q72 30 144 0 6 16-10 22-62 20-124 0-16-6-10-22Z" fill="#6d4526" /><circle cx="150" cy="48" r="7" fill="#6d4526" /><g className="lup"><path d="m236 352 22 48" stroke="#5a3a22" strokeWidth="13" strokeLinecap="round" /><circle cx="226" cy="328" r="28" fill="#bfe3f355" stroke="#e8c15a" strokeWidth="8" /><path d="M210 320q6-12 18-12" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></g></> },
  // Bún: mũ nồi đỏ rượu, tóc dài, áo dạ kem, khăn xanh, sổ tay
  L: { skin: "#f9d5b8", brow: "#3a241c", cheek: "#f59a9a", mouth: "#c8434f",
    back: <path d="M150 66c-58 0-70 50-68 96 2 50-8 86-22 112 30 16 60 6 74-6h32c14 12 44 22 74 6-14-26-24-62-22-112 2-46-10-96-68-96Z" fill="#3a241c" />,
    body: <><path d="M30 400q0-112 72-134h96q72 22 72 134Z" fill="#efe3cc" /><path d="M150 300v100" stroke="#cdbb98" strokeWidth="4" /><circle cx="136" cy="336" r="6" fill="#a4814c" /><circle cx="136" cy="372" r="6" fill="#a4814c" /><path d="M100 252q50 34 100 0 12 14 6 30-56 32-112 0-6-16 6-30Z" fill="#2f9a92" /><path d="M106 286l30 8-10 60-30-8Z" fill="#25827b" /><path d="M96 270q54 30 108 0" fill="none" stroke="#fff6" strokeWidth="5" /></>,
    front: <><path d="M92 150q-4-54 58-58 62 4 58 58-10-26-34-36-40 26-82 36Z" fill="#3a241c" /><path d="M84 104q-14-50 62-58 84-4 74 48-2 12-14 14-56-16-122-4Z" fill="#a62f42" /><path d="M88 104q58-18 126 2" fill="none" stroke="#7d2030" strokeWidth="8" strokeLinecap="round" /><path d="M150 46q2-10 9-12" stroke="#7d2030" strokeWidth="6" strokeLinecap="round" fill="none" /><g className="lup"><path d="M196 330l54-10 12 66-54 10Z" fill="#7a3b2e" /><path d="M202 334l44-8 10 54-44 8Z" fill="#fdf6e4" /><path d="M210 344l30-5M212 355l30-5M214 366l20-4" stroke="#a99a7c" strokeWidth="3" /><path d="m262 306-26 46" stroke="#f0b43c" strokeWidth="6" strokeLinecap="round" /></g></> },
  // Bác sĩ Weiss: tóc rẽ ngôi, kính tròn, áo cài kín cổ
  W: { skin: "#f2d9c8", brow: "#8a7a63", mouth: "#a8625c", browD: ["M112 128q14-5 26 0", "M162 128q12-5 26 0"],
    body: <><path d="M24 400q0-122 80-142h92q80 20 80 142Z" fill="#20262f" /><path d="M116 236h68v32q-34 16-68 0Z" fill="#2d3541" /><path d="M150 268v132" stroke="#0f1319" strokeWidth="4" />{[292, 324, 356, 388].map((y) => <circle key={y} cx="162" cy={y} r="5" fill="#c9cfd6" />)}<path d="M40 400q8-60 34-88M260 400q-8-60-34-88" fill="none" stroke="#0f1319" strokeWidth="4" /></>,
    front: <><path d="M96 142q-8-66 48-72 66-6 62 72-6-24-14-34-34 2-66-18-20 18-30 52Z" fill="#c8b48a" /><path d="M126 90q6 16 66 18" fill="none" stroke="#a8946b" strokeWidth="3" /><g fill="#ffffff22" stroke="#d9c07a" strokeWidth="4"><circle cx="126" cy="150" r="19" /><circle cx="174" cy="150" r="19" /></g><path d="M145 148q5-4 10 0" fill="none" stroke="#d9c07a" strokeWidth="4" /><path className="loe" d="m114 142 10-7M162 142l10-7" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="M134 184q16-8 32 0-16 4-32 0Z" fill="#b7a27a" /></> },
  // Bà Marta: khăn trùm đỏ, tạp dề
  M: { skin: "#f4c3a0", brow: "#7a4a34", cheek: "#ea8264", browD: ["M108 126q14-12 28-3", "M164 123q14-9 28 3"],
    body: <><path d="M8 400q0-124 92-144h100q92 20 92 144Z" fill="#7a4632" /><path d="M96 262q54 34 108 0l14 138H82Z" fill="#f3ead8" /><path d="M96 262 82 400M204 262l14 138" stroke="#d8c9ac" strokeWidth="4" /><path d="M100 250q50 32 100 0l4 16q-54 34-108 0Z" fill="#e6d9bd" /></>,
    front: <><path d="M150 66c-54 0-72 40-66 92 4 34 14 56 26 70-20-36-16-74-6-100 30-4 62-4 92 0 10 26 14 64-6 100 12-14 22-36 26-70 6-52-12-92-66-92Z" fill="#c0392f" /><path d="M102 128q48-14 96 0-8-26-48-26t-48 26Z" fill="#a9764e" /><path d="M118 238q32 20 64 0l20 30-30-4-22-12-22 12-30 4Z" fill="#a12d25" />{[[106, 104], [150, 82], [194, 104], [92, 150], [208, 150]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="5" fill="#f6d9a0" />)}</> },
  // Mục sư Brandt: tóc bạc, áo đen cổ trắng
  B: { skin: "#ecc7a6", brow: "#d9d9d6", browD: ["M110 130q12-2 26-10", "M190 130q-12-2-26-10"], lid: 0.8,
    body: <><path d="M22 400q0-120 82-142h92q82 22 82 142Z" fill="#17191f" /><path d="M112 240h76v24q-38 18-76 0Z" fill="#fbfaf5" /><path d="M150 262v138" stroke="#2b2f38" strokeWidth="3" /><path d="M150 312v50M134 328h32" stroke="#c9a24e" strokeWidth="6" strokeLinecap="round" /></>,
    front: <><path d="M94 160q-14-40 4-62 4 20 2 42ZM206 160q14-40-4-62-4 20-2 42Z" fill="#eceae4" /><path d="M100 104q12-34 50-34t50 34q-22-20-50-20t-50 20Z" fill="#eceae4" /><path d="M116 172q8 5 18 2M184 172q-8 5-18 2M122 112q28-7 56 0" fill="none" stroke="#c79a78" strokeWidth="3" strokeLinecap="round" /></> },
  // Eisner: mũ lông, râu hung đóng sương
  E: { skin: "#dfa27c", brow: "#6d3418", cheek: "#cf6f4c", browD: ["M106 134q14-8 32 2", "M194 134q-14-8-32 2"],
    body: <><path d="M-6 400q0-130 104-150h104q104 20 104 150Z" fill="#4c5a3a" /><path d="M72 260q78 46 156 0 26 20 20 52-98 48-196 0-6-32 20-52Z" fill="#8a6a48" /><path d="M60 290q90 50 180 0M56 312q94 46 188 0" fill="none" stroke="#6f5236" strokeWidth="6" strokeDasharray="10 8" /></>,
    front: <><path d="M94 156c-6 60 14 106 56 106s62-46 56-106c-8 18-16 24-26 24q-30-14-60 0c-10 0-18-6-26-24Z" fill="#a8542a" /><path d="M104 206q8 48 46 54 38-6 46-54-10 30-24 38l-8-12-14 16-14-16-8 12q-14-8-24-38Z" fill="#e8eef2" opacity=".75" /><path d="M118 184q32-16 64 0-10 12-32 6-22 6-32-6Z" fill="#8d4320" /><path d="M78 118q-8-66 72-66t72 66q-72-22-144 0Z" fill="#6b4a30" /><path d="M72 122q78-34 156 0 8-22-6-34-72-26-144 0-14 12-6 34Z" fill="#8f6a49" /><path d="M84 112q66-24 132 0" fill="none" stroke="#f1f5f8" strokeWidth="5" strokeDasharray="3 11" strokeLinecap="round" /></> },
  // Ông Veltz: gầy, tóc rối, áo gi lê, nhợt vì lạnh
  V: { skin: "#d9d6da", brow: "#8f8f96", lid: 0.35, mouth: "#7f7a96", browD: ["M112 134q12 2 26-4", "M188 134q-12 2-26-4"],
    body: <><path d="M34 400q2-112 74-134h84q72 22 74 134Z" fill="#dfe3e8" /><path d="M96 270 82 400h136l-14-130-54 66Z" fill="#5a4a5c" /><path d="M150 336v64" stroke="#3f3342" strokeWidth="4" /><path d="M156 372q24 16 44-4" fill="none" stroke="#e8c15a" strokeWidth="4" /><path d="M120 254 150 290l30-36" fill="none" stroke="#c4cad2" strokeWidth="6" /></>,
    front: <><path d="M94 150q-18-50 12-72 6 8 14 2 10-16 32-10 10-10 24 2 14 0 16 12 24 14 14 66-6-24-18-36-34 4-52-2-20 12-28 38Z" fill="#b9bcc6" /><path d="M118 176q8 4 16 1M182 176q-8 4-16 1" stroke="#a9a3b4" strokeWidth="3" fill="none" /></> },
  // Bà cụ Agna: tóc búi trắng, khăn choàng tím
  A: { skin: "#f0c4a2", brow: "#e4e2dd", cheek: "#ec8f74", browD: ["M108 126q14-12 28-4", "M164 122q14-8 28 4"],
    back: <circle cx="150" cy="70" r="30" fill="#f2f0ea" />,
    body: <><path d="M20 400q0-118 82-138h96q82 20 82 138Z" fill="#6a5a96" /><path d="M102 256q48 40 96 0l54 62-102 82L48 318Z" fill="#8573b8" /><path d="M56 322l94 72 94-72" fill="none" stroke="#cbbdf0" strokeWidth="5" strokeDasharray="4 9" strokeLinecap="round" /></>,
    front: <><path d="M94 146q-6-66 56-66t56 66q-10-34-56-38-46 4-56 38Z" fill="#f2f0ea" /><path d="M114 172q8 5 18 1M186 172q-8 5-18 1M118 116q32-6 64 0" fill="none" stroke="#cf9a78" strokeWidth="3" strokeLinecap="round" /><path d="m250 330 34-46-8 60Z" fill="#dfe6ea" /><path d="m242 352 12-18 14 10-12 18Z" fill="#6b4a30" /></> },
};

export function Actor({ who, talk, wow }: { who: Who; talk?: boolean; wow?: boolean }) {
  const p = LOOK[who], lid = wow ? 1.25 : p.lid ?? 1, [b1, b2] = p.browD ?? ["M110 128q14-8 28-1", "M162 127q14-7 28 1"];
  return (
    <svg className={`actor-art${talk ? " talk" : ""}`} viewBox="0 0 300 400" aria-hidden="true">
      {p.back}<path d="M128 200h44v54q-22 20-44 0Z" fill={p.skin} /><path d="M128 218q22 18 44 0v10q-22 18-44 0Z" fill="#0002" />{p.body}
      <circle cx="96" cy="156" r="11" fill={p.skin} /><circle cx="204" cy="156" r="11" fill={p.skin} />
      <path d="M96 138c0-40 22-58 54-58s54 18 54 58c0 46-22 82-54 82s-54-36-54-82Z" fill={p.skin} />
      {p.cheek && <g fill={p.cheek} opacity=".4"><circle cx="112" cy="176" r="11" /><circle cx="188" cy="176" r="11" /></g>}
      <g className="eyes" fill={INK}><ellipse cx="126" cy="151" rx="6" ry={7.5 * lid} /><ellipse cx="174" cy="151" rx="6" ry={7.5 * lid} /></g>{lid > 0.5 && <g fill="#fff"><circle cx="128" cy="148" r="2" /><circle cx="176" cy="148" r="2" /></g>}
      <g fill="none" stroke={p.brow} strokeWidth="6" strokeLinecap="round" style={{ transform: wow ? "translateY(-9px)" : undefined }}><path d={b1} /><path d={b2} /></g>
      <path d="M150 156q7 14-2 18" fill="none" stroke="#0003" strokeWidth="4" strokeLinecap="round" />
      {p.front}
      <g className="lips"><path className="shut" d="M138 195q12 7 24 0" fill="none" stroke={p.mouth ?? "#9a4a3c"} strokeWidth="5" strokeLinecap="round" /><ellipse className="open" cx="150" cy="197" rx="10" ry="8" fill="#5a1f22" /></g>
    </svg>);
}
