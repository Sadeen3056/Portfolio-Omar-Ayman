import type { ReactNode } from "react";

interface Props { href?: string; children?: ReactNode; external?: boolean }

export default function GhostButton({ href, children = "Live Project", external = true }: Props) {
  const cls =
    "inline-flex items-center rounded-full border-2 border-[#ECE3CD] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#ECE3CD] transition-colors duration-200 hover:bg-[#ECE3CD]/10 sm:px-10 sm:py-3.5 sm:text-base";
  if (!href) return <span className={cls + " opacity-60"}>{children}</span>;
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}
