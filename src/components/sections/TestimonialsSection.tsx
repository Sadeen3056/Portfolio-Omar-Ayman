import FadeIn from "../ui/FadeIn";
import { Eyebrow, Title } from "../ui/SectionHeader";
import { testimonials } from "../../data/siteData";
import { useLang } from "../../i18n";

/** Renders nothing until real client quotes are added to `testimonials` in siteData.ts. */
export default function TestimonialsSection() {
  const { T } = useLang();
  if (testimonials.length === 0) return null;
  const items = T(testimonials);
  return (
    <section id="testimonials" aria-labelledby="testi-h" className="bg-night px-6 py-16 md:px-10 md:py-24 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <FadeIn className="mb-10 md:mb-14">
          <Eyebrow>Testimonials</Eyebrow>
          <h2 id="testi-h" className="text-4xl leading-[1.05] tracking-tight text-paper md:text-6xl"><Title text="Kind *words*" className="text-[1.1em]" /></h2>
        </FadeIn>
        <ul className="grid gap-5 md:grid-cols-2">
          {items.map((q, i) => (
            <FadeIn as="li" key={q.name} delay={i * 0.08}>
              <figure className="h-full rounded-[28px] border border-stroke bg-surface p-7">
                <blockquote className="font-editorial text-2xl leading-snug text-paper">“{q.quote}”</blockquote>
                <figcaption className="mt-6 text-sm text-muted"><span className="text-paper">{q.name}</span>{q.role ? ` · ${q.role}` : ""}</figcaption>
              </figure>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
