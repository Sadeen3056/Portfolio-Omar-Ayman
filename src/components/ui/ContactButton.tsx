import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface Props { href: string; children?: ReactNode; external?: boolean }

export default function ContactButton({ href, children = "Contact Me", external }: Props) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="group inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white transition-transform duration-300 hover:scale-[1.03] sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base"
      style={{
        // spec gradient re-toned to the portfolio's navy → cyan identity (no purple/gold)
        background: "linear-gradient(123deg, #04121c 7%, #0a5d73 37%, #0b7f96 72%, #38d9f5 100%)",
        boxShadow: "0px 4px 4px rgba(56,217,245,.25), 4px 4px 12px #0b7f96 inset",
        outline: "2px solid #fff",
        outlineOffset: "-3px",
      }}
    >
      {children}
      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}
