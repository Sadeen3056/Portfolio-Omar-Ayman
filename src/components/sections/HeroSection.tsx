import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { buildDots, type DotCloud } from "../../lib/dots";
import { startScene, type SceneHandle } from "../../lib/pointcloudScene";
import { profile } from "../../data/siteData";
import { useLang } from "../../i18n";

const CUTOUT = "/images/omar-cutout.webp";
const ASPECT = 536 / 1086;
const MONO = '"Geist Mono Variable", ui-monospace, SFMono-Regular, Menlo, monospace';

const RING = Array.from({ length: 96 }, (_, i) => {
  const a = (i / 96) * Math.PI * 2 - Math.PI / 2;
  return { cx: +(92 * Math.cos(a)).toFixed(2), cy: +(92 * Math.sin(a)).toFixed(2) };
});

/** Streams the photo with fetch so the counter follows the real bytes, then decodes it. */
async function loadPixels(onProgress: (p: number) => void) {
  const res = await fetch(CUTOUT);
  if (!res.ok) throw new Error("load");
  const total = Number(res.headers.get("Content-Length")) || 0;
  const reader = res.body?.getReader();
  const chunks: Uint8Array[] = [];
  let got = 0;
  if (reader) {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value); got += value.length;
      onProgress(total ? Math.min(0.97, got / total) : Math.min(0.95, got / 100000));
    }
  } else chunks.push(new Uint8Array(await res.arrayBuffer()));
  const bmp = await createImageBitmap(new Blob(chunks as BlobPart[], { type: "image/webp" }));
  const c = document.createElement("canvas");
  c.width = bmp.width; c.height = bmp.height;
  const ctx = c.getContext("2d", { willReadFrequently: true })!;
  ctx.drawImage(bmp, 0, 0);
  return ctx.getImageData(0, 0, c.width, c.height);
}

const NAME_STYLE = { fontSize: "min(17.4vw, 42vh)", lineHeight: 0.82, whiteSpace: "nowrap", letterSpacing: "0.005em" } as const;

