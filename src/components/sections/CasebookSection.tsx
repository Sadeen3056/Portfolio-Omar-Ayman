import { useLang } from "../../i18n";
import { useCallback, useEffect, useRef, useState } from "react";
import Book, { type BookHandle } from "../casebook/Book";
import { casebook } from "../../data/siteData";

const MASK = "linear-gradient(#000 74%, transparent 98%)";

function Controls({ onNext, onBack, stacked }: { onNext: () => void; onBack: () => void; stacked: boolean }) {
  const big = stacked ? "clamp(18px,5vw,26px)" : "26.5px", small = stacked ? "clamp(11px,3vw,14px)" : "14px", ico = stacked ? "clamp(30px,8vw,42px)" : 42;
  const btn: React.CSSProperties = { background: "none", border: 0, padding: "4px 0", cursor: "pointer", display: "flex", alignItems: "center", gap: stacked ? 12 : 20, color: "#f6ece0", textAlign: "left" };
  const lab = (s: string, b: string) => (
    <span style={{ display: "block" }}>
      <span style={{ display: "block", font: `600 ${small}/1.05 "Hanken Grotesk Variable",sans-serif`, letterSpacing: ".02em" }}>{s}</span>
      <span style={{ display: "block", font: `800 ${big}/1 "Hanken Grotesk Variable",sans-serif`, letterSpacing: "-.01em" }}>{b}</span>
    </span>
  );
  return (
    <nav aria-label="Journal controls" style={{ display: "flex", alignItems: "center" }}>
      <button className="cb-ctl" style={btn} onClick={onNext} aria-label="Turn the page">
        <svg className="ico" width={ico} height={ico} viewBox="0 0 42 42" aria-hidden><path d="M15 3h12v12h12v12H27v12H15V27H3V15h12z" fill="#d6cfc8" stroke="#8b8580" strokeWidth={1.5} /><path d="M21 6l-4 5h8zM21 36l-4-5h8zM6 21l5-4v8zM36 21l-5-4v8z" fill="#77706a" /></svg>
        {lab("NEXT / PREVIOUS", "TURN")}
      </button>
      <span aria-hidden style={{ width: 1, height: 42, background: "rgba(246,236,224,.28)", margin: stacked ? "0 clamp(18px,5vw,40px)" : "0 42px" }} />
      <button className="cb-ctl" style={btn} onClick={onBack} aria-label="Go back one case">
        <svg className="ico" width={ico} height={ico} viewBox="0 0 42 42" aria-hidden><circle cx={21} cy={21} r={18.5} fill="none" stroke="#c9302c" strokeWidth={3} /><text x={21} y={29} textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize={21} fill="#c9302c">B</text></svg>
        {lab("GO", "BACK")}
      </button>
    </nav>
  );
}

