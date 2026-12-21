import { useEffect, useRef } from "react";
import * as THREE from "three";
import { makePiece, makeStage, type PieceKind } from "../../lib/chess3d";

interface Props {
  kinds: PieceKind[];
  active: number;
  labels?: string[];
  className?: string;
}

const BASE_ROT: Record<PieceKind, number> = { knight: -0.55, pawn: 0, bishop: 0.3, rook: 0.2, queen: 0, king: 0 };

/** Real-time 3D chess scene: one piece hops from square to square as `active` changes. */
export default function ChessCanvas({ kinds, active, labels, className = "" }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const labelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const state = useRef({ active });
  state.current.active = active;
  const key = kinds.join(",");

  useEffect(() => {
    const el = host.current; if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const N = kinds.length;
    const st = makeStage(el, N, 3);
    const { scene, camera, renderer, sq } = st;
    const xAt = (col: number) => (col - (N - 1) / 2) * sq;

    // one piece per step, all standing on the centre row; only the current one is visible
    const a0 = Math.min(N - 1, Math.max(0, state.current.active));
    const pieces: THREE.Group[] = kinds.map((k, i) => {
      const p = makePiece(k);
      p.position.set(xAt(a0), 0, 0);
      p.rotation.y = BASE_ROT[k]; Object.assign(p.userData, { base: BASE_ROT[k] });
      p.visible = i === a0; scene.add(p); return p;
    });
    // a glowing ring marks every square the piece will land on (same row as the piece)
    const rings: THREE.Mesh[] = kinds.map((_, i) => {
      const r = new THREE.Mesh(new THREE.RingGeometry(0.52, 0.66, 64), new THREE.MeshBasicMaterial({ color: "#38d9f5", transparent: true, opacity: 0.25, side: THREE.DoubleSide }));
      r.rotation.x = -Math.PI / 2; r.position.set(xAt(i), 0.012, 0); scene.add(r); return r;
    });

    const resize = () => {
      const w = Math.max(1, el.clientWidth), h = Math.max(1, el.clientHeight);
      renderer.setSize(w, h, false); camera.aspect = w / h;
      const t = Math.tan((camera.fov * Math.PI) / 360);
      // fit the whole board across, and the tallest piece (king) plus its hop vertically
      const d = Math.max((st.boardW / 2) * 1.04 / (t * camera.aspect), 3.05 / t);
      const lift = 0.3;
      camera.position.set(0, Math.sin(lift) * d + 1.1, Math.cos(lift) * d);
      camera.lookAt(0, 1.25, 0); camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(el);

    // pointer parallax
    const ndc = new THREE.Vector2(); let ptr = false;
    const onMove = (e: PointerEvent) => { const r = renderer.domElement.getBoundingClientRect(); ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, 0); ptr = true; };
    const onLeave = () => { ptr = false; };
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerleave", onLeave);

    // loop (paused while off-screen)
    let raf = 0, last = performance.now(), t = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 }); io.observe(el);
    const walker = { x: xAt(a0), from: xAt(a0), to: xAt(a0), prog: 1, shown: a0, bump: 0 };
    let lastActive = state.current.active;
    const v = new THREE.Vector3();
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible) { last = now; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now; t += dt;
      const ease = (r: number) => (reduced ? 1 : 1 - Math.exp(-dt * r));
      const a = state.current.active;
      if (a !== lastActive) { walker.from = walker.x; walker.to = xAt(a); walker.prog = 0; lastActive = a; }
      if (walker.prog < 1) walker.prog = Math.min(1, walker.prog + dt / (reduced ? 0.01 : 0.85));
      const e = walker.prog < 0.5 ? 2 * walker.prog * walker.prog : 1 - Math.pow(-2 * walker.prog + 2, 2) / 2;
      walker.x = walker.from + (walker.to - walker.from) * e;
      if (walker.prog > 0.45 && walker.shown !== a) { pieces[walker.shown].visible = false; pieces[a].visible = true; walker.shown = a; walker.bump = 1; }
      walker.bump = Math.max(0, walker.bump - dt * 2.2);
      const p = pieces[walker.shown];
      p.position.x = walker.x; p.position.y = Math.sin(walker.prog * Math.PI) * 0.7 * (walker.prog < 1 ? 1 : 0);
      p.scale.setScalar(1 + walker.bump * 0.1);
      p.rotation.y = p.userData.base + (reduced ? 0 : Math.sin(t * 0.6) * 0.25);
      (p.userData.mat as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.12 + walker.bump * 0.3;
      rings.forEach((r, i) => { const m = r.material as THREE.MeshBasicMaterial; m.opacity += ((i === a ? 0.95 : i < a ? 0.5 : 0.2) - m.opacity) * ease(8); });
      if (ptr && !reduced) camera.position.x += ((ndc.x * 0.6) - camera.position.x) * ease(2);
      else if (!reduced) camera.position.x += (0 - camera.position.x) * ease(1.5);
      camera.lookAt(0, 1.25, 0);
      renderer.render(scene, camera);
      // HTML labels sit just in front of their square
      const rect = renderer.domElement.getBoundingClientRect();
      labelRefs.current.forEach((lab, i) => {
        if (!lab) return;
        v.set(xAt(i), -0.4, sq * 1.2).project(camera);
        lab.style.transform = `translate(-50%, 0) translate(${((v.x + 1) / 2) * rect.width}px, ${((1 - v.y) / 2) * rect.height}px)`;
      });
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      renderer.domElement.removeEventListener("pointermove", onMove); renderer.domElement.removeEventListener("pointerleave", onLeave);
      st.dispose();
    };
  }, [key]);

  return (
    <div className={`relative ${className}`}>
      <div ref={host} className="absolute inset-0" />
      {labels?.map((l, i) => (
        <div key={l} ref={(n) => { labelRefs.current[i] = n; }} className="pointer-events-none absolute left-0 top-0 hidden whitespace-nowrap text-center sm:block" style={{ willChange: "transform" }}>
          <span className={`rounded-full px-3 py-1 text-xs tracking-wide transition-colors ${active === i ? "bg-tech text-night" : "bg-black/40 text-paper/70 backdrop-blur"}`}>{l}</span>
        </div>
      ))}
    </div>
  );
}