export default function HeroSection() {
  const { tr } = useLang();
  const host = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const photo = useRef<HTMLDivElement>(null);
  const photoImg = useRef<HTMLImageElement>(null);
  const cloudRef = useRef<DotCloud | null>(null);

  const [target, setTarget] = useState(0);   // real progress
  const [shown, setShown] = useState(0);     // what the ring shows
  const [go, setGo] = useState(false);       // 100 reached and held
  const [nameReady, setNameReady] = useState(false);
  const [settled, setSettled] = useState(false);
  const [failed, setFailed] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // 1 · download + decode + build the 66,000 dots
  useEffect(() => {
    let cancelled = false;
    loadPixels((p) => !cancelled && setTarget(p))
      .then((px) => { if (cancelled) return; cloudRef.current = buildDots(px); setTarget(1); })
      .catch(() => !cancelled && setFailed(true));
    return () => { cancelled = true; };
  }, []);

  // 2 · ring counter follows the real progress (never jumps, so a fast load is still readable)
  useEffect(() => {
    if (failed) return;
    let raf = 0, last = performance.now(), v = 0, timer = 0;
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      v = reduced ? target : Math.min(target, v + dt * 0.9);
      setShown(v);
      if (v < 1) raf = requestAnimationFrame(tick);
      else timer = window.setTimeout(() => setGo(true), reduced ? 0 : 380); // hold on 100
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); };
  }, [target, reduced, failed]);

  // 3 · every dot leaves the ring and arcs into place
  useEffect(() => {
    if (!go || !host.current || !stage.current || !photo.current || !photoImg.current || !cloudRef.current) return;
    const scene: SceneHandle = startScene({
      host: host.current, stage: stage.current, photo: photo.current, photoImg: photoImg.current,
      cloud: cloudRef.current, reduced,
      onReady: () => { setNameReady(true); document.documentElement.dataset.ready = "1"; window.dispatchEvent(new Event("omar:ready")); }, onSettled: () => setSettled(true),
    });
    const io = new IntersectionObserver(([e]) => scene.setActive(e.isIntersecting), { threshold: 0 });
    io.observe(host.current);
    return () => { io.disconnect(); scene.dispose(); };
  }, [go, reduced]);

  useEffect(() => {
    const el = document.documentElement;
    el.style.overflow = nameReady ? "" : "hidden";
    return () => { el.style.overflow = ""; };
  }, [nameReady]);

  const pct = Math.round(shown * 100);
  const fade: React.CSSProperties = { opacity: nameReady ? 1 : 0, transition: reduced ? "none" : "opacity .9s cubic-bezier(.22,1,.36,1)" };

  return (
    <section
      ref={host} id="top"
      className={`grain relative h-screen min-h-[600px] w-full overflow-hidden bg-night text-paper ${nameReady ? "cursor-none" : "cursor-crosshair"}`}
      style={{ touchAction: "pan-y" }}
    >
      {/* 1 · the name, huge, behind everything */}
      <motion.h1
        initial={{ y: 80, opacity: 0 }} animate={nameReady ? { y: 0, opacity: 1 } : { y: 80, opacity: 0 }}
        transition={{ duration: reduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-x-0 m-0 select-none text-center font-display uppercase"
        style={{ ...(NAME_STYLE as object), top: "17vh" }}
      >
        Omar Ayman
      </motion.h1>

      {/* 2 · the photo, exactly as it is; it comes back once the dots have finished assembling */}
      <div
        ref={photo}
        className="absolute bottom-0 h-[92%]"
        style={{ aspectRatio: String(ASPECT), left: 0, right: 0, marginInline: "auto", opacity: settled ? 1 : 0, transition: reduced ? "none" : "opacity 1s ease" }}
      >
        <img ref={photoImg} src={CUTOUT} alt="Omar Ayman looking to the side, wearing a dark zip hoodie" className="h-full w-full select-none object-contain" draggable={false} />
      </div>

      {/* 3 · outline of the name, only where the photo overlaps it */}
      <h2
        aria-hidden
        className="pointer-events-none absolute inset-x-0 m-0 select-none text-center font-display uppercase text-transparent"
        style={{
          ...(NAME_STYLE as object), WebkitTextStroke: "1.5px #ece3cd",
          maskImage: `url(${CUTOUT})`, WebkitMaskImage: `url(${CUTOUT})`, maskRepeat: "no-repeat", WebkitMaskRepeat: "no-repeat",
          maskSize: "auto 92%", WebkitMaskSize: "auto 92%", maskPosition: "center bottom", WebkitMaskPosition: "center bottom",
          top: 0, height: "100%", paddingTop: "17vh",
          opacity: settled ? 1 : 0, transition: reduced ? "none" : "opacity 1s ease",
        }}
      >
        Omar Ayman
      </h2>

      {/* WebGL canvases (dots + dust) are appended into this stage */}
      <div ref={stage} aria-hidden className="pointer-events-none absolute inset-0" />

      {/* 4 · small print */}
      <p style={fade} className="absolute left-[clamp(20px,3.5vw,48px)] top-6 z-20 m-0 text-sm text-paper/90">{tr(profile.title)}</p>
      <div style={fade} className="absolute bottom-6 left-[clamp(20px,3.5vw,48px)] z-20 max-w-[min(300px,40vw)] text-sm leading-snug text-paper/90">
        <p className="m-0 font-medium">{tr("Engineering intelligent systems.")}</p>
        <p className="m-0 text-paper/60">{tr("Beyond traditional automation.")}</p>
      </div>
      <div style={fade} className="absolute bottom-6 right-[clamp(20px,3.5vw,48px)] z-20 hidden text-right text-sm leading-snug text-paper/90 sm:block">
        <span className="text-paper/60">{tr(profile.location)}</span>
      </div>
      <p style={{ ...fade, opacity: settled ? 0.45 : 0, fontFamily: MONO }} className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 whitespace-nowrap text-[11px] uppercase tracking-[0.12em] lg:block">{tr("Move the light")}</p>

      {/* loader: exactly as specified */}
      <div
        role="progressbar" aria-label="Loading the dots" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}
        className="pointer-events-none absolute inset-0 z-40 grid place-items-center"
        style={{ opacity: nameReady ? 0 : 1, visibility: nameReady ? "hidden" : "visible", transition: reduced ? "none" : "opacity .5s ease .15s, visibility 0s linear .65s" }}
      >
        <svg viewBox="-110 -110 220 220" width={220} height={220} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 overflow-visible">
          {RING.map((d, i) => <circle key={i} cx={d.cx} cy={d.cy} r={1.6} className="loader-dot" {...(i / 96 < shown ? { "data-on": "" } : {})} />)}
        </svg>
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-[60%] text-[34px] tracking-[0.02em] tabular-nums" style={{ fontFamily: MONO }}>
          {failed ? tr("Could not load") : String(pct).padStart(3, "0")}
        </span>
        {failed && (
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 translate-y-[26px] text-[11px] uppercase tracking-[0.12em] opacity-50" style={{ fontFamily: MONO }}>
            {tr("Refresh to try again")}
          </span>
        )}
      </div>
    </section>
  );
}
