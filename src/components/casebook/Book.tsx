import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import Spread from "./art";
import { BH, BW, place, unproject } from "./math";
import { BannerArt, BinderArt, CardArt, MagnifierArt, NoteArt, NoteCardArt, ObjectArt, PinArt, PolaroidArt, TabArt } from "./items";
import { casebook } from "../../data/siteData";
import { useLang } from "../../i18n";

export interface BookHandle { go: (dir: 1 | -1) => void; cur: () => number }
interface Props { active: boolean; stacked: boolean; reduced: boolean; onTurn: (to: number) => void }

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const frames = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));
const A = (el: Element | null | undefined, kf: Keyframe[], o: KeyframeAnimationOptions) => {
  if (!el) return Promise.resolve();
  return (el as HTMLElement).animate(kf, o).finished.then(() => undefined, () => undefined);
};

const SC = 182 / 275, RING_X = 137 * SC, RING_Y = 138 * SC, LENS_R = 101 * SC, ZOOM = 1.65, LENS_Z = 44;
const REST_STAGE: [number, number] = [435, 275]; // design-frame point (835,335) → stage coords
const REST_ROT = -23;

type Pages = { left: number; right: number; front: number; back: number; leaf: boolean };

/** Item wrapper: placed by its centre, corrected for depth so it sits over the same page spot. */
function It({ x, y, w, aspect, r = 0, z, cls = "", sh = true, label, children, hidden }: {
  x: number; y: number; w: number; aspect: number; r?: number; z: number; cls?: string; sh?: boolean; label?: string; children: React.ReactNode; hidden?: boolean;
}) {
  const [u, v] = place(x, y, z);
  const h = w / aspect;
  return (
    <div
      className={`cb-item p3 ${cls}`} role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}
      style={{ position: "absolute", left: u - w / 2, top: v - h / 2, width: w, height: h, transform: `translateZ(${z}px) rotate(${r}deg)`, visibility: hidden ? "hidden" : undefined }}
    >
      <div data-sprite className={`cb-sprite p3 ${sh ? "cb-sh" : ""}`} style={{ width: "100%", height: "100%" }}>{children}</div>
    </div>
  );
}

const Half = ({ ch, side, dim }: { ch: number; side: "l" | "r"; dim?: boolean }) => (
  <div style={{ position: "absolute", left: side === "l" ? 0 : 450, top: 0, width: 450, height: BH, overflow: "hidden", backfaceVisibility: "hidden" }}>
    <div style={{ marginLeft: side === "l" ? 0 : -450 }}><Spread ch={ch} ink={false} /></div>
    <div style={{ position: "absolute", inset: 0, background: "#000", opacity: dim ? 0.38 : 0, transition: "opacity .45s", pointerEvents: "none" }} />
  </div>
);

