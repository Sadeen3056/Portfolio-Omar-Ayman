import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import FadeIn from "../ui/FadeIn";
import FlowVisual from "../ui/FlowVisual";
import GradientButton from "../ui/GradientButton";
import SectionHeader, { Title } from "../ui/SectionHeader";
import { moreWork, profile, projects, type Project } from "../../data/siteData";
import { useLang } from "../../i18n";
import { MOTIF_ICON, ProjectBackdrop, WorkflowBackdrop } from "../ui/WorkflowArt";


/** Pill with an animated gradient border (used in the hover overlay). */
const HoverPill = ({ title }: { title: string }) => {
  const { tr } = useLang();
  return (
  <span className="relative inline-flex rounded-full p-[2px]" style={{ background: "linear-gradient(90deg,#a8efff,#38d9f5,#1f9fcf,#a8efff)", backgroundSize: "200% 100%", animation: "gradient-shift 6s ease infinite" }}>
    <span className="rounded-full bg-white px-6 py-3 text-sm text-[#121212]">{tr("View —")} <em className="font-editorial text-base italic">{title}</em></span>
  </span>
  );
};

const SPAN = ["md:col-span-7", "md:col-span-5", "md:col-span-5", "md:col-span-7", "md:col-span-7", "md:col-span-5"];
const ASPECT = Array(6).fill("md:aspect-auto md:h-[440px]");

function Card({ p, i, onOpen }: { p: Project; i: number; onOpen: () => void }) {
  return (
    <FadeIn delay={(i % 2) * 0.1} className={`col-span-1 ${SPAN[i]}`}>
      <button onClick={onOpen} aria-haspopup="dialog" aria-label={`Open case study: ${p.name}`}
        className={`group relative block aspect-[4/3] w-full overflow-hidden rounded-3xl border border-stroke bg-surface text-left ${ASPECT[i]}`}>
        {p.image
          ? <img src={p.image.src} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-700 group-hover:scale-105" />
          : <ProjectBackdrop id={p.id} />}
        <div aria-hidden className="halftone absolute inset-0" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-night/90 via-night/20 to-transparent" />
        <span aria-hidden className="font-display absolute right-5 top-2 select-none text-[clamp(5rem,12vw,10rem)] leading-none text-paper/[0.07]">{p.move}</span>
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 md:p-7">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-tech">{p.category}</p>
            <h3 className="mt-1 text-xl text-paper md:text-3xl">{p.name}</h3>
            <p className="mt-1 text-sm text-muted">{p.summary}</p>
          </div>
          <span className="hidden shrink-0 rounded-full border border-paper/20 px-3 py-1 text-xs text-paper/80 sm:block">{p.status.split("·")[0].trim()}</span>
        </div>
        <div aria-hidden className="absolute inset-0 grid place-items-center bg-night/70 opacity-0 backdrop-blur-lg transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <HoverPill title={p.name} />
        </div>
      </button>
    </FadeIn>
  );
}

function Modal({ p, onClose }: { p: Project; onClose: () => void }) {
  const { tr } = useLang();
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    close.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", key);
    const prev = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", key); document.body.style.overflow = prev; };
  }, [onClose]);
  return (
    <motion.div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 p-4 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}
        initial={{ y: 30, scale: 0.97, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: 20, opacity: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[32px] border border-paper/25 bg-night p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-5">
            <span className="hero-heading text-[clamp(3rem,8vw,6rem)] leading-none">{p.move}</span>
            <div className="pt-2"><p className="text-xs uppercase tracking-[0.2em] text-tech">{p.category}</p><h3 className="mt-1 text-2xl text-paper md:text-4xl">{p.name}</h3></div>
          </div>
          <button ref={close} onClick={onClose} aria-label="Close" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-paper/30 text-paper hover:bg-paper/10"><X className="h-5 w-5" /></button>
        </div>
        <div className="mt-6 grid gap-5 md:grid-cols-[2fr_3fr]">
          <div className="flex flex-col gap-4">
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <span className="rounded-full border border-tech/50 px-3 py-1 text-[11px] uppercase tracking-wider text-tech">{p.status}</span>
              <p className="mt-4 text-lg font-medium leading-snug text-paper">{p.result}</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{tr("What I did")}</p>
              <p className="mt-2 text-sm leading-relaxed text-paper/85">{p.role}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-paper">{s}</li>)}</ul>
            </div>
            {p.link && <GradientButton href={p.link.href} external>{tr(p.link.label)} <ArrowUpRight className="h-4 w-4" aria-hidden /></GradientButton>}
            {p.link2 && <GradientButton href={p.link2.href} external>{tr(p.link2.label)} <ArrowUpRight className="h-4 w-4" aria-hidden /></GradientButton>}
          </div>
          <div className="flex flex-col gap-5 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent p-5 sm:p-7">
            <p className="text-[11px] uppercase tracking-[0.14em] text-muted">{tr("System flow · simplified")}</p>
            <FlowVisual visual={p.visual} />
            {p.image && <img src={p.image.src} alt={p.image.alt} loading="lazy" className="w-full rounded-2xl border border-white/10 object-cover" />}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function WorksSection() {
  const [open, setOpen] = useState<Project | null>(null);
  const { T } = useLang();
  const tProjects = T(projects), tMore = T(moreWork);
  return (
    <section id="projects" className="bg-night py-12 md:py-16">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <SectionHeader eyebrow="Selected Work" title="Featured *projects*" sub="Six automation systems, each labelled honestly: deployed, team project, prototype or demo." action={{ label: "View all on GitHub", href: profile.github }} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {tProjects.map((p, i) => <Card key={p.id} p={p} i={i} onOpen={() => setOpen(p)} />)}
        </div>

        <div className="mt-24 md:mt-32">
          <SectionHeader eyebrow="More from the repository" title="Recent *workflows*" sub="Twelve projects are documented on GitHub, each with an export, a diagram and notes on limits." />
          <ul className="flex flex-col gap-3">
            {tMore.map((w, i) => (
              <FadeIn as="li" key={w.name} delay={i * 0.06}>
                <a href={w.href} target="_blank" rel="noreferrer" className="group relative flex items-center gap-4 overflow-hidden rounded-[40px] border border-stroke bg-surface/30 p-3 transition-colors hover:bg-surface sm:gap-6 sm:rounded-full sm:p-4">
                  <WorkflowBackdrop kind={w.motif} />
                  <span className="relative grid h-14 w-14 shrink-0 place-items-center overflow-hidden rounded-full border border-stroke bg-night text-tech sm:h-16 sm:w-16">
                    {(() => { const Icon = MOTIF_ICON[w.motif]; return <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />; })()}
                  </span>
                  <span className="relative min-w-0 flex-1">
                    <span className="block truncate text-base text-paper sm:text-xl">{w.name}</span>
                    <span className="text-xs uppercase tracking-[0.18em] text-tech">{w.tag}</span>
                  </span>
                  <span className="relative hidden max-w-[260px] flex-wrap justify-end gap-1.5 lg:flex">{w.stack.slice(0, 3).map((s) => <span key={s} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-paper/80">{s}</span>)}</span>
                  <span className="relative me-2 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-stroke text-paper transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"><ArrowUpRight className="h-4 w-4" aria-hidden /></span>
                </a>
              </FadeIn>
            ))}
          </ul>
        </div>
      </div>
      <AnimatePresence>{open && <Modal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
      <span className="sr-only"><Title text="*projects*" /></span>
    </section>
  );
}
