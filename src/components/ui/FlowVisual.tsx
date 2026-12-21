import { ChevronRight } from "lucide-react";
import type { FlowKind, FlowNode, Project } from "../../data/siteData";

const kindClass: Record<FlowKind, string> = {
  step: "border-white/20 text-[#ECE3CD]",
  gate: "border-dashed border-white/40 text-[#ECE3CD]",
  human: "border-tech bg-tech/10 text-tech",
  alert: "border-tech/60 text-tech",
  fail: "border-[#d97b7b]/70 text-[#e8a0a0]",
  end: "border-[#ECE3CD] bg-[#ECE3CD] text-[#121212]",
};

function Chip({ node, className = "" }: { node: FlowNode; className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center rounded-xl border px-3 py-1.5 text-center text-[11px] leading-tight sm:text-xs ${kindClass[node.kind ?? "step"]} ${className}`}>
      <span className="font-medium">{node.label}</span>
      {node.sub && <span className="mt-0.5 font-mono text-[9px] opacity-70">{node.sub}</span>}
    </span>
  );
}

function Radial({ nodes, centre, centreSub, loop }: { nodes: FlowNode[]; centre: string; centreSub?: string; loop?: boolean }) {
  const R = 38;
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden>
        {loop ? (
          <circle cx={50} cy={50} r={R} fill="none" stroke="rgba(215,226,234,.25)" strokeDasharray="1.5 1.5" strokeWidth={0.4} />
        ) : (
          nodes.map((_, i) => {
            const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
            return <line key={i} x1={50 + 15 * Math.cos(a)} y1={50 + 15 * Math.sin(a)} x2={50 + (R - 6) * Math.cos(a)} y2={50 + (R - 6) * Math.sin(a)} stroke="rgba(56,217,245,.35)" strokeWidth={0.4} strokeDasharray="1.2 1.2" />;
          })
        )}
      </svg>
      <div className="absolute left-1/2 top-1/2 grid h-[30%] w-[30%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-tech bg-tech/10 p-2 text-center">
        <div>
          <p className="text-[11px] font-semibold leading-tight text-tech sm:text-sm">{centre}</p>
          {centreSub && <p className="mt-1 font-mono text-[9px] text-[#ECE3CD]/70 sm:text-[10px]">{centreSub}</p>}
        </div>
      </div>
      {nodes.map((n, i) => {
        const a = (i / nodes.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <div key={n.label} className="absolute w-[30%] -translate-x-1/2 -translate-y-1/2 text-center" style={{ left: `${50 + R * Math.cos(a)}%`, top: `${50 + R * Math.sin(a)}%` }}>
            <Chip node={n} className="w-full" />
          </div>
        );
      })}
    </div>
  );
}

export default function FlowVisual({ visual }: { visual: Project["visual"] }) {
  if (visual.kind === "hub") return <Radial nodes={visual.nodes} centre={visual.centre} centreSub={visual.centreSub} />;
  if (visual.kind === "cycle") return <Radial nodes={visual.nodes} centre={visual.centre} loop />;
  return (
    <div className="flex flex-col gap-5">
      {visual.lanes.map((lane) => (
        <div key={lane.title}>
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted">{lane.title}</p>
          <div className="flex flex-wrap items-center gap-x-1 gap-y-2">
            {lane.nodes.map((n, i) => (
              <span key={n.label} className="inline-flex items-center gap-1">
                <Chip node={n} />
                {i < lane.nodes.length - 1 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-white/30" aria-hidden />}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
