/**
 * Kinematyka odwrotna — analityczne IK z 8 konfiguracjami (jak w aplikacji panelu), bez kontroli kolizji.
 * Wybiera rozwiązanie najbliższe poprzedniej pozycji, mieszczące się w limitach przegubów.
 */
import {
  DEG,
  RAD,
  type Mat3,
  apply,
  mul,
  norm,
  rotAxis,
  rotError,
  sub,
  transpose,
  wrap180,
} from "./math";
import { DEFAULT_PARAMS, fk, type Pose, type RobotParams } from "./robot";

const AX_J1: [number, number, number] = [0, 0, -1];
const AX_J23: [number, number, number] = [-1, 0, 0];

/** Przesuwa kąt o k·360° tak, by mieścił się w limitach i był najbliżej referencji. */
function fitToLimits(a: number, ref: number, lo: number, hi: number): number {
  let best = a;
  let bestD = Infinity;
  let found = false;
  for (const k of [-2, -1, 0, 1, 2]) {
    const c = a + 360 * k;
    if (c < lo - 1e-9 || c > hi + 1e-9) continue;
    const d = Math.abs(c - ref);
    if (d < bestD) {
      bestD = d;
      best = c;
      found = true;
    }
  }
  return found ? best : wrap180(a);
}

/** Dekompozycja nadgarstka Rw = Rz(q4)·Rot(−X,q5)·Rz(q6); dwie gałęzie (β i −β). */
function wristZXZ(Rw: Mat3, q4ref: number): { pos: number[]; neg: number[] } {
  const b = Math.acos(Math.max(-1, Math.min(1, Rw[2][2])));
  if (Math.sin(b) > 1e-7) {
    const a1 = Math.atan2(Rw[0][2], -Rw[1][2]);
    const c1 = Math.atan2(Rw[2][0], Rw[2][1]);
    const a2 = Math.atan2(-Rw[0][2], Rw[1][2]);
    const c2 = Math.atan2(-Rw[2][0], -Rw[2][1]);
    return { pos: [a1 * RAD, -b * RAD, c1 * RAD], neg: [a2 * RAD, b * RAD, c2 * RAD] };
  }
  const t = Math.atan2(Rw[1][0], Rw[0][0]) * RAD;
  const flat = Rw[2][2] > 0;
  const q6 = flat ? t - q4ref : q4ref - t;
  const q5 = flat ? 0 : 180;
  return { pos: [q4ref, -q5, q6], neg: [q4ref, q5, q6] };
}

function candidates(target: Pose, q0: number[], P: RobotParams): number[][] {
  const out: number[][] = [];
  const W = sub(target.p, apply(target.R, [0, 0, P.d6]));
  const dh = Math.hypot(W[0], W[1]);
  const zz = W[2] - P.z0;
  const q1a = dh > 1e-6 ? Math.atan2(W[0], W[1]) * RAD : q0[0];

  for (const base of ["front", "back"] as const) {
    const q1d = base === "front" ? q1a : q1a + 180;
    const q1 = fitToLimits(q1d, q0[0], -Infinity, Infinity);
    const r = base === "front" ? dh : -dh;
    const D2 = r * r + zz * zz;
    const L2 = Math.hypot(P.l2, P.e2);
    const delta = Math.atan2(P.e2, P.l2);
    const cos3 = (D2 - L2 * L2 - P.l3 * P.l3) / (2 * L2 * P.l3);
    if (Math.abs(cos3) > 1 + 1e-9) continue;
    const c3 = Math.max(-1, Math.min(1, cos3));
    for (const elbow of [1, -1]) {
      const q3p = elbow * Math.acos(c3);
      const q2 = Math.atan2(r, zz) - Math.atan2(P.l3 * Math.sin(q3p), L2 + P.l3 * Math.cos(q3p)) - delta;
      const q3 = q3p + delta;
      const R03 = mul(mul(rotAxis(AX_J1, q1 * DEG), rotAxis(AX_J23, q2)), rotAxis(AX_J23, q3));
      const w = wristZXZ(mul(transpose(R03), target.R), q0[3]);
      for (const key of ["pos", "neg"] as const) {
        const [q4, q5, q6] = w[key];
        out.push([q1, q2 * RAD, -q3 * RAD, q4, q5, q6]);
      }
    }
  }
  return out;
}

/** Zwraca kąty przegubów [°] dla zadanej pozy TCP albo null, gdy poza zasięgiem / limitami. */
export function solveIk(target: Pose, q0: number[], P: RobotParams = DEFAULT_PARAMS): number[] | null {
  let best: number[] | null = null;
  let bestCost = Infinity;
  for (const c of candidates(target, q0, P)) {
    const q = c.map((v, i) => fitToLimits(v, q0[i], P.min[i], P.max[i]));
    if (q.some((v, i) => v < P.min[i] - 1e-9 || v > P.max[i] + 1e-9)) continue;
    const got = fk(q, P);
    if (norm(sub(target.p, got.p)) > 0.05 || norm(rotError(target.R, got.R)) > 1e-3) continue;
    const cost = q.reduce((s, v, i) => s + ((v - q0[i]) / Math.max(P.max[i] - P.min[i], 1)) ** 2, 0);
    if (cost < bestCost) {
      bestCost = cost;
      best = q;
    }
  }
  return best;
}
