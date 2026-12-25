/* Hai bạn chibi ngồi ghế bên hồ, quàng chung một chiếc khăn. Đáy giữa ở (0, 0), rộng khoảng 230, cao khoảng 190.
   Muốn đổi kiểu tóc, màu áo thì sửa LOOK. */
const LOOK = { him: { hair: "#2b2320", coat: "#2f4f86", trim: "#4a72b8", pants: "#39405a", shoe: "#f4f4f4" }, her: { hair: "#4a2c22", coat: "#f7e3cf", trim: "#e6bfa4", pants: "#7b4a5e", shoe: "#d6573f" }, skin: "#ffd9bd", scarf: "#e5402f" };
const Face = ({ look }: { look: number }) => <><g className="mat-chop"><ellipse cx={-10 + look} cy="4" rx="3.600" ry="4.800" fill="#2a1d18" /><ellipse cx={11 + look} cy="4" rx="3.600" ry="4.800" fill="#2a1d18" /><circle cx={-8.8 + look} cy="2" r="1.400" fill="#fff" /><circle cx={12.2 + look} cy="2" r="1.400" fill="#fff" /></g><ellipse cx={-17 + look} cy="12" rx="4.600" ry="2.800" fill="#ff8f86" opacity=".65" /><ellipse cx={18 + look} cy="12" rx="4.600" ry="2.800" fill="#ff8f86" opacity=".65" /><path d={`M${-4 + look} 12q4.500 5 9 0`} fill="none" stroke="#a4473c" strokeWidth="2.200" strokeLinecap="round" /></>;
const Leg = ({ x, c, shoe, late }: { x: number; c: string; shoe: string; late: number }) => <g transform={`translate(${x} -50)`}><g className="dung-dua" style={{ animationDelay: `${late}s` }}><path d="M0 0V28" stroke={c} strokeWidth="14" strokeLinecap="round" /><path d="M-8 28h15q5 0 5 7v3H-9Z" fill={shoe} /></g></g>;
export function Couple() {
  const { him, her, skin, scarf } = LOOK;
  return (
    <g data-cham="doi">
      <path d="M-104-94H104v9H-104ZM-104-76H104v9H-104Z" fill="#8a5a3a" /><path d="M-94-98v98M94-98v98" stroke="#4b3426" strokeWidth="7" strokeLinecap="round" />
      <g className="nhun">
        {/* tóc dài phía sau */}<g className="dau-nang"><path d="M8-136c-4 30-6 52-2 66 14 8 52 8 66-2 4-18 2-40-4-64Z" fill={her.hair} /></g>
        <path d="M-66-50c-2-28 0-52 26-54 26 2 28 26 27 54Z" fill={him.coat} /><path d="M-40-104v54" stroke={him.trim} strokeWidth="3" /><path d="M-52-66h10M-38-66h10" stroke={him.trim} strokeWidth="3" strokeLinecap="round" />
        <path d="M13-50c-1-28 2-52 27-54 27 2 28 28 28 54Z" fill={her.coat} /><path d="M40-104v54" stroke={her.trim} strokeWidth="2.500" /><circle cx="45" cy="-76" r="2.300" fill={her.trim} /><circle cx="45" cy="-64" r="2.300" fill={her.trim} />
        <path d="M-60-88Q-74-70-60-58" fill="none" stroke={him.coat} strokeWidth="13" strokeLinecap="round" /><circle cx="-57" cy="-56" r="6" fill={skin} /><path d="M61-88Q76-72 62-60" fill="none" stroke={her.coat} strokeWidth="13" strokeLinecap="round" /><circle cx="59" cy="-57" r="6" fill={skin} />
        {/* tay nắm tay */}<path d="M-20-84Q-10-72-4-66" fill="none" stroke={him.coat} strokeWidth="12" strokeLinecap="round" /><path d="M20-84Q12-72 6-66" fill="none" stroke={her.coat} strokeWidth="12" strokeLinecap="round" /><circle cx="-2" cy="-62" r="6.500" fill={skin} /><circle cx="5" cy="-61" r="6" fill={skin} stroke="#e9b594" strokeWidth="1" />
        <g className="dau-chang"><g transform="translate(-40 -136)">
          <circle r="34" fill={skin} /><circle cx="-33" cy="4" r="6" fill={skin} /><Face look={4} />
          <path d="M-35 2C-40-26-20-42 2-41 26-41 40-24 34 0 30-6 28-12 24-17 14-11 2-13-6-20-10-11-20-8-27-9-31-6-33-3-35 2Z" fill={him.hair} /><path d="M-4-40q2-10 12-11-3 6 1 11Z" fill={him.hair} />
        </g></g>
        <g className="dau-nang"><g transform="translate(38 -132) rotate(-9)">
          <circle r="33" fill={skin} /><Face look={-4} />
          <path d="M-34 6C-40-24-20-41 0-41 24-41 39-24 34 8 30 0 30-8 24-16 12-8-8-8-22-18-28-10-31-3-34 6Z" fill={her.hair} /><path d="M-33 0q-5 18 1 30 6-2 7-10-6-8-4-22ZM33 2q5 18-1 30-6-2-7-10 6-8 4-22Z" fill={her.hair} />
          <path d="M14-36c-10-12-20-6-14 2 4 5 10 4 14-2 0 8 6 12 11 8 7-7 0-14-11-8Z" fill={scarf} /><circle cx="14" cy="-35" r="3" fill="#ffd34e" />
        </g></g>
        {/* khăn chung */}<path d="M-62-102q22 13 44 1 18 10 38 1 22 11 42-2l2 11q-22 13-44 4-20 9-40 0-22 10-43-3Z" fill={scarf} /><path d="M-52-92-58-62h13l4-28Z" fill={scarf} /><path d="M-58-68h14M-57-74h14" stroke="#ffd34e" strokeWidth="2.200" /><path d="M-40-94q8 2 14-1M28-92q8 2 16-2M-6-93q6 2 12 0" stroke="#b52a1d" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M-68-56h56q2 12-6 12h-44q-8 0-6-12Z" fill={him.pants} /><path d="M12-56h58q2 12-6 12H18q-8 0-6-12Z" fill={her.pants} />
      </g>
      <path d="M-108-46H108v10H-108Z" fill="#9c6a45" /><Leg x={-54} c={him.pants} shoe={him.shoe} late={0} /><Leg x={-28} c={him.pants} shoe={him.shoe} late={-0.9} /><Leg x={28} c={her.pants} shoe={her.shoe} late={-0.4} /><Leg x={52} c={her.pants} shoe={her.shoe} late={-1.4} />
    </g>);
}
