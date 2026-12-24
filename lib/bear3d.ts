/** Gấu Bắc Cực lúc xoay người. Thân, đầu, chân là các lát cắt đo từ hình vẽ nghiêng trong PolarBear.tsx,
    cho thêm bề ngang rồi xoay thật trong không gian, nên ở góc nào gấu cũng có khối và hai đầu khớp với hình vẽ nghiêng. */
type P3 = [number, number, number]; type Ring = P3[];
const BODY = [[95,114,143],[98,105,154],[105,95,174],[117,86,189],[134,80,199],[153,78,204],[176,80,206],[200,78,206],[226,74,205],[251,72,206],[276,72,208],[298,76,209],[318,85,207],[334,96,201],[346,111,191],[354,127,177],[356,138,167]];
// lát đầu: x, đỉnh, đáy, nửa bề ngang
const HEAD = [[13,99,109,6],[15,97,111,9],[19,93,115,12],[25,90,117,14],[34,85,118,17],[45,71,120,24],[57,61,123,32],[71,57,130,37],[85,58,140,39],[99,60,150,41],[112,64,158,43],[125,68,164,44],[136,74,158,42],[145,79,148,36],[151,83,136,28],[157,95,119,14]];
// lát chân: y, mép trước, mép sau
const FORE = [[116,125,143],[119,118,151],[127,110,160],[140,108,166],[156,107,167],[173,109,165],[189,113,161],[202,117,158],[214,120,156],[234,118,155],[249,116,153],[263,105,151],[275,93,148],[282,97,140],[285,104,133]];
const HIND = [[109,285,310],[113,275,322],[122,262,337],[136,257,349],[154,257,352],[173,260,351],[191,267,345],[205,276,336],[214,285,328],[235,286,328],[250,285,326],[264,273,324],[275,262,321],[282,267,313],[285,275,305]];
const LIGHT = [246, 241, 236], SHADE = [221, 213, 207], EDGE = [196, 185, 178], MUZZLE = [230, 221, 214];
const mix = (a: number[], b: number[], k: number) => a.map((v, i) => v + (b[i] - v) * k);
const rgb = (c: number[]) => `rgb(${c.map(Math.round).join()})`;
/** Chèn thêm một lát giữa hai lát liền nhau cho khối mượt hơn */
const fine = (c: number[][]) => c.flatMap((r, i) => { const n = c[i + 1]; if (!n) return [r]; const p = c[i - 1] ?? r, q = c[i + 2] ?? n; return [r, r.map((v, k) => (k ? (9 * (v + n[k]) - p[k] - q[k]) / 16 : (v + n[k]) / 2))]; });
const ease = (t: number) => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); };
const across = (n: number, f: (c: number, s: number) => P3): Ring => Array.from({ length: n }, (_, i) => f(Math.cos((i / n) * 2 * Math.PI), Math.sin((i / n) * 2 * Math.PI)));

