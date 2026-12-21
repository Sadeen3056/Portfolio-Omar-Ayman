import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import FadeIn from "../ui/FadeIn";
import ChessCanvas from "../ui/ChessCanvas";
import type { PieceKind } from "../../lib/chess3d";
import { Eyebrow, Title } from "../ui/SectionHeader";
import { experience as experienceEn, process as processEn } from "../../data/siteData";
import { useLang } from "../../i18n";

export default function ProcessSection() {
  const { T } = useLang();
  const process = T(processEn), experience = T(experienceEn);
  const sec = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (p) => setActive(Math.min(process.length - 1, Math.max(0, Math.floor(p * process.length * 0.999)))));
  const jump = (i: number) => {
    const el = sec.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + ((i + 0.5) / process.length) * (el.offsetHeight - window.innerHeight), behavior: "smooth" });
  };
  const st = process[active];

  return (
    <>
      <section ref={sec} id="process" aria-label="Process: one pawn becomes a king" className="relative bg-night" style={{ height: `${process.length * 62 + 40}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center px-6 py-20 md:px-10 lg:px-16">
          <div className="mx-auto w-full max-w-[1200px]">
            <Eyebrow>Process</Eyebrow>
            <h2 className="text-4xl leading-[1.05] tracking-tight text-paper md:text-6xl"><Title text="One pawn, *six moves*" className="text-[1.1em]" /></h2>
            <div className="relative mt-6 overflow-hidden rounded-[32px] border border-stroke bg-gradient-to-b from-[#1c1f22] to-[#121212]">
              <ChessCanvas className="h-[38vh] min-h-[240px] md:h-[44vh]" kinds={process.map((x) => x.piece as PieceKind)} active={active} labels={process.map((x) => x.square)} />
              <div className="pointer-events-none border-t border-stroke/60 bg-night/70 p-5 backdrop-blur-md sm:p-6">
                <AnimatePresence mode="wait">
                  <motion.div key={st.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }} className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-6">
                    <h3 className="font-display shrink-0 text-2xl uppercase text-paper sm:text-3xl">{st.title}</h3>
                    <p className="text-sm text-muted sm:text-base">{st.text}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
            <ol className="mt-4 flex flex-wrap gap-2" aria-label="Steps">
              {process.map((s, i) => (
                <li key={s.title}><button onClick={() => jump(i)} aria-current={i === active} className={`rounded-full border px-3 py-1.5 text-xs transition-colors ${i === active ? "border-tech bg-tech text-night" : "border-stroke text-muted hover:text-paper"}`}>{s.square} · {s.title}</button></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section aria-labelledby="exp-h" className="bg-night px-6 pb-24 pt-8 md:px-10 md:pb-32 lg:px-16">
        <div className="mx-auto grid max-w-[1200px] gap-10 md:grid-cols-[1fr_2fr]">
          <FadeIn><Eyebrow>Experience</Eyebrow><h2 id="exp-h" className="text-4xl tracking-tight text-paper md:text-5xl"><Title text="Where I've *worked*" className="text-[1.1em]" /></h2></FadeIn>
          <ul className="border-t border-stroke">
            {experience.map((e, i) => (
              <FadeIn as="li" key={e.role} delay={i * 0.08}>
                <div className="grid gap-2 border-b border-stroke py-7 sm:grid-cols-[180px_1fr] sm:gap-8">
                  <p className="text-sm font-semibold text-tech">{e.date}</p>
                  <div><h3 className="text-lg font-medium text-paper">{e.role}</h3><p className="mt-1 text-sm text-tech/80">{e.text}</p><ul className="mt-3 max-w-xl list-disc space-y-1.5 pl-5 leading-relaxed text-muted marker:text-stroke">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul></div>
                </div>
              </FadeIn>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
