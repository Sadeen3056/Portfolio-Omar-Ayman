import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export type PieceKind = "pawn" | "knight" | "bishop" | "rook" | "queen" | "king";
const CYAN = new THREE.Color("#38d9f5");

/** Smooth a list of [radius, height] control points (Catmull-Rom). */
const smooth = (pts: [number, number][], n = 40) => new THREE.SplineCurve(pts.map((p) => new THREE.Vector2(p[0], p[1]))).getPoints(n);
const BASE: [number, number][] = [[0, 0], [0.64, 0], [0.66, 0.04], [0.64, 0.1], [0.56, 0.15], [0.52, 0.2]];
const BEAD: [number, number][] = [[0.56, 0.23], [0.6, 0.28], [0.54, 0.33], [0.42, 0.37]];

function latheMesh(profile: THREE.Vector2[], mat: THREE.Material) {
  const g = new THREE.LatheGeometry(profile, 96); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m;
}
const ball = (r: number, y: number, mat: THREE.Material, x = 0, z = 0) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), mat); m.position.set(x, y, z); m.castShadow = true; return m;
};

export function ivory() {
  return new THREE.MeshPhysicalMaterial({ color: "#efe5cc", roughness: 0.34, metalness: 0.02, clearcoat: 0.55, clearcoatRoughness: 0.25, sheen: 0.4, sheenColor: new THREE.Color("#fff3d6"), emissive: CYAN.clone(), emissiveIntensity: 0 });
}

/** Builds a realistic chess piece (≈1 unit per square; origin at the centre of its base). */
export function makePiece(kind: PieceKind): THREE.Group {
  const g = new THREE.Group();
  const mat = ivory();
  const dark = new THREE.MeshStandardMaterial({ color: "#2a2018", roughness: 0.5 });
  const add = (m: THREE.Object3D) => g.add(m);
  const body = (pts: [number, number][], top: number) => {
    const prof = [...smooth(BASE, 20), ...smooth([...BEAD, ...pts], 60), new THREE.Vector2(0, top)];
    add(latheMesh(prof, mat));
  };

  if (kind === "pawn") {
    body([[0.34, 0.5], [0.24, 0.8], [0.2, 0.98], [0.32, 1.04], [0.36, 1.08], [0.3, 1.12], [0.18, 1.16]], 1.16);
    add(ball(0.31, 1.4, mat));
  }
  if (kind === "rook") {
    body([[0.36, 0.55], [0.31, 1.1], [0.32, 1.34], [0.47, 1.44], [0.47, 1.62], [0.48, 1.8]], 1.8);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.28, 0.16), mat);
      b.position.set(Math.cos(a) * 0.4, 1.94, Math.sin(a) * 0.4); b.rotation.y = -a + Math.PI / 2; b.castShadow = true; add(b);
    }
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.04, 48), dark); top.position.y = 1.8; add(top);
  }
  if (kind === "bishop") {
    body([[0.3, 0.6], [0.21, 1.2], [0.22, 1.36], [0.34, 1.44], [0.36, 1.5], [0.26, 1.56]], 1.56);
    // mitre: an egg-shaped head with a diagonal groove that hugs its surface (nothing pokes out)
    const mitre = new THREE.Group(); mitre.position.y = 1.98; mitre.scale.set(1, 1.4, 1);
    mitre.add(ball(0.36, 0, mat));
    add(mitre);
    add(ball(0.1, 2.5, mat));
  }
  if (kind === "queen" || kind === "king") {
    const q = kind === "queen";
    body([[0.32, 0.6], [0.21, 1.4], [0.23, 1.58], [0.38, 1.68], [0.42, 1.76], [0.3, 1.84], [0.34, 2.12], [0.48, q ? 2.4 : 2.34], [0.5, q ? 2.45 : 2.4], [0.44, q ? 2.49 : 2.44]], q ? 2.49 : 2.44);
    if (q) {
      for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; add(ball(0.065, 2.52, mat, Math.cos(a) * 0.45, Math.sin(a) * 0.45)); }
      add(ball(0.13, 2.66, mat));
    } else {
      const v = new THREE.Mesh(new RoundedBox(0.13, 0.58, 0.13), mat); v.position.y = 2.82; v.castShadow = true; add(v);
      const h = new THREE.Mesh(new RoundedBox(0.4, 0.13, 0.13), mat); h.position.y = 2.9; h.castShadow = true; add(h);
    }
  }
  if (kind === "knight") {
    add(latheMesh([...smooth(BASE, 20), ...smooth([...BEAD, [0.5, 0.42], [0.48, 0.46]], 24), new THREE.Vector2(0, 0.46)], mat));
    const s = new THREE.Shape();
    s.moveTo(-0.46, 0.4);
    s.bezierCurveTo(-0.62, 0.95, -0.52, 1.35, -0.22, 1.66);
    s.lineTo(-0.14, 1.92); s.lineTo(0.02, 1.7); s.lineTo(0.12, 1.88);
    s.bezierCurveTo(0.34, 1.74, 0.66, 1.52, 0.86, 1.2);
    s.bezierCurveTo(0.95, 1.1, 0.92, 0.96, 0.8, 0.92);
    s.bezierCurveTo(0.62, 0.9, 0.46, 1.0, 0.33, 1.02);
    s.bezierCurveTo(0.2, 0.95, 0.34, 0.72, 0.5, 0.58);
    s.bezierCurveTo(0.62, 0.48, 0.56, 0.44, 0.5, 0.4);
    s.lineTo(-0.46, 0.4);
    const geo = new THREE.ExtrudeGeometry(s, { depth: 0.34, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.1, bevelSegments: 8, curveSegments: 40 });
    geo.translate(0, 0, -0.17); geo.computeVertexNormals();
    const head = new THREE.Mesh(geo, mat); head.castShadow = true; head.receiveShadow = true; add(head);
    for (const z of [-0.3, 0.3]) add(ball(0.045, 1.42, dark, 0.3, z));
    const nostril = ball(0.03, 1.08, dark, 0.84, 0.28); add(nostril); add(ball(0.03, 1.08, dark, 0.84, -0.28));
    // mane: a ridge of small beads along the back of the neck
    for (let i = 0; i < 7; i++) { const t = i / 6; add(ball(0.07, 0.6 + t * 1.1, mat, -0.52 + t * 0.34 - Math.sin(t * Math.PI) * 0.08, 0)); }
  }
  g.userData.mat = mat;
  g.traverse((o) => { if ((o as THREE.Mesh).isMesh && !((o as THREE.Mesh).material === dark)) (o as THREE.Mesh).material = (o as THREE.Mesh).material === mat ? mat : (o as THREE.Mesh).material; });
  return g;
}