/** Vẽ một khung hình, t đi từ 0 (quay mặt sang trái) tới 1 (quay mặt sang phải). Hệ toạ độ là khung 420 x 300 của hình vẽ nghiêng. */
export function drawTurn(g: CanvasRenderingContext2D, t: number) {
  const seam = Math.max(0.9, 1.5 / g.getTransform().a); // nét viền che khe giữa các mảnh khi hình thu nhỏ
  // đầu ngoái trước, thân theo sau
  const yaw = Math.PI * ease((t - 0.06) / 0.94), look = Math.PI * ease(t / 0.86), soft = Math.sin(yaw);
  const cb = Math.cos(yaw), sb = Math.sin(yaw), ch = Math.cos(look), sh = Math.sin(look);
  // trả về [x trên màn hình, y, độ gần người xem]
  const place = ([x, y, z]: P3): P3 => { const X = x - 210, d = z * cb - X * sb; return [210 + X * cb + z * sb, y + d * 0.085, d]; };
  const neck = place([128, 0, 0]), face = ([x, y, z]: P3): P3 => { const X = x - 128, d = neck[2] + z * ch - X * sh; return [neck[0] + X * ch + z * sh, y + d * 0.085, d]; };
  const items: { d: number; draw: () => void }[] = [];
  const skin = (rings: Ring[], put: (p: P3) => P3, tone: (p: P3, ny: number) => number[], bias = 0) => {
    const R = rings.map((r) => r.map(put)), mid = R.map((r) => r.reduce((a, p) => [a[0] + p[0] / r.length, a[1] + p[1] / r.length, a[2] + p[2] / r.length], [0, 0, 0]));
    const face4 = (q: P3[], from: number[], raw: P3) => {
      const c = q.reduce((a, p) => [a[0] + p[0] / q.length, a[1] + p[1] / q.length, a[2] + p[2] / q.length], [0, 0, 0]), a = q[0], m = q[Math.floor(q.length / 2)], u = q[1], v = q[q.length - 1], A = [m[0] - a[0], m[1] - a[1], m[2] - a[2]], B = [v[0] - u[0], v[1] - u[1], v[2] - u[2]];
      let n = [A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]; const l = Math.hypot(...n) || 1; n = n.map((k) => k / l); if (n[0] * (c[0] - from[0]) + n[1] * (c[1] - from[1]) + n[2] * (c[2] - from[2]) < 0) n = n.map((k) => -k);
      if (n[2] < -0.05) return; const rim = ease((0.55 - n[2]) / 0.5) * 0.5 * soft * (n[1] < -0.55 ? 0.35 : 1), color = rgb(mix(tone(raw, n[1]), EDGE, rim));
      items.push({ d: c[2] + bias, draw: () => { g.beginPath(); q.forEach((p, i) => (i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]))); g.closePath(); g.fillStyle = g.strokeStyle = color; g.lineWidth = seam; g.fill(); g.stroke(); } });
    };
    for (let i = 0; i + 1 < R.length; i++) for (let k = 0, n = R[i].length; k < n; k++) { const j = (k + 1) % n; face4([R[i][k], R[i][j], R[i + 1][j], R[i + 1][k]], [(mid[i][0] + mid[i + 1][0]) / 2, (mid[i][1] + mid[i + 1][1]) / 2, (mid[i][2] + mid[i + 1][2]) / 2], rings[i][k]); }
    for (const [e, o] of [[0, 2], [R.length - 1, R.length - 3]]) face4(R[e], mid[o], rings[e][0]);
  };
  const under = (ny: number) => ease((ny - 0.42) / 0.36);
  // càng xa người xem càng ngả bóng
  const back = (p: P3) => soft * Math.max(0, Math.min(0.55, (90 - place(p)[2]) / 420));

  skin(fine(BODY).map(([x, a, b]) => across(32, (c, s) => [x, (a + b) / 2 + ((b - a) / 2) * s, (b - a) * 0.46 * c])), place, (p, ny) => mix(LIGHT, SHADE, Math.max(under(ny), back(p))));
  const tail = place([358, 140, 0]); items.push({ d: tail[2], draw: () => { g.beginPath(); g.ellipse(tail[0], tail[1], 8, 10, 0, 0, 7); g.fillStyle = "#ebe3dd"; g.fill(); } });

  // bốn chân thay nhau nhấc bước trong lúc xoay, kết thúc đúng dáng bắt đầu đi
  const legs: [number[][], number, number, number, number, number, number, number, number, number][] = [ // lát, hông x, y, gối y, bên, lệch đầu, lệch cuối, góc đùi cuối, góc gối cuối, lúc nhấc
    [FORE, 138, 146, 208, 1, 0, 20, 4, 0, 0.12], [FORE, 138, 146, 208, -1, 20, 0, -4, -44, 0.55], [HIND, 304, 150, 210, 1, 0, -24, -15, -3, 0.5], [HIND, 304, 150, 210, -1, -24, 0, 23, 0, 0.2]];
  for (const [cut, hx, hy, ky, side, from, to, swing, bend, at] of legs) {
    const u = (t - at) / 0.36, up = u > 0 && u < 1 ? Math.sin(u * Math.PI) : 0, end = ease((t - 0.7) / 0.3), shift = from + (to - from) * ease(u), A = ((swing * end + up * (cut === FORE ? 9 : -5)) * Math.PI) / 180, B = ((bend * end - up * 26) * Math.PI) / 180;
    const joint = ([x, y, z]: P3): P3 => { if (y > ky) { const X = x - hx, Y = y - ky; x = hx + X * Math.cos(B) - Y * Math.sin(B); y = ky + X * Math.sin(B) + Y * Math.cos(B); } const X = x - hx, Y = y - hy; return [hx + shift + X * Math.cos(A) - Y * Math.sin(A), hy + X * Math.sin(A) + Y * Math.cos(A) - up * 5, z]; };
    const put = (p: P3) => place(joint(p)), far = ease((8 - side * 34 * cb) / 24);
    skin(cut.map(([y, a, b]) => across(16, (c, s) => [(a + b) / 2 + ((b - a) / 2) * s, y, side * 33 + (y < 130 ? 17 : y > 256 ? 23 : 21) * c])), put, (p) => mix(LIGHT, SHADE, Math.max(far * (1 - soft), back(joint(p)))));
    const toe = cut === FORE ? 98 : 267; for (let k = 0; k < 3; k++) { const x = toe + k * 9 * (1 - soft), z = side * 33 + (k - 1) * 12 * soft + side * 12 * (1 - soft), a = put([x + 1, 279, z]), b = put([x - 2, 285, z]); if (soft > 0.25 || side * cb > 0) items.push({ d: a[2] + 26, draw: () => { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.strokeStyle = "#4a4648"; g.lineWidth = 2.6; g.stroke(); } }); }
  }

  skin(fine(HEAD).map(([x, a, b, w]) => across(30, (c, s) => [x, (a + b) / 2 + ((b - a) / 2) * s, w * c])), face, (p, ny) => mix(p[1] < 108 ? mix(LIGHT, MUZZLE, 0.9 * ease((40 - p[0]) / 14)) : LIGHT, SHADE, under(ny)), 6);
  for (const side of [1, -1]) {
    const o = face([84, 60, side * 27]); items.push({ d: o[2] + 4, draw: () => { g.beginPath(); g.arc(o[0], o[1], 11, 0, 7); g.fillStyle = rgb(mix(LIGHT, SHADE, soft * 0.35)); g.fill(); g.beginPath(); g.arc(o[0] - ch, o[1] + 1, 6, 0, 7); g.fillStyle = "#cfc4bd"; g.fill(); } });
  }
  items.sort((a, b) => a.d - b.d); g.lineCap = g.lineJoin = "round"; for (const i of items) i.draw();

  // mặt vẽ sau cùng, bên nào khuất thì bỏ
  for (const side of [1, -1]) {
    if (side * 0.88 * ch + 0.47 * sh < 0.06) continue; const line = (w: number, c: string, ...p: P3[]) => { const [a, m, b] = p.map(face); g.beginPath(); g.moveTo(a[0], a[1]); g.quadraticCurveTo(m[0], m[1], b[0], b[1]); g.strokeStyle = c; g.lineWidth = w; g.stroke(); };
    const e = face([50, 83, side * 21]); g.beginPath(); g.arc(e[0], e[1], 3.7, 0, 7); g.fillStyle = "#23252d"; g.fill();
    line(2.6, "#cfc4bd", [44, 76, side * 20], [50, 72, side * 21], [56, 75, side * 23]); line(2.4, "#5a5256", [20, 111, side * 2], [33, 114, side * 13], [46, 107, side * 17]);
  }
  const n = face([14, 97, 0]); g.beginPath(); g.ellipse(n[0], n[1], 7 + 3 * soft, 6.5, 0, 0, 7); g.fillStyle = "#23252d"; g.fill();
}
