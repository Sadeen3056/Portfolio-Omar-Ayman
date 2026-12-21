import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { profile } from "../../data/siteData";
import { useLang } from "../../i18n";

const LINKS = [["Home", "top"], ["Work", "projects"], ["Journal", "journal"], ["Process", "process"]] as const;

/** Floating pill navbar: logo ring, links with active state, "Say hi" with gradient hover border. */
export default function PillNav() {
  const [shown, setShown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");
  const { lang, setLang, tr } = useLang();

  useEffect(() => {
    if (document.documentElement.dataset.ready === "1") setShown(true);
    const on = () => setShown(true);
    window.addEventListener("omar:ready", on);
    return () => window.removeEventListener("omar:ready", on);
  }, []);
  useEffect(() => {
    const s = () => setScrolled(window.scrollY > 100);
    s(); window.addEventListener("scroll", s, { passive: true });
    return () => window.removeEventListener("scroll", s);
  }, []);
  useEffect(() => {
    const els = LINKS.map(([, id]) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);

  return (
    <AnimatePresence>
      {shown && (
        <motion.header initial={{ y: -30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
          <nav aria-label="Primary" className={`inline-flex items-center rounded-full border border-white/10 bg-surface/80 px-2 py-2 backdrop-blur-md transition-shadow ${scrolled ? "shadow-md shadow-black/30" : ""}`}>
            <a href="#top" aria-label="Omar Ayman, home" className="group relative grid h-9 w-9 place-items-center rounded-full transition-transform duration-300 hover:scale-110">
              <span className="accent-gradient absolute inset-0 rounded-full transition-transform duration-500 group-hover:-scale-x-100" />
              <span className="relative grid h-[30px] w-[30px] place-items-center rounded-full bg-night font-editorial text-[13px] italic text-paper">OA</span>
            </a>
            <span aria-hidden className="mx-1 hidden h-5 w-px bg-stroke sm:block" />
            {LINKS.map(([label, id]) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? "true" : undefined}
                className={`rounded-full px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${active === id ? "bg-stroke/60 text-paper" : "text-muted hover:bg-stroke/50 hover:text-paper"}`}>{tr(label)}</a>
            ))}
            <span aria-hidden className="mx-1 hidden h-5 w-px bg-stroke sm:block" />
            <a href={`mailto:${profile.email}`} className="group relative inline-flex rounded-full">
              <span aria-hidden className="gradient-ring" />
              <span className="relative rounded-full bg-surface px-3 py-1.5 text-xs text-paper backdrop-blur-md sm:px-4 sm:py-2 sm:text-sm">{tr("Say hi")} <span aria-hidden>↗</span></span>
            </a>
            <button type="button" onClick={() => setLang(lang === "ar" ? "en" : "ar")} aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"} className="ms-1 grid h-9 min-w-9 place-items-center rounded-full border border-stroke px-2.5 text-xs font-semibold text-paper transition-colors hover:bg-stroke/50">{lang === "ar" ? "EN" : "ع"}</button>
          </nav>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
