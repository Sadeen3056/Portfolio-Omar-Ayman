import FadeIn from "../ui/FadeIn";
import { Eyebrow, Title } from "../ui/SectionHeader";
import { profile, skills as skillsEn } from "../../data/siteData";
import { useLang } from "../../i18n";

export default function SkillsSection() {
  const { T, tr } = useLang();
  const skills = T(skillsEn);
  return (
    <section id="skills" aria-labelledby="skills-h" className="bg-night px-6 py-16 md:px-10 md:py-24 lg:px-16">
      <div className="mx-auto max-w-[1200px]">
        <FadeIn className="mb-10 md:mb-14">
          <Eyebrow>Technical skills</Eyebrow>
          <h2 id="skills-h" className="text-4xl leading-[1.05] tracking-tight text-paper md:text-6xl"><Title text="The *toolbox*" className="text-[1.1em]" /></h2>
          <p className="mt-4 max-w-xl text-sm text-muted md:text-base">{tr(profile.headline)}</p>
        </FadeIn>
        <ul className="border-t border-stroke">
          {skills.map((g, i) => (
            <FadeIn as="li" key={g.area} delay={i * 0.06}>
              <div className="grid gap-4 border-b border-stroke py-7 md:grid-cols-[260px_1fr] md:gap-10">
                <h3 className="text-xs uppercase tracking-[0.25em] text-tech">{g.area}</h3>
                <ul className="flex flex-wrap gap-2">
                  {g.items.map((s) => <li key={s} className="rounded-full border border-stroke bg-surface px-3.5 py-1.5 text-sm text-paper/90">{s}</li>)}
                </ul>
              </div>
            </FadeIn>
          ))}
        </ul>
      </div>
    </section>
  );
}
