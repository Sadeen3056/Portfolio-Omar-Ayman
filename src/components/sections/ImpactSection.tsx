import FadeIn from "../ui/FadeIn";
import { Eyebrow } from "../ui/SectionHeader";
import { proofPoints } from "../../data/siteData";
import { useLang } from "../../i18n";

/** Stats: three big editorial numerals, each with the context that keeps it honest. */
export default function ImpactSection() {
  const { T, tr } = useLang();
  return (
    <section aria-labelledby="stats-h" className="bg-night py-16 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <FadeIn><Eyebrow>By the numbers</Eyebrow><h2 id="stats-h" className="sr-only">{tr("Proof points")}</h2></FadeIn>
        <dl className="grid gap-10 border-t border-stroke pt-10 md:grid-cols-3 md:gap-0">
          {T(proofPoints).slice(0, 3).map((p, i) => (
            <FadeIn key={p.label} delay={i * 0.1}>
              <div className={`md:px-8 ${i ? "md:border-l md:border-stroke" : "md:pl-0"}`}>
                <dt className="font-editorial text-[clamp(4.5rem,11vw,8.5rem)] italic leading-none text-paper">{p.value}</dt>
                <dd className="mt-3 text-xs uppercase tracking-[0.25em] text-tech">{p.label}</dd>
                <dd className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{p.context}</dd>
              </div>
            </FadeIn>
          ))}
        </dl>
      </div>
    </section>
  );
}
