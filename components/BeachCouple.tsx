/* Hai bạn chibi của map Valentine: đứng chân trần trên cát, nắm tay nhau. Đáy giữa ở (0, 0), rộng khoảng 236, cao khoảng 200.
   Bạn nam mặc quần bơi, dựng ván lướt sóng; bạn nữ mặc đồ bơi hai mảnh, giơ tay vẫy. Muốn đổi màu thì sửa C. */
const C = { skin: "#fbc7a2", shade: "#df9f78", him: "#2b2320", her: "#4a2c22", trunk: "#2f7fb8", wave: "#ffffff", suit: "#f0466f", dot: "#fff1f4", board: "#ffcf5a", stripe: "#ef5b6e" };
const Smile = ({ look }: { look: number }) => <><g className="mat-chop"><ellipse cx={-10 + look} cy="3" rx="3.600" ry="4.800" fill="#2a1d18" /><ellipse cx={11 + look} cy="3" rx="3.600" ry="4.800" fill="#2a1d18" /><circle cx={-8.8 + look} cy="1" r="1.400" fill="#fff" /><circle cx={12.2 + look} cy="1" r="1.400" fill="#fff" /></g><ellipse cx={-18 + look} cy="11" rx="4.800" ry="3" fill="#ff8f86" opacity=".7" /><ellipse cx={19 + look} cy="11" rx="4.800" ry="3" fill="#ff8f86" opacity=".7" /><path d={`M${-6 + look} 10q6.500 2 13 0-1 9-6.500 9t-6.500-9Z`} fill="#a4333c" /><path d={`M${-3 + look} 16.500q3.500-2.500 7 0-1.500 2.500-3.500 2.500t-3.500-2.500Z`} fill="#ff8f95" /></>;
const Hibiscus = ({ k = 1 }: { k?: number }) => <g transform={`scale(${k})`}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cy="-7.500" rx="5.500" ry="7" fill="#ffb03a" transform={`rotate(${a})`} />)}<circle r="3.600" fill="#e8336d" /><path d="M0 0 7-9" stroke="#fff3c4" strokeWidth="2" strokeLinecap="round" /></g>;

