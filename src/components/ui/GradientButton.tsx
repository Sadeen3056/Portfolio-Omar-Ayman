import type { ReactNode } from "react";

/** Pill button whose border lights up with the animated accent gradient on hover. */
export default function GradientButton({ href, children, external, onClick, className = "" }: { href?: string; children: ReactNode; external?: boolean; onClick?: () => void; className?: string }) {
  const inner = "relative inline-flex items-center gap-2 rounded-full border border-stroke bg-surface px-6 py-3 text-sm text-paper";
  const body = <><span aria-hidden className="gradient-ring" /><span className={inner}>{children}</span></>;
  const base = `group relative inline-flex rounded-full transition-transform duration-300 hover:scale-105 ${className}`;
  if (href) return <a href={href} className={base} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>{body}</a>;
  return <button type="button" onClick={onClick} className={base}>{body}</button>;
}
