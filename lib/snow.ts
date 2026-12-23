import type { SnowDrawing } from "./types";

/** Vẽ nét lõm trên mặt tuyết. Tọa độ nét từ 0 tới 1000 theo mỗi chiều, dạng [x, y, x, y...]. */
export const LAST = 24 * 36e5;
let ground: HTMLCanvasElement | null = null;
function texture() {
  if (ground) return ground; const c = document.createElement("canvas"); c.width = 640; c.height = 480; const g = c.getContext("2d")!; let s = 9; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const d = g.createLinearGradient(0, 0, 640, 480); d.addColorStop(0, "#fbfdff"); d.addColorStop(1, "#dde9f3"); g.fillStyle = d; g.fillRect(0, 0, 640, 480);
  for (let i = 0; i < 26; i++) { const x = r() * 640, y = r() * 480, q = 40 + r() * 110, e = g.createRadialGradient(x, y, 0, x, y, q); const up = r() < 0.5; e.addColorStop(0, up ? "#ffffff90" : "#b9cfe03a"); e.addColorStop(1, up ? "#fff0" : "#b9cfe000"); g.fillStyle = e; g.fillRect(0, 0, 640, 480); }
  for (let i = 0; i < 5200; i++) { g.fillStyle = r() < 0.5 ? `rgba(130,164,188,${0.05 + r() * 0.16})` : "#ffffffd0"; g.fillRect(r() * 640, r() * 480, 0.6 + r() * 1.3, 0.6 + r()); }
  return (ground = c);
}
const trace = (g: CanvasRenderingContext2D, s: number[], w: number, h: number, o: number) => {
  const X = (i: number) => (s[i] / 1000) * w + o, Y = (i: number) => (s[i + 1] / 1000) * h + o; g.beginPath(); g.moveTo(X(0), Y(0));
  if (s.length < 4) g.lineTo(X(0) + 0.01, Y(0)); for (let i = 2; i < s.length - 2; i += 2) g.quadraticCurveTo(X(i), Y(i), (X(i) + X(i + 2)) / 2, (Y(i) + Y(i + 2)) / 2);
  if (s.length >= 4) g.lineTo(X(s.length - 2), Y(s.length - 2)); g.stroke();
};
export function paint(c: HTMLCanvasElement, list: Pick<SnowDrawing, "strokes" | "created_at">[], live: number[][] = []) {
  const k = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (!w) return;
  if (c.width !== Math.round(w * k)) { c.width = Math.round(w * k); c.height = Math.round(h * k); }
  const g = c.getContext("2d")!; g.setTransform(k, 0, 0, k, 0, 0); g.globalAlpha = 1; g.drawImage(texture(), 0, 0, w, h); g.lineCap = g.lineJoin = "round";
  const lw = Math.max(5, w * 0.03), u = lw / 18;
  const all = [...list.map((d) => ({ s: d.strokes, a: Math.max(0, 1 - (Date.now() - Date.parse(d.created_at)) / LAST) ** 0.6 })), { s: live, a: 1 }];
  // vẽ từng lớp cho mọi nét: gờ tuyết đùn, lòng rãnh tối, đáy sáng dần, nên chỗ nét giao nhau vẫn liền
  for (const [width, color, off] of [[lw + 7 * u, "#ffffff", 1.6 * u], [lw, "#8fb0c8", -0.6 * u], [lw - 4 * u, "#b5cede", 1.4 * u], [lw - 10 * u, "#c6dae7", 2.6 * u]] as const) {
    g.lineWidth = Math.max(1, width); g.strokeStyle = color; for (const d of all) if (d.a > 0) { g.globalAlpha = d.a; for (const s of d.s) if (s.length >= 2) trace(g, s, w, h, off); }
  }
  g.globalAlpha = 1;
}
