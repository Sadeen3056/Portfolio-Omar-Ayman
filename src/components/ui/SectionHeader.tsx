import type { ReactNode } from "react";
import FadeIn from "./FadeIn";
import GradientButton from "./GradientButton";
import { useLang } from "../../i18n";

/** "Featured *projects*": the *word* between asterisks is set in italic serif. */
export function Title({ text, className = "" }: { text: string; className?: string }) {
  const { tr } = useLang();
  const parts = tr(text).split("*");
  return <>{parts.map((p, i) => i % 2 ? <em key={i} className={`font-editorial italic ${className}`}>{p}</em> : <span key={i}>{p}</span>)}</>;
}

export function Eyebrow({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  const { tr } = useLang();
  return (
    <div className="mb-5 flex items-center gap-3">
      <span className={`h-px w-8 ${dark ? "bg-[#121212]/30" : "bg-stroke"}`} />
      <span className={`text-xs uppercase tracking-[0.3em] ${dark ? "text-[#121212]/60" : "text-muted"}`}>{typeof children === "string" ? tr(children) : children}</span>
    </div>
  );
}

export default function SectionHeader({ eyebrow, title, sub, action }: { eyebrow: string; title: string; sub?: string; action?: { label: string; href: string } }) {
  const { tr } = useLang();
  return (
    <FadeIn y={30} duration={1} className="mb-10 flex flex-col justify-between gap-6 md:mb-14 md:flex-row md:items-end">
      <div>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2 className="text-4xl leading-[1.05] tracking-tight text-paper md:text-6xl"><Title text={title} className="text-[1.1em]" /></h2>
        {sub && <p className="mt-4 max-w-md text-sm text-muted md:text-base">{tr(sub)}</p>}
      </div>
      {action && <div className="hidden md:block"><GradientButton href={action.href} external>{tr(action.label)} <span aria-hidden>→</span></GradientButton></div>}
    </FadeIn>
  );
}
