/**
 * Scena 3D: ramię 6-DOF wykonujące paletyzację i rozładunek w pętli.
 * Model robota to uproszczone (zredukowane) siatki modelu CAD z symulatora aplikacji panelu sterowania,
 * poruszane tą samą kinematyką (FK + IK). Do czasu wczytania siatek widoczne są proste bryły.
 * Jednostki: mm, Z do góry, robot w początku układu, „do przodu” = +Y.
 */
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { solveIk } from "../../lib/robot/ik";
import { fromABC } from "../../lib/robot/math";
import { DEFAULT_PARAMS as P, HOME_JOINTS, fk, fkFrames } from "../../lib/robot/robot";

type V3 = [number, number, number];

// ── Układ stanowiska ──────────────────────────────────────────────
const BLOCK = 24; // krawędź klocka (szczęki chwytaka otwierają się na 29,9 mm)
const GZ = 8; // czubki szczęk 8 mm nad spodem klocka: korpus chwytaka (17 mm nad czubkami) zostaje nad jego wierzchem
const BELT_Z = 66; // wysokość powierzchni taśmy
const HOVER_Z = 140; // wysokość przejazdów TCP
const IN_X = -240;
const OUT_X = 240;
const STOP_Y = 108; // pozycja pobrania na taśmie wejściowej
const OUT_Y = 100; // pozycja odkładania na taśmie wyjściowej
const IN_START_Y = -410;
const IN_END_Y = 130;
const OUT_END_Y = -350;
const PALLET = { x: 0, y: 250, h: 14 };
const SLOT_OFF: [number, number][] = [
  [-30, -30],
  [30, -30],
  [30, 30],
  [-30, 30],
];
const PER_LAYER = SLOT_OFF.length;
const LAYERS = 2;
const COUNT = PER_LAYER * LAYERS;
const V_IN = 130; // mm/s
const V_OUT = 110;
const BIN = { x: OUT_X, y: -393, floor: 4 };
// Chwytak z aplikacji: płytki szczęk (grubość 15 mm) w pozycji otwartej mają środki ±22,45 mm, skok jednej szczęki 14,945 mm.
const JAW_OPEN_CENTER = 22.45;
const JAW_HALF_T = 7.5;
const JAW_STROKE = 14.945;
const GRIP_OPEN = 2 * (JAW_OPEN_CENTER - JAW_HALF_T); // światło między szczękami przy otwarciu [mm]
const GRIP_SPEED = 24; // mm/s (zmiana światła między szczękami)
const TOOL_R = fromABC(0, 0, 180); // chwytak skierowany w dół

const COLORS = { base: 0x2b3440, link: 0xff9f1c, joint: 0x3a4656, wrist: 0xd6dde6, finger: 0x5cb8ff };
const BLOCK_COLORS = [0x4da3ff, 0x3ddc84, 0xc77dff, 0xffd166];

const slotPos = (i: number): { x: number; y: number; bottom: number } => {
  const layer = Math.floor(i / PER_LAYER);
  const [dx, dy] = SLOT_OFF[i % PER_LAYER];
  return { x: PALLET.x + dx, y: PALLET.y + dy, bottom: PALLET.h + layer * BLOCK };
};

type Action =
  | { t: "ptp"; to: V3 }
  | { t: "lin"; to: V3 }
  | { t: "grip"; open: boolean }
  | { t: "until"; cond: () => boolean }
  | { t: "do"; fn: () => void };

type BlockState = "in" | "held" | "pallet" | "out" | "fall" | "bin";
interface Block {
  mesh: THREE.Mesh;
  state: BlockState;
  vy: number;
  vz: number;
  spin: number;
}

export interface ViewerStatus {
  mode: "load" | "unload";
  n: number;
  total: number;
  q: number[];
  grip: "otwarty" | "zamknięty";
  cycles: number;
}

export type ViewName = "main" | "top" | "close";

const VIEWS: Record<ViewName, { pos: V3; target: V3 }> = {
  main: { pos: [1050, -1200, 800], target: [0, -20, 170] },
  top: { pos: [0, -100, 1500], target: [0, -40, 0] },
  close: { pos: [640, 560, 340], target: [0, 150, 90] },
};

const ease = (t: number) => t * t * (3 - 2 * t);

