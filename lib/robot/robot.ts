/**
 * Model kinematyczny ramienia 6-DOF (sferyczny nadgarstek) — przeniesiony z aplikacji panelu sterowania.
 * Układ: Z do góry, „do przodu” = +Y. Poza domowa [0,0,-90,0,0,0]: przedramię poziomo do przodu.
 * Wymiary zdjęte ze złożenia CAD [mm].
 */
import { DEG, type Mat3, type Vec3, I3, add, apply, mul, rotAxis } from "./math";

export interface RobotParams {
  z0: number; // wysokość osi A2 nad podłożem
  l2: number; // A2 → A3, składowa pionowa
  e2: number; // A2 → A3, przesunięcie do przodu
  l3: number; // A3 → środek nadgarstka
  d6: number; // środek nadgarstka → TCP (wzdłuż osi A6)
  min: number[]; // limity przegubów [°]
  max: number[];
}

export const DEFAULT_PARAMS: RobotParams = {
  z0: 270,
  l2: 144.379,
  e2: 21.689,
  l3: 207.5,
  d6: 133.25,
  min: [-180, -105, -180, -270, -110, -270],
  max: [180, 100, 180, 270, 110, 270],
};

export const HOME_JOINTS = [0, 0, -90, 0, 0, 0];

const AX_J1: Vec3 = [0, 0, -1];
const AX_J23: Vec3 = [-1, 0, 0];
const AX_J3: Vec3 = [1, 0, 0]; // A3: ta sama oś co A2, przeciwny zwrot
const AX_Z: Vec3 = [0, 0, 1];

export interface Pose {
  p: Vec3;
  R: Mat3;
}

/** Ramki kolejnych członów: [baza, A1, A2, A3, A4, A5, A6, TCP]. */
export function fkFrames(q: number[], P: RobotParams = DEFAULT_PARAMS): Pose[] {
  const frames: Pose[] = [{ p: [0, 0, 0], R: I3 }];
  let R = rotAxis(AX_J1, q[0] * DEG);
  let p: Vec3 = [0, 0, 0];
  frames.push({ p, R }); // A1
  p = add(p, apply(R, [0, 0, P.z0]));
  R = mul(R, rotAxis(AX_J23, q[1] * DEG));
  frames.push({ p, R }); // A2
  p = add(p, apply(R, [0, P.e2, P.l2]));
  R = mul(R, rotAxis(AX_J3, q[2] * DEG));
  frames.push({ p, R }); // A3
  p = add(p, apply(R, [0, 0, P.l3]));
  R = mul(R, rotAxis(AX_Z, q[3] * DEG));
  frames.push({ p, R }); // A4
  R = mul(R, rotAxis(AX_J23, q[4] * DEG));
  frames.push({ p, R }); // A5
  R = mul(R, rotAxis(AX_Z, q[5] * DEG));
  frames.push({ p, R }); // A6
  frames.push({ p: add(p, apply(R, [0, 0, P.d6])), R }); // TCP
  return frames;
}

export function fk(q: number[], P: RobotParams = DEFAULT_PARAMS): Pose {
  const f = fkFrames(q, P);
  return f[f.length - 1];
}