const Book = forwardRef<BookHandle, Props>(function Book({ active, stacked, reduced, onTurn }, ref) {
  const { tr, lang } = useLang();
  const stageRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const leafRef = useRef<HTMLDivElement>(null);
  const coverRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const slabsRef = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const magRef = useRef<HTMLDivElement>(null);
  const lensRef = useRef<HTMLDivElement>(null);
  const lensInner = useRef<HTMLDivElement>(null);
  const bannerRef = useRef<HTMLDivElement>(null);

  const [pages, setPages] = useState<Pages>({ left: 0, right: 0, front: 0, back: 0, leaf: false });
  const [shown, setShown] = useState(reduced ? 0 : -1);   // which case layer is visible
  const [ink, setInk] = useState(0);
  const [banner, setBanner] = useState(casebook[0].banner);
  const [phase, setPhase] = useState<"hidden" | "closed" | "open">(reduced ? "open" : "hidden");
  const [leftOn, setLeftOn] = useState(reduced);
  const [curState, setCurState] = useState(0);
  const [dimSide, setDimSide] = useState<"l" | "r" | null>(null);

  const S = useRef({ cur: 0, busy: false, last: 0, pending: 0 as 0 | 1 | -1, timer: 0, lensActive: reduced, intro: false,
    tilt: { x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0 }, lens: { u: 0, v: 0, r: REST_ROT, vu: 0, vv: 0, vr: 0, tu: 0, tv: 0, tr: REST_ROT }, leaveAt: 0, inside: false, ptr: null as null | { x: number; y: number } });

  const restPoint = () => unproject(REST_STAGE[0], REST_STAGE[1], LENS_Z, 0, 0);
  useEffect(() => { const [u, v] = restPoint(); const L = S.current.lens; L.u = L.tu = u; L.v = L.tv = v; }, []);

  /* ---------- sequences ---------- */
  const itemsIn = useCallback(async (layer: HTMLElement | null, fast = false) => {
    if (!layer) return;
    const sprites = Array.from(layer.querySelectorAll<HTMLElement>("[data-sprite]:not([data-pin])"));
    const pins = Array.from(layer.querySelectorAll<HTMLElement>("[data-pin]"));
    const path = layer.querySelector<SVGPathElement>("[data-string]");
    const len = path?.getTotalLength() ?? 0;
    if (path) { path.style.strokeDasharray = String(len); path.style.strokeDashoffset = String(len); }
    if (fast) { if (path) { path.style.strokeDashoffset = "0"; } return; }
    sprites.forEach((el, i) => {
      const obj = el.closest(".cb-object");
      A(el, obj
        ? [{ transform: "translateZ(120px) scale(1.1)", opacity: 0 }, { offset: 0.6, transform: "translateZ(30px) scale(1.04)", opacity: 1 }, { transform: "none", opacity: 1 }]
        : [{ transform: "translateZ(150px) translateY(-24px) rotate(5deg) scale(1.06)", opacity: 0 }, { offset: 0.72, transform: "translateZ(-4px) scale(.99)", opacity: 1 }, { transform: "none", opacity: 1 }],
        { duration: obj ? 900 : 640, delay: i * 110, easing: "cubic-bezier(.2,.7,.25,1)", fill: "backwards" });
    });
    pins.forEach((el, i) => A(el, [{ transform: "translateZ(60px) scale(1.6)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, delay: 380 + i * 120, easing: "cubic-bezier(.3,1.5,.5,1)", fill: "backwards" }));
    if (path) {
      const a = path.animate([{ strokeDashoffset: len }, { strokeDashoffset: 0 }], { duration: 900, delay: 420 + 120 * pins.length, easing: "cubic-bezier(.45,0,.2,1)", fill: "both" });
      a.finished.then(() => { path.style.strokeDashoffset = "0"; a.cancel(); }, () => undefined);
    }
  }, []);

  const itemsOut = useCallback(async (layer: HTMLElement | null) => {
    if (!layer) return;
    const sprites = Array.from(layer.querySelectorAll<HTMLElement>("[data-sprite]")).reverse();
    sprites.forEach((el, i) => A(el, [{ transform: "none", opacity: 1 }, { transform: "translateZ(90px) translateY(-30px) rotate(-4deg)", opacity: 0 }], { duration: 300, delay: i * 22, easing: "cubic-bezier(.5,0,.8,.4)", fill: "forwards" }));
    const s = layer.querySelector("[data-string]");
    if (s) A(s, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: "forwards" });
    await wait(260);
  }, []);

  const go = useCallback(async (dir: 1 | -1) => {
    const st = S.current;
    const from = st.cur, to = from + dir;
    if (st.busy || to < 0 || to >= casebook.length || !st.lensActive) return;
    st.busy = true; st.last = performance.now(); st.cur = to; setCurState(to); onTurn(to);
    // banner swap
    if (bannerRef.current) { bannerRef.current.style.opacity = "0"; bannerRef.current.style.filter = "blur(6px)"; }
    setTimeout(() => { setBanner(casebook[to].banner); if (bannerRef.current) { bannerRef.current.style.opacity = "1"; bannerRef.current.style.filter = "none"; } }, reduced ? 0 : 380);

    if (reduced) {
      setPages({ left: to, right: to, front: to, back: to, leaf: false }); setInk(to); setShown(to);
      itemsIn(layerRefs.current[to], true); st.busy = false; return;
    }
    // 1 · items out
    await itemsOut(layerRefs.current[from]);
    // 2 · page turn
    setPages(dir === 1 ? { left: from, right: to, front: from, back: to, leaf: true } : { left: to, right: from, front: to, back: from, leaf: true });
    setDimSide(dir === 1 ? "r" : "l");
    await frames();
    setShown(-1);
    const leaf = leafRef.current;
    const kf: Keyframe[] = dir === 1
      ? [{ transform: "translateZ(1px) rotateY(0deg)" }, { transform: "translateZ(30px) rotateY(-90deg)", offset: 0.5 }, { transform: "translateZ(1px) rotateY(-180deg)" }]
      : [{ transform: "translateZ(1px) rotateY(-180deg)" }, { transform: "translateZ(30px) rotateY(-90deg)", offset: 0.5 }, { transform: "translateZ(1px) rotateY(0deg)" }];
    leaf?.querySelectorAll<HTMLElement>("[data-shade]").forEach((f) => A(f, [{ opacity: 0 }, { opacity: 0.2, offset: 0.5 }, { opacity: 0 }], { duration: 950 }));
    setTimeout(() => setInk(to), 470);
    await A(leaf, kf, { duration: 950, easing: "cubic-bezier(.55,.05,.35,1)", fill: "forwards" });
    setPages({ left: to, right: to, front: to, back: to, leaf: false }); setDimSide(null);
    // 3 · items in
    setShown(to);
    await frames();
    itemsIn(layerRefs.current[to]);
    await wait(500 + 900);
    st.busy = false;
  }, [itemsIn, itemsOut, onTurn, reduced]);

  const request = useCallback((dir: 1 | -1) => {
    const st = S.current;
    st.pending = dir;
    const attempt = () => {
      clearTimeout(st.timer);
      if (!st.pending) return;
      const wantTo = st.cur + st.pending;
      if (wantTo < 0 || wantTo >= casebook.length) { st.pending = 0; return; }
      const gap = performance.now() - st.last;
      if (st.busy || gap < 1100) { st.timer = window.setTimeout(attempt, Math.max(120, 1100 - gap)); return; }
      const d = st.pending; st.pending = 0; go(d);
    };
    attempt();
  }, [go]);

  useImperativeHandle(ref, () => ({ go: request, cur: () => S.current.cur }), [request]);

  /* ---------- intro (once, when the section scrolls into view) ---------- */
  useEffect(() => {
    if (!active || S.current.intro || reduced) return;
    S.current.intro = true;
    (async () => {
      setPhase("closed"); setShown(-1);
      await frames();
      const wrap = wrapRef.current, cover = coverRef.current, right = rightRef.current;
      A(wrap, [{ opacity: 0, transform: "translate(160px,120px) scale(.86)" }, { opacity: 1, transform: "none", offset: 0.55 }, { opacity: 1, transform: "none" }], { duration: 1100, easing: "cubic-bezier(.16,.8,.24,1)", fill: "backwards" });
      await wait(1150);
      A(right, [{ transform: "translateZ(28px)" }, { transform: "translateZ(0px)" }], { duration: 1050, easing: "cubic-bezier(.6,.05,.3,1)" });
      slabsRef.current?.querySelectorAll<HTMLElement>("[data-slab]").forEach((s, i) => A(s, [{ transform: `translateZ(${(i + 1) * 6}px)` }, { transform: `translateZ(${(i + 1) * 1.5}px)` }], { duration: 1050, easing: "cubic-bezier(.6,.05,.3,1)", fill: "forwards" }));
      await A(cover, [{ transform: "translateZ(29px) rotateY(0deg)" }, { transform: "translateZ(36px) rotateY(-95deg)", offset: 0.5 }, { transform: "translateZ(2px) rotateY(-180deg)" }], { duration: 1050, easing: "cubic-bezier(.6,.05,.3,1)", fill: "forwards" });
      setLeftOn(true); setPhase("open");
      await frames();
      setShown(0);
      await frames();
      bookRef.current?.querySelectorAll<HTMLElement>("[data-persist] [data-sprite]").forEach((el, i) => A(el, [{ transform: "translateZ(150px) translateY(-24px) rotate(5deg) scale(1.06)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 640, delay: i * 90, easing: "cubic-bezier(.2,.7,.2,1)", fill: "backwards" }));
      await wait(260);
      itemsIn(layerRefs.current[0]);
      await wait(900);
      S.current.lensActive = true;
    })();
  }, [active, reduced, itemsIn]);

  /* ---------- pointer, tilt spring, lens spring ---------- */
  useEffect(() => {
    const st = S.current;
    const toStage = (cx: number, cy: number) => {
      const r = stageRef.current!.getBoundingClientRect();
      const k = r.width / 1020;
      return [(cx - r.left) / k, (cy - r.top) / k] as const;
    };
    const onMove = (e: PointerEvent) => {
      if (!stageRef.current) return;
      st.ptr = { x: e.clientX, y: e.clientY };
      if (!stacked) { st.tilt.tx = -(e.clientY / window.innerHeight - 0.5) * 9; st.tilt.ty = (e.clientX / window.innerWidth - 0.5) * 11; }
      aim(e.clientX, e.clientY);
    };
    const aim = (cx: number, cy: number) => {
      if (!stageRef.current || !st.lensActive) return;
      const [sx, sy] = toStage(cx, cy);
      const [u, v] = unproject(sx, sy, LENS_Z, st.tilt.x, st.tilt.y);
      const inside = u > -8 && u < BW + 8 && v > -8 && v < BH + 8;
      if (inside) { st.inside = true; st.lens.tu = u; st.lens.tv = v; st.lens.tr = REST_ROT + ((u - 450) / 450) * 10; }
      else if (st.inside) { st.inside = false; st.leaveAt = performance.now(); }
    };
    const onLeaveDoc = () => { st.ptr = null; st.tilt.tx = 0; st.tilt.ty = 0; if (st.inside) { st.inside = false; st.leaveAt = performance.now(); } };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeaveDoc);
    let raf = 0, prev = performance.now();
    const spring = (val: number, vel: number, target: number, k: number, d: number, dt: number) => { const f = (target - val) * k - vel * d; vel += f * dt; return [val + vel * dt, vel] as const; };
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now;
      const book = bookRef.current, mag = magRef.current; if (!book) return;
      if (!stacked && !reduced) {
        [st.tilt.x, st.tilt.vx] = spring(st.tilt.x, st.tilt.vx, st.tilt.tx, 40, 11, dt);
        [st.tilt.y, st.tilt.vy] = spring(st.tilt.y, st.tilt.vy, st.tilt.ty, 40, 11, dt);
      }
      book.style.transform = `rotateZ(-11.131deg) rotateX(${19.846 + st.tilt.x}deg) rotateY(${22.04 + st.tilt.y}deg) scale(0.984)`;
      if (st.ptr && st.inside) aim(st.ptr.x, st.ptr.y);
      if (!st.inside && st.lensActive && now - st.leaveAt > 700) { const [u, v] = restPoint(); st.lens.tu = u; st.lens.tv = v; st.lens.tr = REST_ROT; }
      const L = st.lens;
      if (reduced) { L.u = L.tu; L.v = L.tv; L.r = L.tr; }
      else {
        [L.u, L.vu] = spring(L.u, L.vu, L.tu, 120, 20, dt); [L.v, L.vv] = spring(L.v, L.vv, L.tv, 120, 20, dt); [L.r, L.vr] = spring(L.r, L.vr, L.tr, 80, 16, dt);
      }
      if (mag) mag.style.transform = `translateZ(${LENS_Z}px) rotate(${L.r}deg)`;
      if (mag) { mag.style.left = `${L.u - RING_X}px`; mag.style.top = `${L.v - RING_Y}px`; }
      if (lensRef.current) lensRef.current.style.transform = `rotate(${-L.r}deg)`;
      if (lensInner.current) lensInner.current.style.transform = `translate(${LENS_R - L.u * ZOOM}px, ${LENS_R - L.v * ZOOM}px)`;
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("pointermove", onMove); document.removeEventListener("pointerleave", onLeaveDoc); };
  }, [stacked, reduced]);

  const closed = phase === "closed";
  const vis = phase === "hidden" ? "hidden" : "visible";
  const tab = (dir: "left" | "right") => {
    const dis = dir === "left" ? curState === 0 : curState === casebook.length - 1;
    const [u, v] = place(dir === "left" ? -36 : 930, 318, 10);
    return (
      <button key={dir} className="cb-tab" disabled={dis} aria-label={dir === "left" ? "Previous case" : "Next case"} onClick={() => request(dir === "left" ? -1 : 1)}
        style={{ position: "absolute", left: u - 32 * (stacked ? 1.7 : 1), top: v - 55 * (stacked ? 1.7 : 1), width: 64, height: 110, background: "none", border: 0, padding: 0, cursor: dis ? "default" : "pointer", transform: `translateZ(10px)${stacked ? " scale(1.7)" : ""}`, visibility: leftOn || dir === "right" ? "inherit" : "hidden" }}>
        <TabArt dir={dir} label={dir === "left" ? "LB" : "RB"} />
      </button>
    );
  };

  return (
    <div ref={stageRef} className="p3" style={{ position: "absolute", left: 0, top: 0, width: 1020, height: 700, perspective: "1428.4px", perspectiveOrigin: "528.7px 295.8px", touchAction: stacked ? "none" : undefined, visibility: vis }}
      onPointerDown={stacked ? (e) => { S.current.ptr = { x: e.clientX, y: e.clientY }; S.current.inside = true; const r = stageRef.current!.getBoundingClientRect(); const k = r.width / 1020; const [u, v] = unproject((e.clientX - r.left) / k, (e.clientY - r.top) / k, LENS_Z); S.current.lens.tu = u; S.current.lens.tv = v; } : undefined}>
      <div ref={wrapRef} className="p3" style={{ position: "absolute", inset: 0 }}>
        <div ref={bookRef} className="p3" style={{ position: "absolute", left: 78.7, top: -6.7, width: BW, height: BH, transformOrigin: "50% 50%" }}>
          {/* shadow + edges */}
          <div style={{ position: "absolute", inset: "18px -6px -22px 26px", transform: "translateZ(-40px)", background: "rgba(40,14,4,.55)", borderRadius: 18, filter: "blur(26px)", transformStyle: "flat" }} />
          <div className="p3" style={{ position: "absolute", inset: 0, clipPath: closed ? "inset(-60px -60px -60px 450px)" : undefined }}>
            <div style={{ position: "absolute", inset: "6px -3px -7px 3px", background: "#3b2a1f", borderRadius: 10, transform: "translateZ(-9px)" }} />
            <div style={{ position: "absolute", inset: "4px -2px -5px 2px", background: "#d9c8b0", borderRadius: 10, transform: "translateZ(-6px)" }} />
            <div style={{ position: "absolute", inset: "2px -1px -3px 1px", background: "#e6d7c1", borderRadius: 10, transform: "translateZ(-3px)" }} />
          </div>
          {/* spread */}
          <div className="p3" style={{ position: "absolute", inset: 0, visibility: leftOn ? "visible" : "hidden" }}><Half ch={pages.left} side="l" dim={dimSide === "l"} /></div>
          <div ref={rightRef} className="p3" style={{ position: "absolute", inset: 0, transform: closed ? "translateZ(28px)" : undefined }}><Half ch={pages.right} side="r" dim={dimSide === "r"} /></div>
          {closed && <div ref={slabsRef} className="p3" style={{ position: "absolute", inset: 0 }}>{[1, 2, 3, 4].map((i) => <div key={i} data-slab style={{ position: "absolute", left: 450, top: 0, width: 450, height: BH, background: i % 2 ? "#e6d7c1" : "#d6c3a6", transform: `translateZ(${i * 6}px)`, borderRadius: "0 8px 8px 0" }} />)}</div>}
          {/* turning leaf */}
          <div ref={leafRef} className="p3" style={{ position: "absolute", left: 450, top: 0, width: 450, height: BH, transformOrigin: "left center", transform: "translateZ(1px)", visibility: pages.leaf ? "visible" : "hidden" }}>
            <div data-face style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", overflow: "hidden" }}><div style={{ marginLeft: -450 }}><Spread ch={pages.front} ink={false} /></div><div data-shade style={{ position: "absolute", inset: 0, background: "#000", opacity: 0 }} /></div>
            <div data-face style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", overflow: "hidden", transform: "rotateY(180deg)" }}><Spread ch={pages.back} ink={false} /><div data-shade style={{ position: "absolute", inset: 0, background: "#000", opacity: 0 }} /></div>
          </div>
          {/* the leather cover (intro only) */}
          {closed && (
            <div ref={coverRef} className="p3" style={{ position: "absolute", left: 450, top: -4, width: 456, height: 613, transformOrigin: "left center", transform: "translateZ(29px)" }}>
              <div style={{ position: "absolute", inset: 0, backfaceVisibility: "hidden", borderRadius: "0 10px 10px 0", background: "radial-gradient(90% 70% at 30% 18%, rgba(255,220,170,.16), transparent 60%), linear-gradient(115deg,#55392a,#2c1d14 58%,#3e2a1d)", boxShadow: "inset 0 0 0 2px #1d130d, inset 0 0 0 16px #33231a, inset 0 0 0 17.5px #8a6640, inset 0 0 0 19px #2c1e15, inset 0 0 40px rgba(0,0,0,.35)", display: "grid", placeItems: "center" }}>
                <div style={{ textAlign: "center", marginLeft: 30 }}>
                  <div style={{ fontFamily: "Anton, Impact, sans-serif", fontSize: 54, letterSpacing: ".08em", color: "#c9a46a", textShadow: "0 -1px 0 rgba(0,0,0,.55), 0 1px 0 rgba(255,225,170,.28)" }}>JOURNAL</div>
                  <div style={{ width: 120, height: 2, margin: "16px auto 0", background: "linear-gradient(90deg,transparent,#c9a46a,transparent)" }} />
                </div>
              </div>
              <div style={{ position: "absolute", inset: 0, transform: "rotateY(180deg)", backfaceVisibility: "hidden", overflow: "hidden", borderRadius: "10px 0 0 10px" }}><div style={{ marginTop: 4 }}><Spread ch={0} ink={false} /></div></div>
            </div>
          )}

          {/* case layers */}
          {casebook.map((c, i) => {
            const on = shown === i;
            const A_ = i === 0 ? { x: 572, y: 352, w: 182, r: -3 } : { x: 690, y: 388, w: 168, r: -4 };
            const B_ = i === 0 ? { x: 697, y: 434, w: 178, r: 8 } : { x: 800, y: 472, w: 160, r: 6 };
            const card = { x: 722, y: 168, w: 352, r: i % 2 ? -4 : -5 };
            const pts = c.pins;
            const d = pts.map((p, k) => `${k ? "L" : "M"}${p[0]} ${p[1] + 9}`).join(" ") + (c.closed ? " Z" : "");
            return (
              <div key={c.id} ref={(el) => { layerRefs.current[i] = el; }} className="p3" style={{ position: "absolute", inset: 0, visibility: on ? "visible" : "hidden" }}>
                <svg viewBox="0 0 900 605" width={900} height={605} style={{ position: "absolute", inset: 0, transform: "translateZ(3px)", pointerEvents: "none", overflow: "visible", filter: "drop-shadow(0 2px 1.5px rgba(40,10,4,.35))" }} aria-hidden>
                  <path data-string d={d} fill="none" stroke="#b02a20" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {pts.map((p, k) => (
                  <It key={k} x={p[0]} y={p[1] + 9} w={22} aspect={130 / 202} z={5}><div data-pin style={{ width: "100%" }}><PinArt /></div></It>
                ))}
                <It x={566} y={520} w={128} aspect={1} r={[-10, -10, 8, -6][i]} z={26} cls="cb-object" label={c.objectLabel}><div className="cb-stand p3" style={{ width: "100%" }}><ObjectArt kind={c.object} /></div></It>
                {c.note ? (
                  <It x={636} y={410} w={300} aspect={466 / 400} r={-2} z={11} cls="cb-photo" label={tr(c.note.tag)}><NoteCardArt tag={tr(c.note.tag)} text={tr(c.note.text)} rtl={lang === "ar"} /></It>
                ) : (<>
                <It x={A_.x} y={A_.y} w={A_.w} aspect={382 / 419} r={A_.r} z={11} cls="cb-photo" label={`Photograph: ${c.photos[0].caption}`}><PolaroidArt photo={c.photos[0]} /></It>
                <It x={B_.x} y={B_.y} w={B_.w} aspect={382 / 419} r={B_.r} z={14} cls="cb-photo" label={`Photograph: ${c.photos[1].caption}`}><PolaroidArt photo={c.photos[1]} /></It>
                </>)}
                <It x={card.x} y={card.y} w={card.w} aspect={469 / 329} r={card.r} z={13} cls="cb-card" label={`Case card: ${c.card.title}`}><CardArt card={c.card} /></It>
                <It x={card.x - card.w / 2 + card.w * 0.47} y={card.y - card.w / (469 / 329) / 2 + 4} w={128} aspect={448 / 228} r={84} z={24}><BinderArt /></It>
              </div>
            );
          })}

          {/* persistent items */}
          <div data-persist className="p3" style={{ position: "absolute", inset: 0, visibility: leftOn ? "visible" : "hidden" }}>
            <It x={128} y={104} w={262} aspect={466 / 392} r={-3} z={16} cls="cb-note" label="Note: plan the failure path before the happy path"><NoteArt /></It>
            <It x={8} y={423} w={150} aspect={448 / 228} r={90} z={22}><BinderArt /></It>
            <It x={238} y={512} w={392} aspect={487 / 174} r={4} z={7}>
              <div style={{ position: "relative" }}>
                <BannerArt />
                <div style={{ position: "absolute", inset: "0 0 14% 0", display: "grid", placeItems: "center" }}>
                  <div ref={bannerRef} style={{ fontFamily: '"Caveat", cursive', fontWeight: 700, fontSize: 50, color: "#3a2618", letterSpacing: ".01em", whiteSpace: "nowrap", transition: "opacity .35s, filter .35s" }}>— {banner} —</div>
                </div>
              </div>
            </It>
          </div>
          {tab("left")}{tab("right")}

          {/* magnifier */}
          <div ref={magRef} className="p3" style={{ position: "absolute", width: 182, height: 182 * 484 / 275, transformOrigin: `${RING_X}px ${RING_Y}px`, willChange: "transform", pointerEvents: "none", visibility: leftOn ? "visible" : "hidden" }} aria-hidden>
            <div ref={lensRef} style={{ position: "absolute", left: RING_X - LENS_R, top: RING_Y - LENS_R, width: LENS_R * 2, height: LENS_R * 2, borderRadius: "50%", overflow: "hidden", background: "#efe4d4", boxShadow: "inset 0 0 14px rgba(40,18,6,.35)", willChange: "transform", contain: "paint" }}>
              <div ref={lensInner} style={{ width: BW * ZOOM, height: BH * ZOOM, willChange: "transform" }}>
                <div style={{ width: BW, height: BH, transform: `scale(${ZOOM})`, transformOrigin: "0 0" }}><Spread ch={ink} ink lite /></div>
              </div>
              <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(60% 55% at 34% 28%, rgba(255,255,255,.38), transparent 60%), radial-gradient(circle, transparent 62%, rgba(60,30,10,.28))" }} />
            </div>
            <div style={{ position: "absolute", inset: 0, filter: "drop-shadow(0 5px 5px rgba(40,16,4,.33)) drop-shadow(0 14px 16px rgba(40,16,4,.18))" }}><MagnifierArt /></div>
          </div>
        </div>
      </div>
    </div>
  );
});
export default Book;