export class ArmScene {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private frames: THREE.Group[] = [];
  private fingerL!: THREE.Mesh;
  private fingerR!: THREE.Mesh;
  private prims: THREE.Object3D[] = [];
  private jaws: { mesh: THREE.Mesh; base: THREE.Matrix4; dir: number }[] = [];
  private disposed = false;
  private belts: { tex: THREE.CanvasTexture; speed: number }[] = [];
  private blocks: Block[] = [];
  private blockGeo = new THREE.BoxGeometry(BLOCK, BLOCK, BLOCK);
  private disposables: { dispose(): void }[] = [];

  private q = HOME_JOINTS.slice();
  private gap = GRIP_OPEN;
  private gapTarget = GRIP_OPEN;
  private held: Block | null = null;
  private palletBlocks: (Block | null)[] = new Array(COUNT).fill(null);
  private spawned = 0;

  private gen: Generator<Action>;
  private cur: Action | null = null;
  private seg = { t: 0, dur: 1, q0: [] as number[], q1: [] as number[], p0: [0, 0, 0] as V3, p1: [0, 0, 0] as V3 };
  private mode: "load" | "unload" = "load";
  private n = 0;
  private cycles = 0;

  private playing = true;
  private speed = 1;
  private wantAuto = true;
  private autoTimer = 0;
  private visible = true;
  private raf = 0;
  private last = performance.now();
  private lastStatus = 0;
  private tween: { t: number; fromP: THREE.Vector3; toP: THREE.Vector3; fromT: THREE.Vector3; toT: THREE.Vector3 } | null = null;
  private io: IntersectionObserver;
  private ro: ResizeObserver;

  onStatus: (s: ViewerStatus) => void = () => {};

