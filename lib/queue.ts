/** Thứ tự phát của tủ nhạc. order được giữ giữa các lần gọi để nút lùi quay lại đúng bài vừa nghe khi xáo trộn. */
export function step(order: string[], ids: string[], cur: string, dir: 1 | -1, shuffle: boolean, rnd = Math.random): { order: string[]; id: string } {
  if (!ids.length) return { order: [], id: "" };
  const mix = (l: string[]) => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let o = ids;
  if (shuffle) {
    const kept = order.filter((x) => ids.includes(x)), fresh = mix(ids.filter((x) => !kept.includes(x)));
    o = kept.length ? [...kept, ...fresh] : [...(ids.includes(cur) ? [cur] : []), ...fresh.filter((x) => x !== cur)];
  }
  const at = o.indexOf(cur), n = at < 0 ? 0 : at + dir;
  if (n >= o.length) { // hết vòng: trộn lại, tránh nghe lại ngay bài vừa xong
    if (shuffle && o.length > 1) { o = mix(o); if (o[0] === cur) o = [...o.slice(1), cur]; }
    return { order: o, id: o[0] };
  }
  return { order: o, id: o[n < 0 ? o.length - 1 : n] };
}
