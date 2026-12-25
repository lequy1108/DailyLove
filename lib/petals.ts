/** Cánh đào của map Tết: rơi xuống thì đọng lại trên mặt đường, lâu lâu một cơn gió quét từ trái sang phải, cuốn cánh dưới đất lên và làm rụng thêm từ cây. */
type Lie = { x: number; y: number; r: number; a: number; c: string; flat: number; front?: boolean; ledge?: boolean };
type Fly = Lie & { vx: number; vy: number; spin: number; p: number; floor: number };
type Paint = (x: number, y: number, r: number, a: number, flip: number, c: string, front?: boolean) => void;
const R = Math.random, between = (a: number, b: number) => a + R() * (b - a), pick = <T,>(l: T[]) => l[Math.floor(R() * l.length)];
const PUSH = 230; // sức gió lúc mạnh nhất

export function petalFloor(colors: string[], still: boolean) {
  let w = 0, h = 0, lie: Lie[] = [], fly: Fly[] = [], max = 0, top = 0, ready = false, tick = 0;
  let age = 99, next = between(9, 13), force = 0, shed = 0; // cơn gió: đã thổi bao lâu, bao giờ có cơn mới
  let dock: DOMRect | null = null, trees: DOMRect[] = [], movers: DOMRect[] = [], sway: SVGElement[] = [], swayed = false;
  const all = <T extends Element>(q: string) => [...document.querySelectorAll<T>(q)];

  /** Đo lại mặt đường và chỗ cây đào. Mặt đường trong hình bắt đầu ở y = 508 trên khung cao 600 */
  const measure = () => {
    const land = document.querySelector(".land.que")?.getBoundingClientRect(); if (!land) return false;
    top = h - 92 * Math.max(land.width / 1600, land.height / 600);
    sway = all<SVGElement>(".scene .cay-dao,.sides .canh-dao"); trees = sway.map((e) => e.getBoundingClientRect()).filter((r) => r.width > 0 && r.right > 0 && r.left < w);
    dock = document.documentElement.dataset.giaoThua === undefined ? document.querySelector(".dock")?.getBoundingClientRect() ?? null : null;
    return true;
  };
  /** Chỗ cánh hoa sẽ nằm xuống: z nhỏ là ở xa, sát vỉa hè */
  const spot = (z = R()) => w < 700 && z > 0.5 ? h - between(3, 15) : top + 5 + Math.max(0, Math.min(1, z)) * (h - 5 - top - 5);
  const add = (x: number, y: number, r: number, a: number, c: string) => {
    if (x < -10 || x > w + 10) return;
    // giữa màn hình có lớp mờ và thanh dock che mặt đường: cánh ở đó vẽ phía trước, vài cánh vướng lại trên mép dock
    const front = w < 700 || Math.abs(x - w / 2) < 620, on = !!dock && x > dock.left + 14 && x < dock.right - 14 && y > dock.top - 6 && y < dock.bottom + 1;
    if (on) { if (lie.filter((l) => l.ledge).length > 15) return; lie.push({ x, y: dock!.top + between(-3, 2), r: r * 0.8, a, c, flat: between(0.4, 0.6), front, ledge: true }); return; }
    lie.push({ x, y, r: r * (0.62 + 0.38 * ((y - top) / (h - top || 1))), a, c, flat: between(0.38, 0.62), front }); if (lie.length > max) lie.shift();
  };
  const scatter = () => { // mở app ra đã có sẵn ít cánh, dày hơn dưới gốc cây
    const roots = trees.filter((r) => r.bottom > h * 0.7);
    for (let i = 0; i < max * 0.42; i++) { const q = roots.length && R() < 0.5 ? pick(roots) : null; add(q ? q.left + q.width * (0.5 + (R() + R() - 1) * 0.75) : between(0, w), spot(q ? R() * 0.6 : R()), between(0.55, 1.1), R() * 6.3, pick(colors)); }
  };
  const drop = () => { const q = pick(trees); if (!q) return; fly.push({ x: q.left + q.width * between(0.1, 0.9), y: q.top + q.height * between(0.05, 0.6), r: between(0.55, 1.1), a: R() * 6.3, c: pick(colors), flat: 0.5, vx: between(20, 120), vy: between(-40, 30), spin: between(-6, 6), p: R() * 6.3, floor: spot() }); };

  return {
    get force() { return force; },
    get gusting() { return age < 2.6; },
    spot, add,
    resize(nw: number, nh: number) { const dy = nh - h; w = nw; h = nh; max = Math.round(Math.min(320, 70 + w / 7.500)); for (const l of lie) l.y += dy; lie = lie.filter((l) => l.x < w); ready = ready && measure(); },
    /** Nổi gió ngay */
    blow() { age = 0; next = between(17, 27); shed = 0; },
    draw(dt: number, paint: Paint) {
      if (!ready) { if (tick++ % 20 || !measure()) return; ready = true; if (!lie.length) scatter(); }
      tick++; if (tick % 150 === 0) measure();
      if (!still) {
        age += dt; next -= dt; if (next <= 0) this.blow();
        const up = Math.min(1, age / 0.9); force = age > 9 ? 0 : PUSH * up * up * (3 - 2 * up) * Math.exp(-Math.max(0, age - 2.4) * 0.75);
        if (force > 1 || swayed) { swayed = force > 1; const k = force / PUSH; sway.forEach((e, i) => { e.style.rotate = swayed ? `${(k * (5 + Math.sin(age * 6 + i * 1.7) * 2.2)).toFixed(2)}deg` : ""; }); }
        const many = w > 700 ? 34 : 16; if (age > 0.25 && age < 2.8) for (shed += dt * many; shed >= 1; shed--) drop();
        const edge = age * w * 0.75; // mép cơn gió đi tới đâu, cánh hoa ở đó mới bị cuốn
        if (age < 3.4 && age > 0.2) lie = lie.filter((l) => { if (l.x > edge || R() > dt * 1.2) return true; const low = R() < 0.4; fly.push({ ...l, vx: between(110, 300), vy: low ? between(-50, -15) : between(-210, -80), spin: between(-9, 9), p: R() * 6.3, floor: l.y }); return false; });
      }
      if (tick % 10 === 0) movers = all(".que :is(.de,.lan-di>g,.xe-qua>g,.dao-pho>g,.noi-san)").map((e) => e.getBoundingClientRect());
      for (const l of lie) if (l.ledge || !movers.some((m) => l.x > m.left && l.x < m.right && l.y > m.top && l.y < m.bottom - 3)) paint(l.x, l.y, l.r, l.a, l.flat, l.c, l.front); // không vẽ đè lên dê, lân, xe hoa
      const air: Fly[] = [];
      for (const f of fly) {
        const d = Math.exp(-0.9 * dt); f.p += dt * 5; f.vx = f.vx * d + force * 0.95 * dt; f.vy = f.vy * d + 62 * dt;
        f.x += dt * (f.vx + Math.sin(f.p) * 26); f.y += dt * f.vy; f.a += dt * f.spin; if (f.x > w + 20) { if (R() < 0.35) continue; f.x = between(-60, -10); f.y = Math.min(f.y, between(h * 0.3, h * 0.8)); f.vx *= between(0.3, 0.9); f.ledge = false; f.floor = spot(); }
        if (f.y >= f.floor && f.vy > 0) { if (force > 90) { f.vy = between(-110, -30); f.y = f.floor; } else { add(f.x, f.ledge ? spot() : f.floor, f.r, f.a, f.c); continue; } }
        paint(f.x, f.y, f.r, f.a, Math.cos(f.p * 1.4) * 0.7 + 0.3, f.c, f.front); air.push(f);
      }
      fly = air;
    },
    stop() { for (const e of sway) e.style.rotate = ""; },
  };
}
