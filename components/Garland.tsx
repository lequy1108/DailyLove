import type { Theme } from "@/lib/dates";

const HEART = "M0 6C-9-3-7-10-3-10-1-10 0-8 0-7 0-8 1-10 3-10 7-10 9-3 0 6Z";
function Ornament({ t, i }: { t: Theme; i: number }) {
  const c = `var(--o${(i % 3) + 1})`;
  switch (t) {
    case "noel": return <><rect x="-3" y="-1" width="6" height="6" fill="var(--line)" /><path className="bulb" style={{ animationDelay: `${(i % 4) * 0.5}s` }} d="M-5 5h10c2 8-2 15-5 18-3-3-7-10-5-18Z" fill={c} /></>;
    case "nammoi": return <path d="M0 0 3 10 13 13 3 16 0 27-3 16-13 13-3 10Z" fill={c} />;
    case "tet": return i % 2
      ? <g transform="translate(0 12)">{[0, 72, 144, 216, 288].map((r) => <ellipse key={r} cx="0" cy="-7" rx="5" ry="7" fill="var(--o1)" transform={`rotate(${r})`} />)}<circle r="3.5" fill="var(--o3)" /></g>
      : <g><path d="M0 0v5" stroke="var(--line)" /><ellipse cy="17" rx="14" ry="12" fill="var(--o2)" /><path d="M-6 6q-5 11 0 22M6 6q5 11 0 22M-7 5h14M-7 29h14M0 29v13" stroke="var(--o1)" strokeWidth="2" fill="none" /></g>;
    case "valentine": case "kyniem": return <path d={HEART} transform="translate(0 16) scale(1.5)" fill={c} />;
    case "hoa": return <g transform="translate(0 13)">{[0, 60, 120, 180, 240, 300].map((r) => <circle key={r} cy="-7" r="5" fill={c} transform={`rotate(${r})`} />)}<circle r="4.5" fill="var(--surface)" /></g>;
    case "sinhnhat": return <path d="M-15-2H15L0 27Z" fill={c} />;
    default: return <g><rect x="-3" y="-6" width="6" height="18" rx="1.5" fill="var(--o2)" /><path d="M-3 0h6" stroke="var(--line)" /></g>;
  }
}
/** Dây treo ở đầu trang: đồ trang trí thay theo ngày lễ. */
export function Garland({ theme }: { theme: Theme }) {
  const spans = Array.from({ length: 12 }, (_, i) => i * 300), ts = [0.1, 0.26, 0.42, 0.58, 0.74, 0.9];
  return (
    <svg className="garland" viewBox="0 0 3600 96" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
      <path d={"M0 6" + spans.map((x) => `Q${x + 150} 78 ${x + 300} 6`).join("")} fill="none" stroke="var(--line)" strokeWidth="2" />
      {spans.flatMap((x, a) => ts.map((t, b) => (
        <g key={`${a}-${b}`} transform={`translate(${x + 300 * t} ${6 + 144 * t * (1 - t)})`}>
          <g className="sway" style={{ animationDelay: `${-((a * 6 + b) % 5)}s` }}><Ornament t={theme} i={a * 6 + b} /></g>
        </g>)))}
    </svg>
  );
}

const SHAPE: Partial<Record<Theme, string>> = {
  noel: "M0-5A5 5 0 1 1 0 5 5 5 0 1 1 0-5Z", nammoi: "M-3-6H3V6H-3Z", tet: "M0-8C7-4 6 5 0 8-6 5-7-4 0-8Z",
  valentine: HEART, kyniem: HEART, hoa: "M0-8C7-4 6 5 0 8-6 5-7-4 0-8Z", sinhnhat: "M-3-6H3V6H-3Z",
};
export function Falling({ theme }: { theme: Theme }) {
  const d = SHAPE[theme];
  if (!d) return null;
  return (
    <div className="falling" aria-hidden="true">
      {Array.from({ length: 18 }, (_, i) => (
        <svg key={i} viewBox="-10 -12 20 24" style={{ left: `${(i * 37 + 5) % 100}%`, width: 8 + ((i * 7) % 9), animationDuration: `${11 + ((i * 5) % 9)}s`, animationDelay: `${-((i * 13) % 20)}s` }}>
          <path d={d} fill={theme === "noel" ? "#fff" : `var(--o${(i % 3) + 1})`} />
        </svg>))}
    </div>
  );
}
