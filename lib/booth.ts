import type { Theme } from "./dates";

/** Ghép ảnh photobooth: bộ lọc màu, bố cục và khung theo chủ đề. */
export const layouts = {
  dai4: { label: "Dải 4 ảnh", shots: 4, cols: 1, cw: 720, ch: 540 }, dai3: { label: "Dải 3 ảnh", shots: 3, cols: 1, cw: 720, ch: 540 },
  luoi: { label: "Lưới 2 x 2", shots: 4, cols: 2, cw: 660, ch: 495 }, mot: { label: "Một ảnh", shots: 1, cols: 1, cw: 1040, ch: 1040 },
} as const;
export type Layout = keyof typeof layouts;

type Op = ["sepia" | "saturate" | "brightness" | "contrast" | "grayscale" | "hue-rotate", number];
export const filters: Record<string, { label: string; ops: Op[] }> = {
  goc: { label: "Gốc", ops: [] }, am: { label: "Nắng ấm", ops: [["sepia", 0.24], ["saturate", 1.3], ["brightness", 1.05]] },
  phim: { label: "Phim cũ", ops: [["contrast", 0.88], ["brightness", 1.08], ["saturate", 0.78], ["sepia", 0.2]] },
  hong: { label: "Hồng phấn", ops: [["sepia", 0.2], ["hue-rotate", -32], ["saturate", 1.25], ["brightness", 1.06]] },
  dentrang: { label: "Đen trắng", ops: [["grayscale", 1], ["contrast", 1.14]] },
};
export const cssFilter = (id: string) => filters[id].ops.map(([n, v]) => `${n}(${v}${n === "hue-rotate" ? "deg" : ""})`).join(" ") || "none";

// Safari cũ không có ctx.filter nên tự nhân ma trận màu, cùng công thức với bộ lọc CSS để ảnh ra đúng như khi ngắm
function matrix([n, v]: Op): number[] {
  const mix = (m: number[], k: number) => { const id = [1, 0, 0, 0, 1, 0, 0, 0, 1]; const r = id.map((x, i) => x * (1 - k) + m[i] * k); return [r[0], r[1], r[2], 0, r[3], r[4], r[5], 0, r[6], r[7], r[8], 0]; };
  const L = [0.213, 0.715, 0.072, 0.213, 0.715, 0.072, 0.213, 0.715, 0.072];
  if (n === "sepia") return mix([0.393, 0.769, 0.189, 0.349, 0.686, 0.168, 0.272, 0.534, 0.131], v);
  if (n === "grayscale") return mix(L, v);
  if (n === "saturate") return mix(L, 1 - v);
  if (n === "brightness" || n === "contrast") { const o = n === "contrast" ? 127.5 * (1 - v) : 0; return [v, 0, 0, o, 0, v, 0, o, 0, 0, v, o]; }
  const a = (v * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a);
  return [0.213 + c * 0.787 - s * 0.213, 0.715 - c * 0.715 - s * 0.715, 0.072 - c * 0.072 + s * 0.928, 0, 0.213 - c * 0.213 + s * 0.143, 0.715 + c * 0.285 + s * 0.14, 0.072 - c * 0.072 - s * 0.283, 0, 0.213 - c * 0.213 - s * 0.787, 0.715 - c * 0.715 + s * 0.715, 0.072 + c * 0.928 + s * 0.072, 0];
}
export const blank = (w: number, h: number) => { const c = document.createElement("canvas"); c.width = Math.round(w); c.height = Math.round(h); return c; };
export function applyFilter(src: HTMLCanvasElement, id: string) {
  const ops = filters[id].ops.map(matrix); if (!ops.length) return src;
  const out = blank(src.width, src.height), g = out.getContext("2d")!, img = src.getContext("2d")!.getImageData(0, 0, src.width, src.height), d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    let r = d[i], n = d[i + 1], b = d[i + 2];
    for (const m of ops) { const x = m[0] * r + m[1] * n + m[2] * b + m[3], y = m[4] * r + m[5] * n + m[6] * b + m[7], z = m[8] * r + m[9] * n + m[10] * b + m[11]; r = x < 0 ? 0 : x > 255 ? 255 : x; n = y < 0 ? 0 : y > 255 ? 255 : y; b = z < 0 ? 0 : z > 255 ? 255 : z; }
    d[i] = r; d[i + 1] = n; d[i + 2] = b;
  }
  g.putImageData(img, 0, 0); return out;
}
/** Cắt vừa khung từ camera hoặc từ một tấm ảnh có sẵn */
export function grab(src: CanvasImageSource, sw: number, sh: number, layout: Layout, mirror: boolean) {
  const { cw, ch } = layouts[layout], c = blank(cw, ch), g = c.getContext("2d")!, k = Math.max(cw / sw, ch / sh);
  if (mirror) { g.translate(cw, 0); g.scale(-1, 1); }
  g.drawImage(src, (cw - sw * k) / 2, (ch - sh * k) / 2, sw * k, sh * k); return c;
}

