/** Quả cầu tuyết. Dùng chung cho mép thẻ và lớp phía trước. */
export function drawRoll(g: CanvasRenderingContext2D, x: number, y: number, r: number, a: number, dark: boolean) {
  g.save(); g.translate(x, y);
  const d = g.createRadialGradient(-r * 0.35, -r * 0.4, r * 0.1, 0, 0, r * 1.05);
  for (const [o, c] of (dark ? [[0, "#fbfdff"], [0.55, "#dfe9f7"], [1, "#a9bddb"]] : [[0, "#ffffff"], [0.6, "#f0f6fa"], [1, "#bdd3e1"]]) as [number, string][]) d.addColorStop(o, c);
  g.beginPath(); // viền hơi méo cho giống tuyết nắm tay, méo xoay theo quả cầu
  for (let i = 0; i <= 28; i++) { const q = (i / 28) * 6.2832, k = r * (1 + 0.022 * Math.sin(q * 3 - a * 3) + 0.018 * Math.sin(q * 5 - a * 5 + 1)); g[i ? "lineTo" : "moveTo"](Math.cos(q) * k, Math.sin(q) * k); }
  g.closePath(); g.fillStyle = d; g.fill();
  if (r > 5) { // vài hõm và gờ mờ xoay theo quả cầu, đủ để thấy nó đang lăn
    g.clip(); g.rotate(a);
    for (const [q, k, z, up] of [[0.4, 0.55, 0.3, 0], [1.7, 0.3, 0.22, 1], [2.6, 0.66, 0.26, 0], [3.7, 0.42, 0.3, 1], [4.6, 0.7, 0.24, 0], [5.6, 0.62, 0.2, 1]]) {
      const X = Math.cos(q) * k * r, Y = Math.sin(q) * k * r, R = z * r, e = g.createRadialGradient(X, Y, 0, X, Y, R), c = up ? "255,255,255" : dark ? "134,158,196" : "158,188,207";
      e.addColorStop(0, `rgba(${c},${up ? 0.75 : 0.42})`); e.addColorStop(1, `rgba(${c},0)`); g.fillStyle = e; g.fillRect(X - R, Y - R, R * 2, R * 2);
    }
  }
  g.restore();
}