class RoundedBox extends THREE.BoxGeometry {
  constructor(w: number, h: number, d: number) { super(w, h, d, 2, 2, 2); }
}

export interface Stage {
  scene: THREE.Scene; camera: THREE.PerspectiveCamera; renderer: THREE.WebGLRenderer; boardW: number;
  squares: THREE.Mesh[]; sq: number; dispose: () => void; lights: { key: THREE.DirectionalLight; rim: THREE.PointLight };
}

/** Renderer, lights, environment and a glossy board `cols` squares wide. */
export function makeStage(canvasParent: HTMLElement, cols: number, rows = 3): Stage {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.cssText = "width:100%;height:100%;display:block;touch-action:pan-y";
  canvasParent.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = env; scene.environmentIntensity = 0.75;

  const key = new THREE.DirectionalLight(0xfff1d6, 2.4);
  key.position.set(-4, 9, 6); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 5; key.shadow.bias = -0.0004;
  Object.assign(key.shadow.camera, { left: -14, right: 14, top: 8, bottom: -8, near: 1, far: 30 });
  scene.add(key);
  const rim = new THREE.PointLight(0x38d9f5, 9, 30); rim.position.set(6, 5, -7); scene.add(rim);

  const sq = 1.5;
  const squares: THREE.Mesh[] = [];
  const darkM = new THREE.MeshPhysicalMaterial({ color: "#141414", roughness: 0.18, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.08 });
  const lightM = new THREE.MeshPhysicalMaterial({ color: "#8c8068", roughness: 0.3, metalness: 0.05, clearcoat: 0.8, clearcoatRoughness: 0.15 });
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(sq, 0.2, sq), (c + r) % 2 === 0 ? darkM : lightM);
    m.position.set((c - (cols - 1) / 2) * sq, -0.1, (r - (rows - 1) / 2) * sq); m.receiveShadow = true; scene.add(m); squares.push(m);
  }
  const bw = cols * sq + 0.5, bd = rows * sq + 0.5;
  const frame = new THREE.Mesh(new THREE.BoxGeometry(bw, 0.34, bd), new THREE.MeshPhysicalMaterial({ color: "#2a190f", roughness: 0.4, clearcoat: 0.6 }));
  frame.position.y = -0.2; frame.receiveShadow = true; scene.add(frame);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.ShadowMaterial({ opacity: 0.45 }));
  ground.rotation.x = -Math.PI / 2; ground.position.y = -0.38; ground.receiveShadow = true; scene.add(ground);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  return {
    scene, camera, renderer, boardW: bw, squares, sq, lights: { key, rim },
    dispose: () => { renderer.dispose(); env.dispose(); renderer.domElement.remove(); scene.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); } }); },
  };
}
