export const DEG = Math.PI / 180;
export const RAD = 180 / Math.PI;

export type Vec3 = [number, number, number];
export type Mat3 = [Vec3, Vec3, Vec3];

export const I3: Mat3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];

export const add = (a: Vec3, b: Vec3): Vec3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: Vec3, b: Vec3): Vec3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const scale = (a: Vec3, s: number): Vec3 => [a[0] * s, a[1] * s, a[2] * s];
export const dot = (a: Vec3, b: Vec3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const norm = (a: Vec3) => Math.hypot(a[0], a[1], a[2]);
export const cross = (a: Vec3, b: Vec3): Vec3 => [
  a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export function mul(A: Mat3, B: Mat3): Mat3 {
  const R: Mat3 = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++)
    R[i][j] = A[i][0] * B[0][j] + A[i][1] * B[1][j] + A[i][2] * B[2][j];
  return R;
}
export const transpose = (A: Mat3): Mat3 => [
  [A[0][0], A[1][0], A[2][0]], [A[0][1], A[1][1], A[2][1]], [A[0][2], A[1][2], A[2][2]]];
export const apply = (A: Mat3, v: Vec3): Vec3 => [dot(A[0], v), dot(A[1], v), dot(A[2], v)];

/** Obrót o kąt (rad) wokół osi jednostkowej (wzór Rodriguesa). */
export function rotAxis(axis: Vec3, a: number): Mat3 {
  const [x, y, z] = axis, c = Math.cos(a), s = Math.sin(a), t = 1 - c;
  return [
    [t * x * x + c, t * x * y - s * z, t * x * z + s * y],
    [t * x * y + s * z, t * y * y + c, t * y * z - s * x],
    [t * x * z - s * y, t * y * z + s * x, t * z * z + c]];
}
export const rotX = (a: number) => rotAxis([1, 0, 0], a);
export const rotY = (a: number) => rotAxis([0, 1, 0], a);
export const rotZ = (a: number) => rotAxis([0, 0, 1], a);

/** Orientacja jak KUKA: R = Rz(A)·Ry(B)·Rx(C), kąty w stopniach. */
export function fromABC(A: number, B: number, C: number): Mat3 {
  return mul(rotZ(A * DEG), mul(rotY(B * DEG), rotX(C * DEG)));
}
export function toABC(R: Mat3): [number, number, number] {
  const sb = -R[2][0];
  const B = Math.asin(Math.max(-1, Math.min(1, sb)));
  if (Math.abs(sb) < 0.999999) {
    return [Math.atan2(R[1][0], R[0][0]) * RAD, B * RAD, Math.atan2(R[2][1], R[2][2]) * RAD];
  }
  // gimbal lock: C = 0
  return [Math.atan2(-R[0][1], R[1][1]) * RAD, B * RAD, 0];
}

/** Błąd orientacji jako wektor osi·kąt (rad), który obraca Rcur w Rtgt (w układzie bazy). */
export function rotError(Rtgt: Mat3, Rcur: Mat3): Vec3 {
  const E = mul(Rtgt, transpose(Rcur));
  const c = Math.max(-1, Math.min(1, (E[0][0] + E[1][1] + E[2][2] - 1) / 2));
  const ang = Math.acos(c);
  const v: Vec3 = [E[2][1] - E[1][2], E[0][2] - E[2][0], E[1][0] - E[0][1]];
  if (ang < 1e-9) return [0, 0, 0];
  if (Math.PI - ang < 1e-6) { // ~180°: oś z części symetrycznej
    const ax: Vec3 = [Math.sqrt(Math.max(0, (E[0][0] + 1) / 2)), Math.sqrt(Math.max(0, (E[1][1] + 1) / 2)), Math.sqrt(Math.max(0, (E[2][2] + 1) / 2))];
    return scale(ax, ang);
  }
  return scale(v, ang / (2 * Math.sin(ang)));
}

/** Rozwiązuje A·x = b (n×n) eliminacją Gaussa z częściowym wyborem elementu głównego. */
export function solveLinear(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((r, i) => [...r, b[i]]);
  for (let c = 0; c < n; c++) {
    let p = c;
    for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r;
    [M[c], M[p]] = [M[p], M[c]];
    if (Math.abs(M[c][c]) < 1e-14) M[c][c] = 1e-14;
    for (let r = c + 1; r < n; r++) {
      const f = M[r][c] / M[c][c];
      for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
    }
  }
  const x = new Array(n).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let s = M[i][n];
    for (let k = i + 1; k < n; k++) s -= M[i][k] * x[k];
    x[i] = s / M[i][i];
  }
  return x;
}

/** Sprowadza kąt [°] do (−180, 180]. */
export function wrap180(a: number) {
  a = ((a + 180) % 360 + 360) % 360 - 180;
  return a === -180 ? 180 : a;
}

// ── Kwaterniony (w, x, y, z) ──────────────────────────────────
export type Quat = [number, number, number, number];

export function matToQuat(R: Mat3): Quat {
  const t = R[0][0] + R[1][1] + R[2][2];
  let q: Quat;
  if (t > 0) {
    const s = Math.sqrt(t + 1) * 2;
    q = [s / 4, (R[2][1] - R[1][2]) / s, (R[0][2] - R[2][0]) / s, (R[1][0] - R[0][1]) / s];
  } else if (R[0][0] > R[1][1] && R[0][0] > R[2][2]) {
    const s = Math.sqrt(1 + R[0][0] - R[1][1] - R[2][2]) * 2;
    q = [(R[2][1] - R[1][2]) / s, s / 4, (R[0][1] + R[1][0]) / s, (R[0][2] + R[2][0]) / s];
  } else if (R[1][1] > R[2][2]) {
    const s = Math.sqrt(1 + R[1][1] - R[0][0] - R[2][2]) * 2;
    q = [(R[0][2] - R[2][0]) / s, (R[0][1] + R[1][0]) / s, s / 4, (R[1][2] + R[2][1]) / s];
  } else {
    const s = Math.sqrt(1 + R[2][2] - R[0][0] - R[1][1]) * 2;
    q = [(R[1][0] - R[0][1]) / s, (R[0][2] + R[2][0]) / s, (R[1][2] + R[2][1]) / s, s / 4];
  }
  const n = Math.hypot(...q);
  return [q[0] / n, q[1] / n, q[2] / n, q[3] / n];
}

export function quatToMat([w, x, y, z]: Quat): Mat3 {
  return [
    [1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w)],
    [2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w)],
    [2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)]];
}

export function slerp(a: Quat, b: Quat, t: number): Quat {
  let d = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3];
  let bb: Quat = b;
  if (d < 0) { d = -d; bb = [-b[0], -b[1], -b[2], -b[3]]; }   // krótsza droga
  if (d > 0.9995) {
    const q: Quat = [a[0] + t * (bb[0] - a[0]), a[1] + t * (bb[1] - a[1]), a[2] + t * (bb[2] - a[2]), a[3] + t * (bb[3] - a[3])];
    const n = Math.hypot(...q); return [q[0] / n, q[1] / n, q[2] / n, q[3] / n];
  }
  const th = Math.acos(d), s = Math.sin(th);
  const wa = Math.sin((1 - t) * th) / s, wb = Math.sin(t * th) / s;
  return [wa * a[0] + wb * bb[0], wa * a[1] + wb * bb[1], wa * a[2] + wb * bb[2], wa * a[3] + wb * bb[3]];
}

/** Kąt obrotu [rad] między dwiema orientacjami. */
export function quatAngle(a: Quat, b: Quat): number {
  const d = Math.min(1, Math.abs(a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3]));
  return 2 * Math.acos(d);
}
