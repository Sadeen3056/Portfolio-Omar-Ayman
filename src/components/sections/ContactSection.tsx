import { ArrowUpRight, Github, Linkedin, Mail, MessageCircle } from "lucide-react";
import FadeIn from "../ui/FadeIn";
import { Eyebrow, Title } from "../ui/SectionHeader";
import { profile } from "../../data/siteData";
import { useLang } from "../../i18n";

const MARQUEE = "BUILDING RELIABLE SYSTEMS • ".repeat(10);
const social = [
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, handle: profile.linkedinHandle },
  { label: "WhatsApp", href: profile.whatsappLink, icon: MessageCircle, handle: profile.phone },
  { label: "GitHub", href: profile.github, icon: Github, handle: "Omar-Ayman0 / n8n-ai-automation-projects" },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, handle: profile.email },
];

export default function ContactSection() {
  const { tr } = useLang();
  return (
    <section id="contact" className="relative overflow-hidden bg-night pb-8 pt-16 md:pb-12 md:pt-20">
      <div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(60% 50% at 50% 30%, #1d2a30 0%, transparent 70%)" }} />
      {/* marquee */}
      <div aria-hidden className="relative mb-16 overflow-hidden whitespace-nowrap [direction:ltr] md:mb-24">
        <div className="marquee-track inline-flex w-max">
          <span className="font-display pr-6 text-[clamp(3rem,9vw,8rem)] leading-none text-paper/[0.12]">{MARQUEE}</span>
          <span className="font-display pr-6 text-[clamp(3rem,9vw,8rem)] leading-none text-paper/[0.12]">{MARQUEE}</span>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1200px] px-6 md:px-10 lg:px-16">
        <FadeIn className="text-center">
          <div className="flex justify-center"><Eyebrow>Contact</Eyebrow></div>
          <h2 className="text-5xl tracking-tight text-paper md:text-8xl"><Title text="Let's *talk*" className="text-[1.1em]" /></h2>
          <p className="mx-auto mt-6 max-w-md text-sm text-muted md:text-base">{tr("Have a process worth re-engineering? Tell me what it does today and where it breaks. I read every message.")}</p>
                  </FadeIn>

        <ul className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {social.map((x, i) => (
            <FadeIn as="li" key={x.label} delay={i * 0.08}>
              <a href={x.href} {...(x.label === "Email" ? {} : { target: "_blank", rel: "noreferrer" })} className="group relative block h-full rounded-[28px]">
                <span aria-hidden className="gradient-ring" />
                <span className="relative flex h-full flex-col justify-between gap-10 rounded-[28px] border border-stroke bg-surface p-6 transition-colors group-hover:bg-[#202020]">
                  <span className="flex items-center justify-between"><x.icon className="h-7 w-7 text-tech" aria-hidden /><ArrowUpRight className="h-5 w-5 text-paper transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden /></span>
                  <span><span className="font-display block text-3xl uppercase text-paper">{x.label}</span><span dir="ltr" className="mt-1 block break-all text-sm text-muted [text-align:start] rtl:[text-align:right]">{x.handle}</span></span>
                </span>
              </a>
            </FadeIn>
          ))}
        </ul>
        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-stroke pt-8 text-sm text-muted md:flex-row">
          <p className="flex items-center gap-4"><span className="flex items-center gap-2"><span className="pulse-dot h-2 w-2 rounded-full bg-green-400" aria-hidden />{tr("Open to freelance projects")}</span><a href={profile.cv} target="_blank" rel="noreferrer" className="underline decoration-stroke underline-offset-4 hover:text-paper">{tr("Download CV")}</a></p>
          <p className="text-xs text-muted/70">© 2026 {profile.name} · {tr(profile.location)}</p>
        </footer>
      </div>
    </section>
  );
}