  constructor(private container: HTMLElement) {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.wantAuto = !reduced;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = "block";
    this.renderer.domElement.style.width = "100%";
    this.renderer.domElement.style.height = "100%";
    container.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color(0x0d1117);
    this.scene.fog = new THREE.Fog(0x0d1117, 1800, 3600);

    this.camera = new THREE.PerspectiveCamera(36, 1, 20, 6000);
    this.camera.up.set(0, 0, 1);
    this.camera.position.set(...VIEWS.main.pos);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(...VIEWS.main.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 220;
    this.controls.maxDistance = 2400;
    this.controls.maxPolarAngle = Math.PI * 0.53;
    this.controls.autoRotate = this.wantAuto;
    this.controls.autoRotateSpeed = 0.7;
    this.controls.enableZoom = false; // kółko myszy przewija stronę, dopóki nie klikniesz w scenę
    this.controls.update();
    // Jeden palec przewija stronę w pionie, w poziomie obraca scenę.
    this.renderer.domElement.style.touchAction = "pan-y";
    this.controls.addEventListener("start", this.onInteractStart);
    this.controls.addEventListener("end", this.onInteractEnd);
    this.renderer.domElement.addEventListener("pointerdown", this.enableZoom);
    this.renderer.domElement.addEventListener("pointerleave", this.disableZoom);

    this.buildLights();
    this.buildEnvironment();
    this.buildRobot();
    // Proste bryły są tylko zapasem na wypadek błędu wczytywania siatek CAD: nie pokazujemy ich w trakcie ładowania.
    this.prims.forEach((o) => {
      o.visible = false;
    });
    this.applyPose();
    void this.loadModels();

    this.gen = this.program();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(container);
    this.io = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting;
      this.last = performance.now();
    });
    this.io.observe(container);
    this.resize();
    this.loop = this.loop.bind(this);
    this.raf = requestAnimationFrame(this.loop);
  }

  // ───────────── API ─────────────
  setPlaying(v: boolean) {
    this.playing = v;
  }
  setSpeed(v: number) {
    this.speed = v;
  }
  setAutoRotate(v: boolean) {
    this.wantAuto = v;
    this.controls.autoRotate = v;
  }
  setView(name: ViewName) {
    const v = VIEWS[name];
    this.controls.autoRotate = false;
    this.tween = {
      t: 0,
      fromP: this.camera.position.clone(),
      toP: new THREE.Vector3(...v.pos),
      fromT: this.controls.target.clone(),
      toT: new THREE.Vector3(...v.target),
    };
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    clearTimeout(this.autoTimer);
    this.ro.disconnect();
    this.io.disconnect();
    this.controls.dispose();
    this.renderer.domElement.removeEventListener("pointerdown", this.enableZoom);
    this.renderer.domElement.removeEventListener("pointerleave", this.disableZoom);
    this.scene.traverse((o) => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose?.();
      const mat = m.material as THREE.Material | THREE.Material[] | undefined;
      if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
      else mat?.dispose?.();
    });
    this.disposables.forEach((d) => d.dispose());
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  // ───────────── interakcja ─────────────
  private enableZoom = () => {
    this.controls.enableZoom = true;
  };
  private disableZoom = () => {
    this.controls.enableZoom = false;
  };
  private onInteractStart = () => {
    this.tween = null;
    this.controls.autoRotate = false;
    clearTimeout(this.autoTimer);
  };
  private onInteractEnd = () => {
    clearTimeout(this.autoTimer);
    this.autoTimer = window.setTimeout(() => {
      this.controls.autoRotate = this.wantAuto;
    }, 4000);
  };

  private resize() {
    const w = this.container.clientWidth || 1;
    const h = this.container.clientHeight || 1;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // na wąskich ekranach odsuń kamerę (zachowaj widoczność całego stanowiska)
    this.camera.fov = w / h < 1.1 ? 52 : 36;
    this.camera.updateProjectionMatrix();
  }

  // ───────────── budowa sceny ─────────────
  private mat(color: number, rough = 0.55, metal = 0.2) {
    return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
  }
  private box(w: number, d: number, h: number, cx: number, cy: number, cz: number, color: number, rough = 0.6, metal = 0.15) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, d, h), this.mat(color, rough, metal));
    m.position.set(cx, cy, cz);
    m.castShadow = true;
    m.receiveShadow = true;
    return m;
  }
  private cylZ(r: number, z0: number, z1: number, color: number) {
    const g = new THREE.CylinderGeometry(r, r, z1 - z0, 32);
    g.rotateX(Math.PI / 2);
    g.translate(0, 0, (z0 + z1) / 2);
    const m = new THREE.Mesh(g, this.mat(color, 0.55, 0.3));
    m.castShadow = true;
    return m;
  }
  private cylX(r: number, len: number, y: number, z: number, color: number) {
    const g = new THREE.CylinderGeometry(r, r, len, 32);
    g.rotateZ(Math.PI / 2);
    g.translate(0, y, z);
    const m = new THREE.Mesh(g, this.mat(color, 0.55, 0.3));
    m.castShadow = true;
    return m;
  }

  private buildLights() {
    this.scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x1c222b, 1.15));
    const sun = new THREE.DirectionalLight(0xffffff, 2.6);
    sun.position.set(520, -640, 980);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.left = -760;
    sun.shadow.camera.right = 760;
    sun.shadow.camera.top = 760;
    sun.shadow.camera.bottom = -760;
    sun.shadow.camera.near = 200;
    sun.shadow.camera.far = 2600;
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 1.2;
    this.scene.add(sun);
    const fill = new THREE.DirectionalLight(0x9db8ff, 0.55);
    fill.position.set(-700, 800, 400);
    this.scene.add(fill);
  }

  private buildEnvironment() {
    const add = (o: THREE.Object3D) => this.scene.add(o);

    // podłoga
    const floor = new THREE.Mesh(new THREE.CircleGeometry(2600, 64), this.mat(0x0f141b, 0.95, 0));
    floor.position.z = -672;
    floor.receiveShadow = true;
    add(floor);
    const grid = new THREE.GridHelper(4000, 80, 0x1e2733, 0x161d27);
    grid.rotation.x = Math.PI / 2;
    grid.position.z = -671;
    add(grid);

    // stół roboczy: blat, rama i nogi
    const TX = 440;
    const TY = 440;
    add(this.box(TX * 2, TY * 2, 30, 0, 0, -15, 0xc4cad3, 0.8, 0.05));
    add(this.box(TX * 2 + 6, 6, 34, 0, -TY, -15, 0x2b3440)); // krawędzie blatu
    add(this.box(TX * 2 + 6, 6, 34, 0, TY, -15, 0x2b3440));
    add(this.box(6, TY * 2, 34, -TX, 0, -15, 0x2b3440));
    add(this.box(6, TY * 2, 34, TX, 0, -15, 0x2b3440));
    for (const sx of [-1, 1]) {
      for (const sy of [-1, 1]) {
        add(this.box(60, 60, 640, sx * (TX - 50), sy * (TY - 50), -350, 0x2b3440, 0.5, 0.4));
        add(this.box(90, 90, 10, sx * (TX - 50), sy * (TY - 50), -667, 0x1a2029)); // stopki
      }
    }
    add(this.box(TX * 2 - 160, 36, 36, 0, TY - 50, -150, 0x3a4656, 0.5, 0.4));
    add(this.box(TX * 2 - 160, 36, 36, 0, -(TY - 50), -150, 0x3a4656, 0.5, 0.4));
    add(this.box(36, TY * 2 - 160, 36, TX - 50, 0, -150, 0x3a4656, 0.5, 0.4));
    add(this.box(36, TY * 2 - 160, 36, -(TX - 50), 0, -150, 0x3a4656, 0.5, 0.4));

    // siatka otworów montażowych na blacie
    const holes = new THREE.GridHelper(880, 22, 0xb4bcc7, 0xc0c7d1);
    holes.rotation.x = Math.PI / 2;
    holes.position.z = 0.3;
    add(holes);

    // płyta montażowa robota
    add(this.box(260, 260, 10, 0, 0, 5, 0x5b6676, 0.45, 0.6));

    // taśmociągi
    this.buildConveyor(IN_X, IN_START_Y, IN_END_Y, +1);
    this.buildConveyor(OUT_X, OUT_END_Y, IN_END_Y, -1);

    // podajnik (tunel) na początku taśmy wejściowej
    const hy = IN_START_Y + 10;
    add(this.box(6, 60, 60, IN_X - 36, hy, 96, 0x3a4656, 0.5, 0.4));
    add(this.box(6, 60, 60, IN_X + 36, hy, 96, 0x3a4656, 0.5, 0.4));
    add(this.box(78, 60, 6, IN_X, hy, 126, 0x3a4656, 0.5, 0.4));
    add(this.box(78, 5, 12, IN_X, hy + 30, 120, COLORS.link, 0.5, 0.2)); // pasek ostrzegawczy

    // ogranicznik na taśmie wejściowej + bariera fotoelektryczna
    add(this.box(56, 6, 22, IN_X, STOP_Y + BLOCK / 2 + 6, BELT_Z + 11, 0x6b7686, 0.4, 0.6));
    for (const sx of [-1, 1]) {
      add(this.box(8, 8, 40, IN_X + sx * 42, STOP_Y, 56, 0x3a4656));
      const led = new THREE.Mesh(
        new THREE.BoxGeometry(6, 6, 6),
        new THREE.MeshBasicMaterial({ color: sx < 0 ? 0xff4d4d : 0x4de0ff }),
      );
      led.position.set(IN_X + sx * 38, STOP_Y, 80);
      add(led);
    }

    // paleta
    const pal = new THREE.Group();
    pal.position.set(PALLET.x, PALLET.y, 0);
    for (const x of [-56, 0, 56]) pal.add(this.box(16, 140, 6, x, 0, 3, 0x9c7447, 0.9, 0));
    for (const y of [-52, -17, 17, 52]) pal.add(this.box(140, 24, 8, 0, y, 10, 0xb88a5a, 0.9, 0));
    add(pal);

    // pojemnik odbiorczy na końcu taśmy wyjściowej
    const b = BIN;
    add(this.box(84, 60, 4, b.x, b.y, 2, 0x3a4656, 0.6, 0.3));
    add(this.box(84, 4, 44, b.x, b.y - 30, 22, 0x4b586a, 0.6, 0.3));
    add(this.box(84, 4, 44, b.x, b.y + 30, 22, 0x4b586a, 0.6, 0.3));
    add(this.box(4, 60, 44, b.x - 42, b.y, 22, 0x4b586a, 0.6, 0.3));
    add(this.box(4, 60, 44, b.x + 42, b.y, 22, 0x4b586a, 0.6, 0.3));
  }

  private buildConveyor(cx: number, y0: number, y1: number, dir: 1 | -1) {
    const len = y1 - y0;
    const cy = (y0 + y1) / 2;
    const W = 56;
    const g = new THREE.Group();
    // belka nośna: dwa profile aluminiowe, rolki, nogi
    for (const sx of [-1, 1]) {
      g.add(this.box(8, len, 40, cx + sx * (W / 2 + 4), cy, 50, 0xaab3c0, 0.35, 0.8));
      for (const f of [0.08, 0.5, 0.92]) g.add(this.box(12, 12, 32, cx + sx * (W / 2 + 4), y0 + len * f, 16, 0x6b7686));
    }
    for (const y of [y0 + 6, y1 - 6]) {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(12, 12, W, 24), this.mat(0x8b95a3, 0.4, 0.7));
      r.rotation.z = Math.PI / 2;
      r.position.set(cx, y, BELT_Z - 12);
      r.castShadow = true;
      g.add(r);
    }
    // taśma (animowana tekstura)
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#23272f";
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = "#3a414d";
    ctx.fillRect(0, 0, 64, 5);
    ctx.fillStyle = "#1b1e25";
    ctx.fillRect(0, 5, 64, 2);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1, len / 64);
    tex.anisotropy = 4;
    this.belts.push({ tex, speed: dir * (dir > 0 ? V_IN : V_OUT) });
    this.disposables.push(tex);
    const belt = new THREE.Mesh(new THREE.PlaneGeometry(W, len - 12), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.9, metalness: 0 }));
    belt.position.set(cx, cy, BELT_Z - 0.2);
    belt.receiveShadow = true;
    g.add(belt);
    this.scene.add(g);
  }

  private buildRobot() {
    for (let i = 0; i < 8; i++) {
      const g = new THREE.Group();
      g.matrixAutoUpdate = false;
      this.frames.push(g);
      this.scene.add(g);
    }
    const [f0, f1, f2, f3, f4, f5, f6, f7] = this.frames;
    f0.add(this.cylZ(95, 0, 40, COLORS.base));
    f1.add(this.cylZ(70, 40, P.z0 - 45, COLORS.link));
    f1.add(this.box(110, 90, 90, 0, -10, P.z0 - 45, COLORS.link, 0.55, 0.3));
    f2.add(this.cylX(48, 120, 0, 0, COLORS.joint));
    f2.add(this.box(70, 55, P.l2, 0, 0, P.l2 / 2, COLORS.link, 0.55, 0.3));
    f3.add(this.cylX(42, 100, 0, 0, COLORS.joint));
    f3.add(this.box(60, 50, P.l3 - 30, 0, 0, (P.l3 - 30) / 2 + 10, COLORS.link, 0.55, 0.3));
    f4.add(this.cylZ(30, -35, 25, COLORS.wrist));
    f5.add(this.cylX(28, 70, 0, 0, COLORS.joint));
    f6.add(this.cylZ(22, 0, P.d6 - 8, COLORS.wrist));
    f6.add(this.cylZ(30, P.d6 - 22, P.d6 - 8, COLORS.joint));
    // chwytak w układzie TCP: palce kończą się w TCP
    this.fingerL = this.box(8, 14, 52, 0, 0, -26, COLORS.finger, 0.5, 0.3);
    this.fingerR = this.box(8, 14, 52, 0, 0, -26, COLORS.finger, 0.5, 0.3);
    f7.add(this.fingerL, this.fingerR);
    f7.add(this.box(70, 24, 16, 0, 0, -58, COLORS.joint, 0.5, 0.3));
    this.prims = this.frames.flatMap((f) => [...f.children]);
  }

  /**
   * Podmienia proste bryły na zredukowane siatki modelu CAD z symulatora (public/models/arm).
   * Siatki są we wspólnym układzie świata w pozie domowej, więc każdą przypinamy do ramki członu
   * macierzą odwrotną do ramki w pozie domowej (tak samo jak w aplikacji).
   */
  private async loadModels() {
    const CREAM = 0xeeeae2;
    const BLACK = 0x1b1d21;
    const parts = [
      { file: "axis1", frame: 0, color: 0x0e0f12 },
      { file: "axis2", frame: 1, color: CREAM },
      { file: "axis3", frame: 2, color: CREAM },
      { file: "axis4", frame: 3, color: CREAM },
      { file: "axis5", frame: 4, color: CREAM },
      { file: "axis6", frame: 5, color: CREAM },
      { file: "chwytak", frame: 6, color: BLACK, spin: Math.PI },
      { file: "jaw1", frame: 6, color: BLACK, spin: Math.PI, jaw: +1 },
      { file: "jaw2", frame: 6, color: BLACK, spin: Math.PI, jaw: -1 },
    ];
    try {
      const loader = new STLLoader();
      const geos = await Promise.all(parts.map((pt) => loader.loadAsync(`/models/arm/${pt.file}.stl`)));
      if (this.disposed) return;
      const home = fkFrames(HOME_JOINTS, P);
      parts.forEach((pt, i) => {
        const h = home[pt.frame];
        const Mh = new THREE.Matrix4().set(
          h.R[0][0], h.R[0][1], h.R[0][2], h.p[0],
          h.R[1][0], h.R[1][1], h.R[1][2], h.p[1],
          h.R[2][0], h.R[2][1], h.R[2][2], h.p[2],
          0, 0, 0, 1,
        );
        const geo = toCreasedNormals(geos[i], 0.6);
        const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: pt.color, roughness: pt.file === "axis1" ? 0.6 : 0.42, metalness: 0.05 }));
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.matrixAutoUpdate = false;
        mesh.matrix.copy(Mh.invert());
        if (pt.spin) mesh.matrix.premultiply(new THREE.Matrix4().makeRotationZ(pt.spin));
        this.frames[pt.frame].add(mesh);
        if (pt.jaw) this.jaws.push({ mesh, base: mesh.matrix.clone(), dir: pt.jaw });
      });
      this.applyPose();
    } catch (e) {
      console.warn("Nie wczytano siatek modelu CAD, pokazuję proste bryły", e);
      this.prims.forEach((o) => {
        o.visible = true;
      });
    }
  }

  private applyPose() {
    const F = fkFrames(this.q, P);
    F.forEach((f, i) => {
      const R = f.R;
      this.frames[i].matrix.set(
        R[0][0], R[0][1], R[0][2], f.p[0],
        R[1][0], R[1][1], R[1][2], f.p[1],
        R[2][0], R[2][1], R[2][2], f.p[2],
        0, 0, 0, 1,
      );
      this.frames[i].matrixWorldNeedsUpdate = true;
    });
    this.fingerL.position.x = -(this.gap / 2 + 4);
    this.fingerR.position.x = this.gap / 2 + 4;
    const stroke = Math.max(0, Math.min(JAW_STROKE, (GRIP_OPEN - this.gap) / 2));
    for (const j of this.jaws) {
      j.mesh.matrix.copy(j.base).multiply(new THREE.Matrix4().makeTranslation(j.dir * stroke, 0, 0));
      j.mesh.matrixWorldNeedsUpdate = true;
    }
  }

  // ───────────── klocki ─────────────
  private spawnBlock() {
    const mesh = new THREE.Mesh(this.blockGeo, this.mat(BLOCK_COLORS[this.spawned % BLOCK_COLORS.length], 0.45, 0.05));
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.position.set(IN_X, IN_START_Y + 30, BELT_Z + BLOCK / 2);
    this.scene.add(mesh);
    this.spawned++;
    const b: Block = { mesh, state: "in", vy: 0, vz: 0, spin: 0 };
    this.blocks.push(b);
    return b;
  }

  private stopBlock(): Block | null {
    return this.blocks.find((b) => b.state === "in" && b.mesh.position.y >= STOP_Y - 0.01) ?? null;
  }

  private attach(b: Block) {
    this.held = b;
    b.state = "held";
    this.frames[7].add(b.mesh);
    b.mesh.position.set(0, 0, -(BLOCK / 2 - GZ));
    b.mesh.quaternion.identity();
  }

  private release(to: { x: number; y: number; z: number }, state: BlockState) {
    const b = this.held;
    if (!b) return null;
    this.scene.add(b.mesh);
    b.mesh.position.set(to.x, to.y, to.z);
    b.mesh.quaternion.identity();
    b.state = state;
    this.held = null;
    return b;
  }

  private updateBlocks(dt: number) {
    for (const b of this.blocks) {
      const p = b.mesh.position;
      if (b.state === "in") {
        p.y = Math.min(STOP_Y, p.y + V_IN * dt);
      } else if (b.state === "out") {
        p.y -= V_OUT * dt;
        if (p.y < OUT_END_Y + 4) {
          b.state = "fall";
          b.vy = -V_OUT;
          b.vz = 0;
          b.spin = 3 + Math.random() * 3;
        }
      } else if (b.state === "fall") {
        b.vz -= 9800 * dt;
        p.y += b.vy * dt;
        p.z += b.vz * dt;
        b.mesh.rotation.x += b.spin * dt;
        const floorZ = BIN.floor + BLOCK / 2;
        if (p.z <= floorZ) {
          p.z = floorZ + Math.random() * 3;
          p.x = BIN.x + (Math.random() - 0.5) * 24;
          p.y = BIN.y + (Math.random() - 0.5) * 16;
          b.mesh.rotation.set(0, 0, (Math.random() - 0.5) * 0.8);
          b.state = "bin";
        }
      }
    }
    // opróżnianie pojemnika: zostaje najwyżej 6 ostatnich klocków
    const binned = this.blocks.filter((b) => b.state === "bin");
    while (binned.length > 6) {
      const old = binned.shift()!;
      this.scene.remove(old.mesh);
      (old.mesh.material as THREE.Material).dispose();
      this.blocks.splice(this.blocks.indexOf(old), 1);
    }
  }

  // ───────────── program robota ─────────────
  private *program(): Generator<Action> {
    const hover = (x: number, y: number): V3 => [x, y, HOVER_Z];
    const tip = (x: number, y: number, bottom: number): V3 => [x, y, bottom + GZ];
    yield { t: "grip", open: true };
    for (;;) {
      // ── paletyzacja: taśma → paleta ──
      this.mode = "load";
      yield { t: "do", fn: () => void this.spawnBlock() };
      for (let i = 0; i < COUNT; i++) {
        this.n = i + 1;
        yield { t: "until", cond: () => this.stopBlock() !== null };
        yield { t: "ptp", to: hover(IN_X, STOP_Y) };
        yield { t: "lin", to: tip(IN_X, STOP_Y, BELT_Z) };
        yield { t: "grip", open: false };
        yield {
          t: "do",
          fn: () => {
            const b = this.stopBlock();
            if (b) this.attach(b);
            if (i < COUNT - 1) this.spawnBlock();
          },
        };
        yield { t: "lin", to: hover(IN_X, STOP_Y) };
        const s = slotPos(i);
        yield { t: "ptp", to: hover(s.x, s.y) };
        yield { t: "lin", to: tip(s.x, s.y, s.bottom) };
        yield { t: "grip", open: true };
        yield {
          t: "do",
          fn: () => {
            const b = this.release({ x: s.x, y: s.y, z: s.bottom + BLOCK / 2 }, "pallet");
            if (b) this.palletBlocks[i] = b;
          },
        };
        yield { t: "lin", to: hover(s.x, s.y) };
      }
      // ── rozładunek: paleta → taśma wyjściowa → pojemnik ──
      this.mode = "unload";
      for (let i = COUNT - 1; i >= 0; i--) {
        this.n = COUNT - i;
        const s = slotPos(i);
        yield { t: "ptp", to: hover(s.x, s.y) };
        yield { t: "lin", to: tip(s.x, s.y, s.bottom) };
        yield { t: "grip", open: false };
        yield {
          t: "do",
          fn: () => {
            const b = this.palletBlocks[i];
            if (b) {
              this.palletBlocks[i] = null;
              this.attach(b);
            }
          },
        };
        yield { t: "lin", to: hover(s.x, s.y) };
        yield { t: "ptp", to: hover(OUT_X, OUT_Y) };
        yield { t: "lin", to: tip(OUT_X, OUT_Y, BELT_Z) };
        yield { t: "grip", open: true };
        yield { t: "do", fn: () => void this.release({ x: OUT_X, y: OUT_Y, z: BELT_Z + BLOCK / 2 }, "out") };
        yield { t: "lin", to: hover(OUT_X, OUT_Y) };
      }
      this.cycles++;
      yield { t: "ptp", to: hover(0, 120) };
    }
  }

  private startAction(a: Action) {
    const s = this.seg;
    s.t = 0;
    if (a.t === "ptp") {
      s.q0 = this.q.slice();
      s.q1 = solveIk({ p: a.to, R: TOOL_R }, s.q0, P) ?? s.q0;
      const d = Math.max(...s.q0.map((v, i) => Math.abs(s.q1[i] - v)));
      s.dur = 0.3 + d / 110;
    } else if (a.t === "lin") {
      s.p0 = fk(this.q, P).p as V3;
      s.p1 = a.to;
      const dist = Math.hypot(s.p1[0] - s.p0[0], s.p1[1] - s.p0[1], s.p1[2] - s.p0[2]);
      s.dur = 0.12 + dist / 260;
    } else if (a.t === "grip") {
      this.gapTarget = a.open ? GRIP_OPEN : BLOCK;
    } else if (a.t === "do") {
      a.fn();
    }
  }

  /** Zwraca true, gdy akcja zakończona. */
  private tickAction(a: Action, dt: number): boolean {
    const s = this.seg;
    switch (a.t) {
      case "ptp": {
        s.t = Math.min(1, s.t + dt / s.dur);
        const e = ease(s.t);
        this.q = s.q0.map((v, i) => v + (s.q1[i] - v) * e);
        return s.t >= 1;
      }
      case "lin": {
        s.t = Math.min(1, s.t + dt / s.dur);
        const e = ease(s.t);
        const p: V3 = [
          s.p0[0] + (s.p1[0] - s.p0[0]) * e,
          s.p0[1] + (s.p1[1] - s.p0[1]) * e,
          s.p0[2] + (s.p1[2] - s.p0[2]) * e,
        ];
        this.q = solveIk({ p, R: TOOL_R }, this.q, P) ?? this.q;
        return s.t >= 1;
      }
      case "grip": {
        const step = GRIP_SPEED * dt;
        const d = this.gapTarget - this.gap;
        this.gap += Math.sign(d) * Math.min(Math.abs(d), step);
        return Math.abs(this.gapTarget - this.gap) < 0.01;
      }
      case "until":
        return a.cond();
      case "do":
        return true;
    }
  }

  private advance(dt: number) {
    let guard = 0;
    for (;;) {
      if (!this.cur) {
        const next = this.gen.next();
        if (next.done) return;
        this.cur = next.value;
        this.startAction(this.cur);
      }
      if (!this.tickAction(this.cur, dt)) return;
      this.cur = null;
      dt = 0; // nadmiar czasu pomijamy; kolejne akcje startują w tej samej klatce tylko jeśli są natychmiastowe
      if (++guard > 12) return;
    }
  }

  private simulate(dt: number) {
    this.advance(dt);
    this.updateBlocks(dt);
    for (const b of this.belts) b.tex.offset.y -= (b.speed * dt) / 64;
    this.applyPose();
  }

  /** Tylko do testów: natychmiast ustawia widok. */
  debugView(name: ViewName) {
    const v = VIEWS[name];
    this.camera.position.set(...v.pos);
    this.controls.target.set(...v.target);
    this.controls.update();
  }

  /** Tylko do testów w trybie deweloperskim: przewija symulację o `seconds` i rysuje klatkę. */
  debugAdvance(seconds: number) {
    for (let t = 0; t < seconds; t += 1 / 60) this.simulate(1 / 60);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  // ───────────── pętla ─────────────
  private loop() {
    this.raf = requestAnimationFrame(this.loop);
    const now = performance.now();
    const raw = Math.min(0.05, (now - this.last) / 1000);
    this.last = now;
    if (!this.visible || document.hidden) return;

    if (this.playing) this.simulate(raw * this.speed);

    if (this.tween) {
      const tw = this.tween;
      tw.t = Math.min(1, tw.t + raw / 0.9);
      const e = ease(tw.t);
      this.camera.position.lerpVectors(tw.fromP, tw.toP, e);
      this.controls.target.lerpVectors(tw.fromT, tw.toT, e);
      if (tw.t >= 1) {
        this.tween = null;
        this.controls.autoRotate = false;
      }
    }

    this.controls.update();
    this.renderer.render(this.scene, this.camera);

    if (now - this.lastStatus > 120) {
      this.lastStatus = now;
      this.onStatus({
        mode: this.mode,
        n: this.n,
        total: COUNT,
        q: this.q,
        grip: this.gap > BLOCK + 2 ? "otwarty" : "zamknięty",
        cycles: this.cycles,
      });
    }
  }
}
