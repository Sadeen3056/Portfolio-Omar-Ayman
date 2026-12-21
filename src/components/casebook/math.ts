// Projection of a point on the open book into the 1020x700 stage (exact constants from the design).
export const BW = 900, BH = 605;
const S = 0.984, CX = 528.741, CY = 295.829, RX = 19.846, RY = 22.04, RZ = -11.131, P = 1428.395;
const rad = (d: number) => (d * Math.PI) / 180;

export function project(u: number, v: number, z: number, tiltX = 0, tiltY = 0): [number, number] {
  const x = (u - BW / 2) * S, y = (v - BH / 2) * S, zz = z * S;
  const a = rad(RY + tiltY), b = rad(RX + tiltX), c = rad(RZ);
  const x1 = x * Math.cos(a) + zz * Math.sin(a), z1 = -x * Math.sin(a) + zz * Math.cos(a);
  const y1 = y * Math.cos(b) - z1 * Math.sin(b), z2 = y * Math.sin(b) + z1 * Math.cos(b);
  const X = x1 * Math.cos(c) - y1 * Math.sin(c), Y = x1 * Math.sin(c) + y1 * Math.cos(c);
  const k = P / (P - z2);
  return [CX + X * k, CY + Y * k];
}

/** Inverse of project at a given depth (Newton, 12 steps, finite-difference Jacobian). */
export function unproject(X: number, Y: number, z: number, tiltX = 0, tiltY = 0): [number, number] {
  let u = BW / 2, v = BH / 2;
  for (let i = 0; i < 12; i++) {
    const [px, py] = project(u, v, z, tiltX, tiltY);
    const ex = px - X, ey = py - Y;
    if (Math.abs(ex) < 0.01 && Math.abs(ey) < 0.01) break;
    const [ax, ay] = project(u + 1, v, z, tiltX, tiltY), [bx, by] = project(u, v + 1, z, tiltX, tiltY);
    const a = ax - px, c = ay - py, b = bx - px, d = by - py;
    const det = a * d - b * c || 1e-6;
    u -= (d * ex - b * ey) / det;
    v -= (-c * ex + a * ey) / det;
  }
  return [u, v];
}

/** Centre an item at depth z so it still appears over the same spot of the flat page. */
export function place(x: number, y: number, z: number): [number, number] {
  const [sx, sy] = project(x, y, 0, 0, 0);
  return unproject(sx, sy, z, 0, 0);
}
