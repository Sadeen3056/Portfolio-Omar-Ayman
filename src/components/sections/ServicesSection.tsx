import { useEffect, useMemo, useRef } from "react";
import { mountVhs, type VhsTape } from "../../lib/vhsShelf";
import { profile, projects, services } from "../../data/siteData";
import { useLang } from "../../i18n";
import "../../vhs.css";

const WA = profile.whatsappLink;

// Five capabilities + the six headline projects, shelved as VHS tapes.
export default function ServicesSection() {
  const host = useRef<HTMLDivElement>(null);
  const { lang, tr, T } = useLang();

  const tapes = useMemo<VhsTape[]>(() => {
    const svc = T(services), prj = T(projects);
    return [
      ...svc.map((s, i): VhsTape => ({
        id: `svc-${i}`, kind: tr("Service"), title: s.name, artTitle: services[i].name, sub: s.tools.slice(0, 3).join(" / "),
        synopsis: s.description, credit: s.metaphor, tools: s.tools,
        cta: { label: tr("Work with me"), href: WA, external: true }, motif: i,
      })),
      ...prj.map((p, i): VhsTape => ({
        id: `prj-${p.id}`, kind: tr("Project"), title: p.name, artTitle: projects[i].name, sub: p.category,
        synopsis: `${p.summary} ${p.role}`, credit: p.status, tools: p.stack,
        cta: p.link ? { label: tr("View on GitHub"), href: p.link.href, external: true } : { label: tr("Ask about it"), href: WA, external: true },
        motif: 5 + i,
      })),
    ];
  }, [lang]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!host.current) return;
    return mountVhs(host.current, {
      tapes,
      startIndex: 2,
      brand: "OMAR AYMAN",
      brandSub: tr("SYSTEMS ARCHIVE"),
      topRight: tr("SERVICES + PROJECTS"),
      footerLeft: `© ${profile.short.toUpperCase()} AYMAN. ALL RIGHTS RESERVED.`,
      footerLinks: [{ label: "GH", href: profile.githubProfile }, { label: "LI", href: profile.linkedin }],
      kanjiLeft: "SYSTEMS",
      kanjiRight: "ARCHIVE",
      labels: { close: tr("CLOSE"), open: tr("OPEN"), tools: tr("TOOLS"), prev: lang === "ar" ? "السابق" : "Previous", next: lang === "ar" ? "التالي" : "Next" },
    });
  }, [tapes]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section id="services" aria-label={tr("What I engineer: services and projects")} className="bg-night">
      <h2 className="sr-only">{tr("What I engineer")}</h2>
      <div ref={host} className="vhs-host" />
    </section>
  );
}