export type Art = { top: HTMLImageElement; pal: HTMLImageElement; line: HTMLImageElement; bg: string; ink: string; o: string[] };
/** Biến các hình SVG đang có trên trang (nằm trong khung ẩn mang data-theme) thành ảnh để vẽ lên canvas */
export async function loadArt(host: HTMLElement): Promise<Art> {
  const css = getComputedStyle(host), val = (n: string) => css.getPropertyValue(n).trim();
  const toImage = async (sel: string, k: number) => {
    const el = host.querySelector(sel)!.cloneNode(true) as SVGSVGElement, [, , w, h] = el.getAttribute("viewBox")!.split(" ").map(Number);
    el.setAttribute("width", String(w * k)); el.setAttribute("height", String(h * k));
    el.style.fontFamily = "ui-rounded, system-ui, sans-serif"; // ảnh SVG không dùng được phông tải từ web
    const xml = new XMLSerializer().serializeToString(el).replace(/var\((--[\w-]+)(?:,[^)]*)?\)/g, (_, n) => val(n) || "#888");
    const img = new Image(); img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`; await img.decode(); return img;
  };
  const [top, pal, line] = await Promise.all([toImage(".dock-top", 2), toImage(".hero-art", 1.6), toImage(".garland", 1)]);
  return { top, pal, line, bg: val("--bg"), ink: val("--ink"), o: ["--o1", "--o2", "--o3"].map(val) };
}
const SPECK: Record<Theme, "tron" | "canh" | "tim" | "giay"> = { noel: "tron", thuong: "tron", nammoi: "giay", sinhnhat: "giay", tet: "canh", hoa: "canh", valentine: "tim", kyniem: "tim" };
const SHAPE = { canh: "M0-8C7-4 6 5 0 8-6 5-7-4 0-8Z", tim: "M0 8C-12-1-9-9-3.500-9-1-9 0-7 0-6 0-7 1-9 3.500-9 9-9 12-1 0 8Z", giay: "M-3-6H3V6H-3Z", tron: "M0-5A5 5 0 1 1 0 5 5 5 0 1 1 0-5Z" };

export function compose(shots: HTMLCanvasElement[], layout: Layout, theme: Theme, art: Art, text: string, sub: string) {
  const l = layouts[layout], pad = 48, gap = 30, head = 176, foot = 232, rows = Math.ceil(l.shots / l.cols);
  const W = pad * 2 + l.cols * l.cw + (l.cols - 1) * gap, H = head + rows * l.ch + (rows - 1) * gap + foot, c = blank(W, H), g = c.getContext("2d")!;
  g.fillStyle = art.bg; g.fillRect(0, 0, W, H);
  let seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647, shape = new Path2D(SHAPE[SPECK[theme]]); // hạt cố định, đổi chữ không làm nền nhảy
  for (let i = 0; i < (W * H) / 11000; i++) { g.save(); g.translate(r() * W, r() * H); g.rotate(r() * 6.3); const s = 0.6 + r() * 1.3; g.scale(s, s); g.globalAlpha = theme === "noel" ? 0.85 : 0.5; g.fillStyle = theme === "noel" ? "#fff" : art.o[Math.floor(r() * 3)]; g.fill(shape); g.restore(); }
  const k = 1.25, lw = W / k; g.drawImage(art.line, 1800 - lw / 2, 0, lw, 96, 0, 0, W, 96 * k);
  for (let i = 0; i < l.shots; i++) {
    const x = pad + (i % l.cols) * (l.cw + gap), y = head + Math.floor(i / l.cols) * (l.ch + gap), b = 12;
    g.save(); g.shadowColor = "#00000038"; g.shadowBlur = 26; g.shadowOffsetY = 8; g.fillStyle = "#fff"; g.beginPath(); g.roundRect(x - b, y - b, l.cw + b * 2, l.ch + b * 2, 30); g.fill(); g.restore();
    g.save(); g.beginPath(); g.roundRect(x, y, l.cw, l.ch, 20); g.clip(); g.fillStyle = "#d9d9df"; g.fillRect(x, y, l.cw, l.ch); if (shots[i]) g.drawImage(shots[i], x, y, l.cw, l.ch); g.restore();
  }
  for (let i = 0; i < l.cols; i++) { const w = l.cw + 24, h = (w * 80) / 452; g.drawImage(art.top, pad + i * (l.cw + gap) + (l.cw - w) / 2, head - 12 - h * 0.75, w, h); }
  const ph = foot - 26, pw = (ph * art.pal.width) / art.pal.height; g.drawImage(art.pal, W - pad + 8 - pw, H - ph - 12, pw, ph);
  const room = W - pad * 2 - pw - 16, mid = H - foot / 2 + 4; let size = 62; g.fillStyle = art.ink; g.textBaseline = "alphabetic";
  const font = (w: number, s: number) => { g.font = `${w} ${s}px "Nunito Variable", sans-serif`; };
  if (text) { do font(900, --size); while (g.measureText(text).width > room && size > 26); g.fillText(text, pad, mid + 4, room); }
  font(700, 31); g.globalAlpha = 0.8; g.fillText(sub, pad, mid + (text ? 52 : 12), room); g.globalAlpha = 1;
  return c;
}
export const toJpeg = (c: HTMLCanvasElement, max: number, q: number) => new Promise<Blob>((ok, no) => {
  const k = Math.min(1, max / Math.min(c.width, c.height)), o = blank(c.width * k, c.height * k), g = o.getContext("2d")!; g.imageSmoothingQuality = "high"; g.drawImage(c, 0, 0, o.width, o.height);
  o.toBlob((b) => (b ? ok(b) : no(new Error("Không tạo được ảnh"))), "image/jpeg", q);
});
