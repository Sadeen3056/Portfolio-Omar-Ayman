import { Bot, ShieldCheck, Webhook, Workflow } from "lucide-react";
import FadeIn from "../ui/FadeIn";
import AnimatedText from "../ui/AnimatedText";
import ContactButton from "../ui/ContactButton";
import GhostButton from "../ui/GhostButton";
import { useLang } from "../../i18n";
import { aboutText, profile } from "../../data/siteData";

function Orb({ icon: Icon, className, delay, x }: { icon: typeof Bot; className: string; delay: number; x: number }) {
  return (
    <FadeIn delay={delay} x={x} y={0} duration={0.9} className={`absolute ${className}`}>
      <div
        className="grid aspect-square w-full place-items-center rounded-[28%] border border-white/15 text-ink"
        style={{
          background: "radial-gradient(120% 120% at 25% 15%, #2a3a4a 0%, #0f1720 55%, #070b10 100%)",
          boxShadow: "0 30px 60px -20px rgba(56,217,245,.25), inset 0 2px 0 rgba(255,255,255,.12), inset 0 -12px 24px rgba(0,0,0,.5)",
        }}
      >
        <Icon className="h-[38%] w-[38%]" strokeWidth={1.25} aria-hidden />
      </div>
    </FadeIn>
  );
}

export default function AboutSection() {
  const { tr } = useLang();
  return (
    <section id="about" className="relative flex min-h-screen flex-col items-center justify-center bg-night px-5 py-20 sm:px-8 md:px-10">
      <Orb icon={Workflow} delay={0.1} x={-80} className="left-[1%] top-[4%] w-[110px] sm:left-[2%] sm:w-[150px] md:left-[4%] md:w-[200px]" />
      <Orb icon={Webhook} delay={0.25} x={-80} className="bottom-[8%] left-[3%] w-[90px] sm:left-[6%] sm:w-[130px] md:left-[10%] md:w-[170px]" />
      <Orb icon={Bot} delay={0.15} x={80} className="right-[1%] top-[4%] w-[110px] sm:right-[2%] sm:w-[150px] md:right-[4%] md:w-[200px]" />
      <Orb icon={ShieldCheck} delay={0.3} x={80} className="bottom-[8%] right-[3%] w-[120px] sm:right-[6%] sm:w-[160px] md:right-[10%] md:w-[210px]" />

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn y={40}>
            <h2 className="hero-heading text-center font-black uppercase leading-none tracking-tight" style={{ fontSize: "clamp(3rem, 12vw, 160px)" }}>
              {tr("About me")}
            </h2>
          </FadeIn>
          <AnimatedText
            text={tr(aboutText)}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#ECE3CD]"
            style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
          />
        </div>
        <FadeIn className="flex flex-col items-center gap-4 sm:flex-row"><ContactButton href={profile.whatsappLink} external>{tr("Contact Me")}</ContactButton><GhostButton href={profile.cv}>{tr("Download CV")}</GhostButton></FadeIn>
      </div>
    </section>
  );
}
