async function draw(src: ImageBitmap, max: number, quality: number) {
  const k = Math.min(1, max / Math.max(src.width, src.height));
  const c = document.createElement("canvas");
  c.width = Math.round(src.width * k); c.height = Math.round(src.height * k);
  const g = c.getContext("2d")!;
  g.fillStyle = "#fff"; g.fillRect(0, 0, c.width, c.height);
  g.drawImage(src, 0, 0, c.width, c.height);
  return new Promise<Blob>((ok, no) => c.toBlob((b) => (b ? ok(b) : no(new Error("Không nén được ảnh"))), "image/jpeg", quality));
}
/** Nén ảnh ngay trên máy; ảnh mới không còn thông tin vị trí GPS của ảnh gốc. */
export async function compress(file: File) {
  let bmp: ImageBitmap;
  try { bmp = await createImageBitmap(file, { imageOrientation: "from-image" }); }
  catch { throw new Error(`Không đọc được "${file.name}". Bạn thử đổi sang JPG hoặc PNG nhé.`); }
  const out = { full: await draw(bmp, 1600, 0.8), thumb: await draw(bmp, 520, 0.72) };
  bmp.close();
  return out;
}
