/**
 * Turns the cut-out photo into exactly DOT_COUNT soft dots (unit space: height 1, y up, centred on x).
 * The photo's own alpha gives the silhouette, its luminance gives the weighting,
 * a blurred "puffed" alpha gives depth so the head can turn and the light can rake across it.
 */
export const DOT_COUNT = 66000;

export interface DotCloud {
  count: number;
  position: Float32Array; // unit space
  normal: Float32Array;
  rand: Float32Array;
  shade: Float32Array;    // 3 per dot: ridge, thin, luminance
  part: Float32Array;     // 1 = takes the glint sweep
  glintMinX: number;      // unit space
  glintMaxX: number;
  aspect: number;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function boxBlur(src: Float32Array, w: number, h: number, r: number): Float32Array {
  if (r < 1) return src.slice();
  const tmp = new Float32Array(w * h), out = new Float32Array(w * h), win = 2 * r + 1;
  for (let y = 0; y < h; y++) {
    const row = y * w; let sum = 0;
    for (let k = -r; k <= r; k++) sum += src[row + Math.min(w - 1, Math.max(0, k))];
    for (let x = 0; x < w; x++) { tmp[row + x] = sum / win; sum += src[row + Math.min(w - 1, x + r + 1)] - src[row + Math.max(0, x - r)]; }
  }
  for (let x = 0; x < w; x++) {
    let sum = 0;
    for (let k = -r; k <= r; k++) sum += tmp[Math.min(h - 1, Math.max(0, k)) * w + x];
    for (let y = 0; y < h; y++) { out[y * w + x] = sum / win; sum += tmp[Math.min(h - 1, y + r + 1) * w + x] - tmp[Math.max(0, y - r) * w + x]; }
  }
  return out;
}
const blur3 = (s: Float32Array, w: number, h: number, r: number) => boxBlur(boxBlur(boxBlur(s, w, h, r), w, h, r), w, h, r);

export function buildDots(img: { data: Uint8ClampedArray; width: number; height: number }, count = DOT_COUNT): DotCloud {
  const { width: w, height: h, data } = img;
  const rnd = mulberry32(20261216);
  const lum = new Float32Array(w * h), mask = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    lum[i] = (0.2126 * data[i * 4] + 0.7152 * data[i * 4 + 1] + 0.0722 * data[i * 4 + 2]) / 255;
    mask[i] = data[i * 4 + 3] / 255;
  }
  const lum1 = boxBlur(lum, w, h, 1), lum2 = boxBlur(lum, w, h, 2), lum8 = blur3(lum, w, h, 5);

  const cdf = new Float64Array(w * h);
  let total = 0;
  for (let i = 0; i < w * h; i++) {
    total += mask[i] > 0.15 ? mask[i] * (0.06 + Math.pow(Math.min(1, lum[i] * 1.15), 1.25)) : 0;
    cdf[i] = total;
  }

  const puff = blur3(mask, w, h, Math.round(w * 0.04));
  const height = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) height[i] = (puff[i] * 0.55 + lum2[i] * 0.1 * mask[i]) * 0.2; // in unit-height fractions
  const perPx = 1 / h;
  const aspect = w / h;

  const position = new Float32Array(count * 3), normal = new Float32Array(count * 3);
  const rand = new Float32Array(count), shade = new Float32Array(count * 3), part = new Float32Array(count);
  const px = new Float32Array(count), py = new Float32Array(count), ridgeRaw = new Float32Array(count);

  for (let n = 0; n < count; n++) {
    const target = rnd() * total;
    let lo = 0, hi = w * h - 1;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cdf[mid] < target) lo = mid + 1; else hi = mid; }
    const x = (lo % w) + rnd(), y = Math.floor(lo / w) + rnd();
    px[n] = x; py[n] = y;
    const xi = Math.min(w - 2, Math.max(1, Math.floor(x))), yi = Math.min(h - 2, Math.max(1, Math.floor(y)));
    const idx = yi * w + xi;
    const dzdx = (height[idx + 1] - height[idx - 1]) / (2 * perPx);
    const dzdy = (height[idx + w] - height[idx - w]) / (2 * perPx);
    let nx = -dzdx, ny = dzdy, nz = 1;
    const nl = Math.hypot(nx, ny, nz); nx /= nl; ny /= nl; nz /= nl;
    position[n * 3] = (x / w - 0.5) * aspect;
    position[n * 3 + 1] = 1 - y / h;
    position[n * 3 + 2] = height[idx];
    normal[n * 3] = nx; normal[n * 3 + 1] = ny; normal[n * 3 + 2] = nz;
    rand[n] = rnd();
    const l = lum1[idx];
    shade[n * 3 + 2] = Math.min(1, l * 1.1);
    ridgeRaw[n] = lum1[idx] - lum8[idx];
    const fy = y / h;
    part[n] = l > 0.45 && fy > 0.26 && fy < 0.66 ? 1 : 0; // bright torso: the white tee and the embroidery
  }

  const abs = Array.from(ridgeRaw, Math.abs).sort();
  const p90 = abs[Math.floor(abs.length * 0.9)] || 1e-3;
  for (let n = 0; n < count; n++) shade[n * 3] = Math.max(-1, Math.min(1, ridgeRaw[n] / p90));

  const cell = Math.max(5, Math.round(w / 76));
  const gw = Math.ceil(w / cell) + 2, gh = Math.ceil(h / cell) + 2;
  const grid = new Uint16Array(gw * gh);
  for (let n = 0; n < count; n++) grid[(Math.floor(py[n] / cell) + 1) * gw + Math.floor(px[n] / cell) + 1]++;
  const neigh = new Float32Array(count);
  for (let n = 0; n < count; n++) {
    const cx = Math.floor(px[n] / cell) + 1, cy = Math.floor(py[n] / cell) + 1;
    let s = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) s += grid[(cy + dy) * gw + cx + dx];
    neigh[n] = s;
  }
  const median = Array.from(neigh).sort((a, b) => a - b)[Math.floor(count / 2)] || 1;
  for (let n = 0; n < count; n++) shade[n * 3 + 1] = Math.max(0, Math.min(1, 1 - neigh[n] / (0.55 * median)));

  let glintMinX = Infinity, glintMaxX = -Infinity;
  for (let n = 0; n < count; n++) if (part[n] > 0.5) { const x = position[n * 3]; if (x < glintMinX) glintMinX = x; if (x > glintMaxX) glintMaxX = x; }
  if (!isFinite(glintMinX)) { glintMinX = -0.25; glintMaxX = 0.25; }
  return { count, position, normal, rand, shade, part, glintMinX, glintMaxX, aspect };
}
