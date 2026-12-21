import { Bot, Database, Network, ShieldAlert, UserCheck, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import type { WorkflowMotif } from "../../data/siteData";

export const MOTIF_ICON: Record<WorkflowMotif, LucideIcon> = {
  recruitment: UserCheck, hse: ShieldAlert, assistant: Bot, rag: Database, agents: Network,
};

const C = "#38d9f5";
const S = { fill: "none", stroke: C, strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** Wide line-art backdrop for a repository row. One motif per workflow, all in the site's cyan-on-night style. */
export function WorkflowBackdrop({ kind }: { kind: WorkflowMotif }) {
  return (
    <svg viewBox="0 0 520 100" preserveAspectRatio="xMaxYMid slice" aria-hidden className="pointer-events-none absolute inset-y-0 right-0 h-full w-[70%] opacity-[0.16] transition-opacity duration-500 group-hover:opacity-[0.3]"
      style={{ maskImage: "linear-gradient(90deg, transparent 0%, #000 55%)", WebkitMaskImage: "linear-gradient(90deg, transparent 0%, #000 55%)" }}>
      {kind === "recruitment" && <g {...S}>
        {[0, 1, 2].map((i) => <g key={i}><rect x={250 + i * 90} y={22} width={76} height={56} rx={10} /><circle cx={288 + i * 90} cy={42} r={8} /><path d={`M${272 + i * 90} 66 q16 -14 32 0`} /></g>)}
        <path d="M232 50 h14 M340 50 h-14 M430 50 h-14" /><circle cx={490} cy={50} r={11} /><path d="M485 50 l4 4 l7 -8" />
      </g>}
      {kind === "hse" && <g {...S}>
        {[16, 30, 22, 46, 34, 58, 40].map((h, i) => <rect key={i} x={240 + i * 34} y={84 - h} width={20} height={h} rx={3} />)}
        <path d="M236 30 L290 46 L360 24 L430 52 L500 18" /><path d="M474 8 l16 28 h-32z" /><path d="M474 18 v8 M474 31 v.5" />
      </g>}
      {kind === "assistant" && <g {...S}>
        <rect x={250} y={26} width={64} height={48} rx={14} /><circle cx={272} cy={50} r={4} /><circle cx={292} cy={50} r={4} /><path d="M282 26 v-10 M276 16 h12" />
        {[0, 1, 2, 3].map((i) => <g key={i}><path d={`M314 50 L${380} ${22 + i * 19}`} /><rect x={380} y={14 + i * 19} width={54} height={16} rx={8} /></g>)}
        <path d="M434 22 h50 M434 41 h36 M434 60 h46 M434 79 h30" strokeDasharray="2 6" />
      </g>}
      {kind === "rag" && <g {...S}>
        <path d="M250 28 h56 l12 12 v34 h-68z" /><path d="M262 48 h34 M262 60 h34" />
        <path d="M330 52 h40" /><path d="M362 44 l10 8 l-10 8" />
        <ellipse cx={420} cy={30} rx={34} ry={10} /><path d="M386 30 v40 c0 6 15 10 34 10 s34 -4 34 -10 V30" /><path d="M386 50 c0 6 15 10 34 10 s34 -4 34 -10" />
        {[[480, 22], [494, 40], [478, 58], [498, 72]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} />)}
      </g>}
      {kind === "agents" && <g {...S}>
        <circle cx={380} cy={50} r={18} /><circle cx={380} cy={50} r={6} />
        {[[270, 24], [270, 76], [490, 24], [490, 76], [330, 12], [430, 88]].map(([x, y], i) => <g key={i}><path d={`M380 50 L${x} ${y}`} /><circle cx={x} cy={y} r={9} /></g>)}
      </g>}
    </svg>
  );
}

const F = "Hanken Grotesk, sans-serif";
const Txt = ({ x, y, size = 13, fill = "#cfd6d8", weight = 500, children }: { x: number; y: number; size?: number; fill?: string; weight?: number; children: ReactNode }) => (
  <text x={x} y={y} fontSize={size} fill={fill} fontWeight={weight} fontFamily={F}>{children}</text>
);
const Kpi = ({ x, y, label, value }: { x: number; y: number; label: string; value: string }) => (
  <g><rect x={x} y={y} width={170} height={84} rx={12} fill="#202a2e" stroke="#2f3d43" /><Txt x={x + 16} y={y + 26} size={11} fill="#8a9a9f">{label}</Txt><Txt x={x + 16} y={y + 62} size={28} fill="#f1ead6" weight={700}>{value}</Txt></g>
);

/** Product-screenshot style backdrop for projects without a real screenshot: same browser chrome and dark UI as the real captures. */
export function ProjectBackdrop({ id }: { id: string }) {
  const title = { astrohealth: "astrohealth / vitals", certificate: "certificates / queue", invoice: "invoices / review" }[id] ?? id;
  return (
    <svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMin slice" aria-hidden className="absolute inset-0 h-full w-full opacity-70 transition-transform duration-700 group-hover:scale-105">
      <rect width="800" height="520" fill="#151a1c" />
      <rect width="800" height="34" fill="#0e1214" />
      {[0, 1, 2].map((i) => <circle key={i} cx={18 + i * 16} cy={17} r={4.5} fill={["#4a3a3a", "#4a4636", "#35463a"][i]} />)}
      <rect x={88} y={7} width={420} height={20} rx={10} fill="#1b2326" /><Txt x={104} y={21} size={11} fill="#7d8c91">{`127.0.0.1:5502/${title.split(" / ")[0]}`}</Txt>
      <rect y={34} width={150} height={486} fill="#10382f" />
      <Txt x={20} y={66} size={16} fill="#e8f3ee" weight={700}>{title.split(" / ")[0]}</Txt>
      {[0, 1, 2, 3].map((i) => <rect key={i} x={14} y={92 + i * 34} width={122} height={24} rx={8} fill={i === 0 ? "#1f6a58" : "#15473b"} />)}
      <g transform="translate(150 34)">
        <Txt x={28} y={44} size={20} fill="#f1ead6" weight={700}>{title.split(" / ")[1]}</Txt>
        {id === "astrohealth" && <>
          <Kpi x={28} y={64} label="Heart rate" value="72 bpm" /><Kpi x={214} y={64} label="SpO₂" value="98 %" /><Kpi x={400} y={64} label="Sleep" value="6.8 h" />
          <rect x={28} y={166} width={542} height={170} rx={12} fill="#1a2326" stroke="#2f3d43" />
          <path d="M44 280 L96 262 L140 272 L190 236 L236 252 L282 214 L330 240 L378 200 L426 226 L474 190 L520 210 L554 196" fill="none" stroke="#38d9f5" strokeWidth={2.4} strokeLinejoin="round" />
          <path d="M44 300 L96 296 L140 298 L190 290 L236 294 L282 286 L330 292 L378 284 L426 288 L474 282 L520 286 L554 284" fill="none" stroke="#5f7479" strokeWidth={1.6} />
          <circle cx={282} cy={214} r={6} fill="#e5604d" /><rect x={296} y={190} width={150} height={24} rx={12} fill="#3a1f1c" /><Txt x={310} y={206} size={11} fill="#f0a89d">Anomaly flagged</Txt>
          <rect x={28} y={352} width={542} height={52} rx={10} fill="#202a2e" /><Txt x={44} y={383} size={12} fill="#8a9a9f">Synthetic crew data · model alert sent to flight surgeon</Txt>
        </>}
        {id === "certificate" && <>
          <rect x={28} y={64} width={330} height={36} rx={8} fill="#202a2e" /><Txt x={44} y={87} size={11} fill="#8a9a9f">Name · Course · Date · Email</Txt>
          {[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={28} y={108 + i * 38} width={330} height={32} rx={8} fill="#1a2326" stroke="#2f3d43" /><rect x={44} y={120 + i * 38} width={92} height={8} rx={4} fill="#5f7479" /><rect x={150} y={120 + i * 38} width={110} height={8} rx={4} fill="#3b4a50" /><circle cx={334} cy={124 + i * 38} r={6} fill={i < 3 ? "#38d9f5" : "#4a5a60"} /></g>)}
          <rect x={382} y={64} width={188} height={134} rx={8} fill="#f1ead6" /><rect x={394} y={76} width={164} height={110} rx={4} fill="none" stroke="#b79d6e" strokeWidth={1.5} />
          <rect x={430} y={104} width={92} height={7} rx={3} fill="#3a2618" /><rect x={444} y={124} width={64} height={5} rx={2} fill="#8a7a62" /><circle cx={476} cy={160} r={12} fill="none" stroke="#b02a20" strokeWidth={2} />
          <rect x={382} y={214} width={188} height={34} rx={17} fill="#1f6a58" /><Txt x={414} y={236} size={12} fill="#e8f3ee" weight={700}>Delivered · archived</Txt>
        </>}
        {id === "invoice" && <>
          <rect x={28} y={64} width={230} height={290} rx={10} fill="#f1ead6" />
          <rect x={46} y={84} width={90} height={9} rx={4} fill="#3a2618" />
          {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={46} y={124 + i * 28} width={110} height={6} rx={3} fill="#9a8c74" /><rect x={196} y={124 + i * 28} width={44} height={6} rx={3} fill="#9a8c74" /></g>)}
          <rect x={46} y={318} width={80} height={10} rx={4} fill="#3a2618" /><rect x={186} y={318} width={54} height={10} rx={4} fill="#3a2618" />
          <rect x={282} y={64} width={290} height={200} rx={12} fill="#0f1416" stroke="#2f3d43" />
          {["vendor", "date", "total", "currency", "confidence"].map((k, i) => <g key={k}><Txt x={298} y={92 + i * 32} size={12} fill="#38d9f5">{`"${k}":`}</Txt><rect x={398} y={82 + i * 32} width={[110, 70, 80, 40, 56][i]} height={9} rx={4} fill="#5f7479" /></g>)}
          <rect x={282} y={282} width={140} height={38} rx={19} fill="#1f6a58" /><Txt x={318} y={306} size={12} fill="#e8f3ee" weight={700}>Approve</Txt>
          <rect x={432} y={282} width={140} height={38} rx={19} fill="none" stroke="#5f7479" /><Txt x={472} y={306} size={12} fill="#9fb0b5" weight={700}>Review</Txt>
        </>}
      </g>
    </svg>
  );
}
