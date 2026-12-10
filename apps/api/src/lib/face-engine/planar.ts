export function toPlanarBgr(
  rgb: Uint8Array,
  width: number,
  height: number,
  side = width,
) {
  const plane = side * side;
  const out = new Float32Array(plane * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const src = (y * width + x) * 3;
      const dst = y * side + x;
      out[dst] = rgb[src + 2] ?? 0;
      out[plane + dst] = rgb[src + 1] ?? 0;
      out[2 * plane + dst] = rgb[src] ?? 0;
    }
  }
  return out;
}
