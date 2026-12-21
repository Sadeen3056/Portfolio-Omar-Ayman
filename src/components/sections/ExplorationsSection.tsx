import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { X } from "lucide-react";
import GradientButton from "../ui/GradientButton";
import { Eyebrow, Title } from "../ui/SectionHeader";
import { canvases as canvasesEn, profile } from "../../data/siteData";
import { useLang } from "../../i18n";

const ROT = [-4, 3, 2.5, -3];

function Col({ items, y, offset, onOpen }: { items: number[]; y: MotionValue<number>; offset: string; onOpen: (i: number) => void }) {
  const canvases = useLang().T(canvasesEn);
  return (
    <motion.div style={{ y }} className={`flex flex-col gap-[28vh] ${offset}`}>
      {items.map((i) => (
        <button key={i} onClick={() => onOpen(i)} aria-label={`Open: ${canvases[i].title}`} style={{ rotate: `${ROT[i]}deg` }}
          className="group relative aspect-square w-full max-w-[320px] overflow-hidden rounded-3xl border border-stroke bg-surface shadow-2xl shadow-black/40 transition-transform duration-500 hover:scale-[1.03]">
          <img src={canvases[i].src} alt="" loading="lazy" className="h-full w-full object-cover object-left transition-transform duration-700 group-hover:scale-105" />
          <div aria-hidden className="halftone absolute inset-0" />
          <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/90 to-transparent p-4 text-left text-sm text-paper">{canvases[i].title}</span>
        </button>
      ))}
    </motion.div>
  );
}

export default function ExplorationsSection() {
  const { T, tr } = useLang();
  const canvases = T(canvasesEn);
  const ref = useRef<HTMLElement>(null);
  const [lb, setLb] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const yA = useTransform(scrollYProgress, [0, 1], [260, -900]);
  const yB = useTransform(scrollYProgress, [0, 1], [60, -420]);

  useEffect(() => {
    if (lb === null) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setLb(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [lb]);

  return (
    <section ref={ref} id="explorations" aria-label="Explorations: real workflow canvases" className="relative min-h-[240vh] bg-night">
      {/* pinned centre */}
      <div className="sticky top-0 z-10 grid h-screen place-items-center px-6 text-center">
        <div>
          <div className="flex justify-center"><Eyebrow>Explorations</Eyebrow></div>
          <h2 className="text-4xl tracking-tight text-paper md:text-7xl"><Title text="Under the *hood*" className="text-[1.1em]" /></h2>
          <p className="mx-auto mt-5 max-w-md text-sm text-muted md:text-base">{tr("Real n8n canvases from my repository: the wiring behind the case studies.")}</p>
          <div className="mt-8 flex justify-center"><GradientButton href={profile.github} external>{tr("See the repository")} <span aria-hidden>↗</span></GradientButton></div>
        </div>
      </div>
      {/* parallax columns */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 mx-auto max-w-[1400px] px-6 pt-[70vh]">
        <div className="pointer-events-auto grid grid-cols-2 gap-6 md:gap-40">
          <Col items={[0, 2]} y={yA} offset="items-start" onOpen={setLb} />
          <Col items={[1, 3]} y={yB} offset="items-end pt-[24vh]" onOpen={setLb} />
        </div>
      </div>

      <AnimatePresence>
        {lb !== null && (
          <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-black/80 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setLb(null)}>
            <motion.figure role="dialog" aria-modal="true" aria-label={canvases[lb].title} onClick={(e) => e.stopPropagation()} initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="relative max-h-[90vh] max-w-5xl overflow-auto rounded-3xl border border-paper/25 bg-night p-3">
              <img src={canvases[lb].src} alt={canvases[lb].alt} className="max-h-[78vh] w-full rounded-2xl object-contain" />
              <figcaption className="px-2 pb-1 pt-3 text-sm text-muted">{canvases[lb].title}</figcaption>
              <button autoFocus onClick={() => setLb(null)} aria-label="Close" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-night/80 text-paper"><X className="h-5 w-5" /></button>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