export default function CasebookSection() {
  const { tr, lang } = useLang();
  const sec = useRef<HTMLElement>(null);
  const holder = useRef<HTMLDivElement>(null);
  const book = useRef<BookHandle>(null);
  const [u, setU] = useState(1);
  const [stacked, setStacked] = useState(false);
  const [k, setK] = useState(1);
  const [active, setActive] = useState(false);
  const [inView, setInView] = useState(false);
  const [copyIdx, setCopyIdx] = useState(0);
  const [fade, setFade] = useState(false);
  const reduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const fit = () => {
      const el = sec.current; if (!el) return;
      const w = el.clientWidth, h = el.clientHeight, vw = window.innerWidth, vh = window.innerHeight;
      const st = vw / vh <= 1.1 || vw <= 820;
      setStacked(st);
      if (!st) setU(Math.min(w / 1440, (h - 56) / 900));
      else if (holder.current) setK(holder.current.clientWidth / 1020);
    };
    fit();
    const ro = new ResizeObserver(fit); if (sec.current) ro.observe(sec.current);
    window.addEventListener("resize", fit);
    return () => { ro.disconnect(); window.removeEventListener("resize", fit); };
  }, [stacked]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { setInView(e.isIntersecting); if (e.intersectionRatio > 0.3) setActive(true); }, { threshold: [0, 0.3, 0.6] });
    if (sec.current) io.observe(sec.current);
    return () => io.disconnect();
  }, []);

  const onTurn = useCallback((to: number) => {
    if (reduced) { setCopyIdx(to); return; }
    setFade(true);
    setTimeout(() => { setCopyIdx(to); setFade(false); }, 270);
  }, [reduced]);

  const next = () => { const c = book.current?.cur() ?? 0; book.current?.go(c >= casebook.length - 1 ? -1 : 1); };
  const back = () => book.current?.go(-1);

  useEffect(() => {
    if (!inView) return;
    const key = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea")) return;
      const k = e.key.toLowerCase();
      if (e.key === "ArrowRight" || k === "e") book.current?.go(1);
      else if (e.key === "ArrowLeft" || k === "q" || k === "b") book.current?.go(-1);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [inView]);

  // horizontal swipe anywhere except on the pages
  const touch = useRef<{ x: number; y: number } | null>(null);
  const ts = (e: React.TouchEvent) => { touch.current = (e.target as HTMLElement).closest("[data-stage]") ? null : { x: e.touches[0].clientX, y: e.touches[0].clientY }; };
  const te = (e: React.TouchEvent) => {
    const s = touch.current; if (!s) return; touch.current = null;
    const dx = e.changedTouches[0].clientX - s.x, dy = e.changedTouches[0].clientY - s.y;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) book.current?.go(dx < 0 ? 1 : -1);
  };

  const copy = casebook[copyIdx].copy;
  const copyEl = (
    <div aria-live="polite" dir={lang === "ar" ? "rtl" : "ltr"} style={{ color: "#f8ede2", textAlign: lang === "ar" ? "right" : "left", textShadow: "0 1px 8px rgba(60,20,4,.35)", opacity: fade ? 0 : 1, transform: fade ? "translateY(-8px)" : "none", filter: fade ? "blur(4px)" : "none", transition: fade ? "all .26s ease-in" : "none" }}>
      {copy.map((raw, i) => { const t = tr(raw); return <p key={`${copyIdx}${i}`} className={fade ? "" : "cb-rise"} style={{ margin: i ? (stacked ? ".8em 0 0" : "19px 0 0") : 0, animationDelay: `${i * 120}ms` }}>{t}</p>; })}
    </div>
  );
  const portrait = (style: React.CSSProperties) => (
    <div role="img" aria-label="Portrait of Omar" style={{ aspectRatio: "388/596", backgroundImage: "url(/images/omar-portrait-cut.webp)", backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center", WebkitMaskImage: MASK, maskImage: MASK, filter: "drop-shadow(0 18px 30px rgba(50,18,4,.25))", ...style }} />
  );
  const title = (style: React.CSSProperties) => (
    <h2 id="journal" className="font-display uppercase" style={{ margin: 0, color: "#f7efe4", lineHeight: 1, letterSpacing: ".022em", textShadow: "0 2px 14px rgba(60,20,4,.35)", ...style }}>{tr("Journal")}</h2>
  );

  return (
    <section
      ref={sec} aria-label="Journal: the engineer's casebook" onTouchStart={ts} onTouchEnd={te}
      className="relative overflow-hidden"
      style={{ background: "radial-gradient(70% 60% at 60% 48%, #5a331c 0%, #2e1c13 48%, #121212 100%)", height: stacked ? "auto" : "100svh", minHeight: stacked ? "100svh" : 640 }}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(20,8,2,.45))" }} />
      {!stacked ? (
        <div style={{ position: "absolute", left: "50%", top: "calc(50% + 28px)", width: 1440, height: 900, transform: `translate(-50%,-50%) scale(${u})` }}>
          {title({ position: "absolute", left: 86, top: lang === "ar" ? 40 : 22, fontSize: lang === "ar" ? 60 : 79 })}
          {portrait({ position: "absolute", left: 30, top: 118, width: 404 })}
          <div data-stage style={{ position: "absolute", left: 400, top: 60, width: 1020, height: 700 }}>
            <Book ref={book} active={active} stacked={false} reduced={reduced} onTurn={onTurn} />
          </div>
          <div style={{ position: "absolute", left: 830, top: 715, width: 568, fontSize: 16.6, lineHeight: "23px" }}>{copyEl}</div>
          <div style={{ position: "absolute", left: 88, top: 808 }}><Controls onNext={next} onBack={back} stacked={false} /></div>
        </div>
      ) : (
        <div style={{ position: "relative", display: "flex", flexDirection: "column", minHeight: "100svh", justifyContent: "center", padding: "clamp(18px,4vh,40px) clamp(18px,5vw,44px) clamp(18px,3vh,34px)" }}>
          {title({ fontSize: lang === "ar" ? "clamp(34px,9vw,60px)" : "clamp(40px,11vw,76px)" })}
          <div ref={holder} data-stage style={{ position: "relative", width: "100%", height: 700 * k, marginTop: "clamp(10px,3vw,24px)" }}>
            <div style={{ position: "absolute", left: 0, top: 0, width: 1020, height: 700, transform: `scale(${k})`, transformOrigin: "0 0" }}>
              <Book ref={book} active={active} stacked reduced={reduced} onTurn={onTurn} />
            </div>
          </div>
          <div style={{ display: "flex", gap: "clamp(14px,4vw,28px)", marginTop: "clamp(4px,2vw,16px)", alignItems: "flex-start" }}>
            {portrait({ width: "clamp(104px, min(30vw,21vh), 230px)", flex: "0 0 auto" })}
            <div style={{ fontSize: "clamp(13px,3.4vw,17px)", lineHeight: 1.42, paddingTop: "clamp(8px,3vw,30px)" }}>{copyEl}</div>
          </div>
          <div style={{ marginTop: "clamp(16px,4vw,30px)" }}><Controls onNext={next} onBack={back} stacked /></div>
        </div>
      )}
    </section>
  );
}