export function BeachCouple() {
  return (
    <g data-cham="doi">
      <ellipse cx="0" cy="1" rx="106" ry="7" fill="#0000001c" />
      {/* ván lướt sóng cắm trên cát */}
      <g transform="translate(-97 2) rotate(-5)"><path d="M0 0C-21-34-24-132 0-190 24-132 21-34 0 0Z" fill={C.board} /><path d="M-18-112Q0-122 18-112L18-94Q0-104-18-94ZM-18-84Q0-94 18-84V-76Q0-86-18-76Z" fill={C.stripe} /><path d="M0-184V-6" stroke="#fff9" strokeWidth="2.500" /></g>
      <g className="nhun">
        {/* tóc dài phía sau */}<g className="dau-nang"><path d="M13-136c-6 28-9 46-5 58 9 7 20 4 22-6h33c3 10 13 13 21 6 4-14 2-34-5-58Z" fill={C.her} /></g>
        {/* bạn nam */}
        <path d="M-68-92Q-86-84-90-70" fill="none" stroke={C.skin} strokeWidth="12" strokeLinecap="round" />
        <path d="M-57-34V-7M-34-34V-7" stroke={C.skin} strokeWidth="14" strokeLinecap="round" /><path d="M-66-5q0-7 9-7t8 7q0 5-8 5t-9-5ZM-42-5q0-7 8-7t9 7q0 5-9 5t-8-5Z" fill={C.skin} />
        <path d="M-68-50C-72-78-70-104-45-104S-20-78-23-50Z" fill={C.skin} /><path d="M-54-80q4 3 8 0M-44-80q4 3 8 0" fill="none" stroke={C.shade} strokeWidth="1.800" strokeLinecap="round" /><path d="M-45.500-63v3" stroke={C.shade} strokeWidth="2.200" strokeLinecap="round" />
        <path d="M-69-57H-22L-20-27H-42L-45.500-38-49-27H-71Z" fill={C.trunk} /><path d="M-70-41q6-6 12 0t12 0M-45-41q6-6 12 0t12 0" fill="none" stroke={C.wave} strokeWidth="2.600" strokeLinecap="round" /><path d="M-69-57H-22V-52H-69.500Z" fill="#1f5f90" /><path d="M-47-53-50-46M-44-53-41-46" stroke="#fff" strokeWidth="1.800" strokeLinecap="round" />
        {/* bạn nữ */}
        <path d="M35-34V-7M56-34V-7" stroke={C.skin} strokeWidth="13" strokeLinecap="round" /><path d="M26-5q0-7 9-7t8 7q0 5-8 5t-9-5ZM48-5q0-7 8-7t9 7q0 5-9 5t-8-5Z" fill={C.skin} />
        <path d="M25-46C22-62 27-70 25-82 25-98 33-104 46-104S67-98 67-82C65-70 70-62 67-46Z" fill={C.skin} /><path d="M46-62v3" stroke={C.shade} strokeWidth="2.200" strokeLinecap="round" />
        <path d="M33-90 37-103M59-90 55-103" stroke={C.suit} strokeWidth="3.500" strokeLinecap="round" /><path d="M25-91Q46-86 67-91V-77Q64-73 60-77 56-73 53-77 49-73 46-77 43-73 39-77 36-73 32-77 28-73 25-77Z" fill={C.suit} />
        <path d="M24-54Q46-49 68-54L71-35Q66-31 62-35 58-31 54-35 50-31 46-35 42-31 38-35 34-31 30-35 26-31 21-35Z" fill={C.suit} />{[[32, -84], [46, -82], [60, -84], [30, -45], [41, -42], [52, -42], [62, -45]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.900" fill={C.dot} />)}
        {/* nắm tay */}<path d="M-24-92Q-13-82-3-72" fill="none" stroke={C.skin} strokeWidth="12" strokeLinecap="round" /><path d="M27-92Q16-82 5-72" fill="none" stroke={C.skin} strokeWidth="10.500" strokeLinecap="round" /><circle cx="-2" cy="-70" r="7" fill={C.skin} /><circle cx="5" cy="-69" r="6.500" fill={C.skin} stroke={C.shade} strokeWidth="1.200" />
        {/* tay vẫy */}<g className="vay-tay"><path d="M66-92Q84-96 91-117" fill="none" stroke={C.skin} strokeWidth="10.500" strokeLinecap="round" /><circle cx="92" cy="-120" r="7" fill={C.skin} /><path d="M88-125l-2-6M93-127v-6M98-124l4-5" stroke={C.skin} strokeWidth="4" strokeLinecap="round" /></g>
        <g className="dau-chang"><g transform="translate(-45 -137)"><circle cx="-33" cy="4" r="6" fill={C.skin} /><circle r="34" fill={C.skin} /><Smile look={4} /><path d="M-35 2C-40-26-20-42 2-41 26-41 40-24 34 0 30-6 28-12 24-17 14-11 2-13-6-20-10-11-20-8-27-9-31-6-33-3-35 2Z" fill={C.him} /><path d="M-4-40q2-10 12-11-3 6 1 11Z" fill={C.him} />
          <path d="M-30-22Q0-36 31-20" fill="none" stroke="#22262e" strokeWidth="3" /><path d="M-22-33q10-4 19-3 1 11-9 12-10 0-10-9ZM3-36q10 0 19 4 0 9-9 9-11-1-10-13Z" fill="#353c4a" /><path d="M-17-31l5-1M8-33l5 1" stroke="#fff9" strokeWidth="2" strokeLinecap="round" /></g></g>
        <g className="dau-nang"><g transform="translate(46 -134) rotate(-6)"><circle r="33" fill={C.skin} /><Smile look={-4} /><path d="M-34 6C-40-24-20-41 0-41 24-41 39-24 34 8 30 0 30-8 24-16 12-8-8-8-22-18-28-10-31-3-34 6Z" fill={C.her} /><path d="M-33 0q-5 18 1 30 6-2 7-10-6-8-4-22ZM33 2q5 18-1 30-6-2-7-10 6-8 4-22Z" fill={C.her} /><g transform="translate(25 -25)"><Hibiscus /></g></g></g>
      </g>
      {/* phao vịt */}<g transform="translate(104 0)"><path d="M-22-9C-22-20 20-20 22-10 23-1 14 1 0 1S-22 0-22-9Z" fill="#ffd34e" /><ellipse cx="1" cy="-13" rx="12" ry="4" fill="#d9a21f" /><circle cx="-14" cy="-25" r="9" fill="#ffd34e" /><path d="M-22-25q-8 0-9 3 4 3 10 1Z" fill="#ff8a3a" /><circle cx="-17" cy="-27" r="1.800" fill="#2a1d18" /><path d="M20-14q8-3 8-9-8 0-12 6Z" fill="#ffd34e" /></g>
    </g>);
}
