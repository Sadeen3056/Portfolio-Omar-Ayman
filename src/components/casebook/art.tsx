import { useId } from "react";

const PAPER = "#eadfc7", SEPIA = "#4b3320", SOFT = "#8b6a47", WATER = "#7e8f94", CYAN = "#14d6ff";
const hand = { fontFamily: '"Caveat", cursive', fontWeight: 700 } as const;

const Box = ({ x, y, w = 96, h = 40, label }: { x: number; y: number; w?: number; h?: number; label: string }) => (
  <g>
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={7} fill="#f3e9d3" stroke={SEPIA} strokeWidth={2.2} />
    <text x={x} y={y + 7} textAnchor="middle" fontSize={22} fill={SEPIA} style={hand}>{label}</text>
  </g>
);
const Arrow = ({ d, color = SEPIA, dash }: { d: string; color?: string; dash?: string }) => (
  <path d={d} fill="none" stroke={color} strokeWidth={2.4} strokeLinecap="round" strokeDasharray={dash} markerEnd="url(#arr)" />
);
const Label = ({ x, y, t, size = 24, color = SEPIA, rot = 0, anchor = "start" }: { x: number; y: number; t: string; size?: number; color?: string; rot?: number; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} fontSize={size} fill={color} textAnchor={anchor} transform={`rotate(${rot} ${x} ${y})`} style={hand}>{t}</text>
);
const Header = ({ t }: { t: string }) => (
  <g>
    <text x={675} y={96} textAnchor="middle" fontSize={50} fill={SEPIA} style={hand} letterSpacing={3}>{t}</text>
    <path d="M540 112 C620 120 730 104 812 114" fill="none" stroke={SEPIA} strokeWidth={3} strokeLinecap="round" />
  </g>
);
const Footprints = ({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} fill={SOFT} opacity={0.7}>
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${i % 2 ? 16 : 0} ${-i * 26})`}><ellipse cx={0} cy={0} rx={7} ry={11} /><ellipse cx={0} cy={15} rx={5} ry={5} /></g>)}
  </g>
);

/* ------------------------------ 0 · Mindset: a workflow map ------------------------------ */
const Mindset = () => (
  <>
    <Label x={36} y={58} t="FLOW MAP · failure path first" size={27} />
    <path d="M36 70 C130 78 250 62 410 72" stroke={SEPIA} strokeWidth={2} fill="none" />
    {/* river = error path */}
    <path d="M300 112 C250 200 330 260 270 330 C220 390 310 470 250 560" fill="none" stroke={WATER} strokeWidth={14} opacity={0.5} strokeLinecap="round" />
    <path d="M300 112 C250 200 330 260 270 330 C220 390 310 470 250 560" fill="none" stroke={WATER} strokeWidth={2} strokeDasharray="6 8" />
    <Label x={338} y={228} t="error river" size={22} color={WATER} rot={-12} />
    <Box x={92} y={150} label="Form" w={84} />
    <Box x={163} y={231} label="Webhook" w={104} />
    <Box x={96} y={394} label="Validate" w={104} />
    <Box x={261} y={363} label="Sheet" w={84} />
    <Box x={350} y={490} label="Alert" w={84} />
    <Arrow d="M118 170 C140 190 150 200 148 208" />
    <Arrow d="M150 254 C120 300 100 340 100 370" />
    <Arrow d="M148 394 C190 392 215 380 218 372" />
    <Arrow d="M290 384 C320 410 340 440 346 464" />
    {/* bridge */}
    <g stroke={SEPIA} strokeWidth={2.2} fill="none"><path d="M232 292 Q262 270 292 292" /><path d="M232 292 v14 M292 292 v14 M247 281 v14 M262 277 v14 M277 281 v14" /></g>
    <g stroke={SOFT} strokeWidth={2} fill="none"><circle cx={52} cy={520} r={16} /><circle cx={52} cy={520} r={5} /><path d="M52 500 v-8 M52 548 v-8 M32 520 h-8 M80 520 h-8" /></g>
    <Label x={30} y={572} t="the happy path is the easy part" size={21} color={SOFT} />
  </>
);
const MindsetR = () => (
  <>
    <Header t="FIELD NOTES" />
    {["validate the input", "dedupe before you write", "retry, then recover", "tell a human when it matters"].map((t, i) => (
      <g key={t}><circle cx={560} cy={480 + i * 30 - 12} r={4} fill={SEPIA} /><Label x={574} y={480 + i * 30} t={t} size={25} /></g>
    ))}
    <Footprints x={820} y={560} rot={20} />
    <g fill="none" stroke={SEPIA} strokeWidth={2.4}><path d="M830 230 v-60 M830 190 q-34 -6 -40 -40 q34 -2 40 40 M830 176 q34 -10 40 -44 q-36 4 -40 44" /></g>
  </>
);
const MindsetInk = () => (
  <>
    <circle cx={96} cy={394} r={50} fill="none" stroke={CYAN} strokeWidth={3} />
    <Label x={36} y={330} t="duplicate?" size={25} color={CYAN} rot={-6} />
    <path d="M236 346 l22 22 m0 -22 l-22 22" stroke={CYAN} strokeWidth={4} strokeLinecap="round" />
    <Label x={282} y={338} t="lock the sheet!" size={24} color={CYAN} rot={-8} />
    <path d="M200 252 C240 290 330 330 350 456" fill="none" stroke={CYAN} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" markerEnd="url(#arrC)" />
    <Label x={300} y={420} t="retry x3, then alert" size={22} color={CYAN} rot={-70} />
    <circle cx={350} cy={490} r={36} fill="none" stroke={CYAN} strokeWidth={3} />
  </>
);

/* ------------------------------ 1 · Chess ------------------------------ */
const sq = 41;
const Chess = () => (
  <>
    <Label x={36} y={58} t="THE BOARD · three moves ahead" size={27} />
    <path d="M36 70 C130 78 250 62 410 72" stroke={SEPIA} strokeWidth={2} fill="none" />
    <g transform="translate(62 132)">
      {Array.from({ length: 64 }, (_, i) => {
        const x = i % 8, y = Math.floor(i / 8);
        return (x + y) % 2 ? <rect key={i} x={x * sq} y={y * sq} width={sq} height={sq} fill={SEPIA} opacity={0.34} /> : null;
      })}
      <rect width={sq * 8} height={sq * 8} fill="none" stroke={SEPIA} strokeWidth={3} />
      {Array.from({ length: 8 }, (_, i) => <g key={i}><text x={i * sq + 14} y={sq * 8 + 22} fontSize={19} fill={SOFT} style={hand}>{"abcdefgh"[i]}</text><text x={-18} y={i * sq + 27} fontSize={19} fill={SOFT} style={hand}>{8 - i}</text></g>)}
      {/* rook, pawn, knight line */}
      <g fill="#f3e9d3" stroke={SEPIA} strokeWidth={2.2} strokeLinejoin="round">
        <path d="M8 4 h8 v6 h6 v-6 h8 v6 h6 v-6 h8 v14 l-5 6 v22 l5 6 v6 h-36 v-6 l5 -6 v-22 l-5 -6z" transform={`translate(${6 * sq + 1} ${1 * sq})`} />
        <path d="M20 8 a8 8 0 1 1 0.1 0 M14 20 q6 4 12 0 q4 14 8 22 h-28 q4 -8 8 -22z" transform={`translate(${2 * sq + 2} ${5 * sq - 1})`} />
      </g>
      <path d={`M${3 * sq + 20} ${3 * sq + 20} v${2 * sq} h${sq}`} fill="none" stroke={SOFT} strokeWidth={2.4} strokeDasharray="3 7" strokeLinecap="round" />
    </g>
    <Label x={60} y={520} t="a pawn that reaches the end becomes a queen" size={22} color={SOFT} />
    <Label x={60} y={560} t="never judge a move by the next step only" size={22} color={SOFT} />
  </>
);
const ChessR = () => (
  <>
    <Header t="FIELD NOTES" />
    {["plan", "anticipate", "adapt"].map((t, i) => (
      <g key={t}><circle cx={560} cy={500 + i * 32 - 12} r={4} fill={SEPIA} /><Label x={574} y={500 + i * 32} t={t} size={26} /></g>
    ))}
    <g fill="none" stroke={SEPIA} strokeWidth={2.4} strokeLinejoin="round"><path d="M810 560 q-26 -4 -22 -34 q12 -26 -2 -60 q-8 -24 14 -34 q22 10 14 34 q-14 34 -2 60 q4 30 -22 34 M770 560 h80" /></g>
    <Footprints x={620} y={590} rot={-10} />
  </>
);
const ChessInk = () => (
  <>
    {[[3, 3], [5, 4], [1, 4]].map(([x, y], i) => <circle key={i} cx={62 + x * sq + 20} cy={132 + y * sq + 20} r={18} fill="none" stroke={CYAN} strokeWidth={3} />)}
    <path d={`M${62 + 2 * sq + 20} ${132 + 5 * sq + 20} L${62 + 3 * sq + 20} ${132 + 3 * sq + 20}`} stroke={CYAN} strokeWidth={3} strokeDasharray="2 8" strokeLinecap="round" markerEnd="url(#arrC)" />
    <path d={`M${62 + 6 * sq + 8} ${132 + 6 * sq + 8} l24 24 m0 -24 l-24 24`} stroke={CYAN} strokeWidth={4} strokeLinecap="round" />
    <Label x={300} y={430} t="blunder square" size={22} color={CYAN} rot={-8} />
    <Label x={60} y={118} t="candidate moves" size={24} color={CYAN} />
  </>
);

/* ------------------------------ 2 · Focus (competitive games) ------------------------------ */
const Focus = () => (
  <>
    <Label x={36} y={58} t="THE MAP · read fast, stay calm" size={27} />
    <path d="M36 70 C130 78 250 62 410 72" stroke={SEPIA} strokeWidth={2} fill="none" />
    <g fill="none" stroke={SEPIA} strokeWidth={2.6} strokeLinejoin="round">
      <rect x={50} y={110} width={350} height={410} />
      <path d="M50 250 h120 v50 h-60 M400 200 h-110 v80 M170 110 v60 h70 M230 400 v120 M120 400 h110 v-50 M300 330 h100" />
      <rect x={280} y={130} width={46} height={46} /><rect x={90} y={440} width={60} height={50} />
    </g>
    <g fill={SEPIA} opacity={0.25}><rect x={285} y={135} width={36} height={36} /><rect x={95} y={445} width={50} height={40} /></g>
    <Label x={330} y={440} t="A" size={46} /><Label x={80} y={220} t="B" size={46} />
    <circle cx={205} cy={330} r={12} fill={SEPIA} /><path d="M205 330 l50 -36" stroke={SEPIA} strokeWidth={2.4} />
    <Label x={60} y={562} t="short calls, no noise" size={23} color={SOFT} />
  </>
);
const FocusR = () => (
  <>
    <Header t="FIELD NOTES" />
    {["watch the whole screen", "trade information, not blame", "learn something every round"].map((t, i) => (
      <g key={t}><circle cx={560} cy={490 + i * 32 - 12} r={4} fill={SEPIA} /><Label x={574} y={490 + i * 32} t={t} size={25} /></g>
    ))}
    <g fill="none" stroke={SEPIA} strokeWidth={2.4}><circle cx={800} cy={240} r={40} /><circle cx={800} cy={240} r={4} fill={SEPIA} /><path d="M800 190 v28 M800 262 v28 M750 240 h28 M822 240 h28" /></g>
  </>
);
const FocusInk = () => (
  <>
    <path d="M205 330 C150 360 150 440 230 440 C300 440 320 380 330 300" fill="none" stroke={CYAN} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" markerEnd="url(#arrC)" />
    <circle cx={330} cy={440} r={44} fill="none" stroke={CYAN} strokeWidth={3} />
    <Label x={92} y={415} t="rotate early" size={24} color={CYAN} rot={-10} />
    <path d="M70 180 l22 22 m0 -22 l-22 22" stroke={CYAN} strokeWidth={4} strokeLinecap="round" />
    <Label x={104} y={190} t="hold, don't peek" size={22} color={CYAN} />
  </>
);

/* ------------------------------ 3 · Germany ------------------------------ */
const Germany = () => (
  <>
    <Label x={36} y={58} t="THE ROUTE · Cairo → Berlin" size={27} />
    <path d="M36 70 C130 78 250 62 410 72" stroke={SEPIA} strokeWidth={2} fill="none" />
    <g fill="none" stroke={SOFT} strokeWidth={1.6}>
      <circle cx={225} cy={320} r={165} stroke={SEPIA} strokeWidth={3} />
      {[-100, -50, 0, 50, 100].map((dy) => <ellipse key={dy} cx={225} cy={320 + dy} rx={Math.sqrt(165 * 165 - dy * dy)} ry={22} />)}
      {[-110, -55, 0, 55, 110].map((dx) => <ellipse key={dx} cx={225 + dx * 0.4} cy={320} rx={Math.abs(dx) < 1 ? 1 : 165 - Math.abs(dx) * 0.55} ry={165} transform="" opacity={0.0} />)}
      <path d="M225 155 v330" /><path d="M160 170 Q130 320 160 470 M290 170 Q320 320 290 470" />
    </g>
    <g fill={SEPIA} opacity={0.3}><path d="M150 330 q30 -30 70 -10 q20 20 -10 50 q-40 30 -62 -10z" /><path d="M210 220 q30 -20 50 4 q6 26 -28 30 q-28 -4 -22 -34z" /></g>
    <circle cx={250} cy={395} r={7} fill={SEPIA} /><circle cx={236} cy={238} r={7} fill={SEPIA} />
    <path d="M250 395 C300 330 290 280 236 238" fill="none" stroke={SOFT} strokeWidth={2.6} strokeDasharray="3 8" strokeLinecap="round" />
    <Label x={266} y={412} t="Cairo" size={24} /><Label x={254} y={232} t="Berlin" size={24} />
    <Label x={36} y={560} t="a long-term step, tracked like any project" size={22} color={SOFT} />
  </>
);
const GermanyR = () => (
  <>
    <Header t="FIELD NOTES" />
    {["Guten Tag", "Ich lerne Deutsch", "Wie geht's?", "Danke schön"].map((t, i) => (
      <g key={t}><Label x={560} y={468 + i * 34} t={t} size={28} /><path d={`M558 ${474 + i * 34} h${130 + i * 12}`} stroke={SOFT} strokeWidth={1.6} strokeDasharray="3 5" /></g>
    ))}
    <g fill="none" stroke={SEPIA} strokeWidth={2.4} strokeLinejoin="round"><path d="M770 210 l70 -22 l-22 70 l-16 -26 z M802 232 l16 -14" /></g>
    <Footprints x={850} y={560} rot={15} />
  </>
);
const GermanyInk = () => (
  <>
    <circle cx={236} cy={238} r={36} fill="none" stroke={CYAN} strokeWidth={3} />
    <Label x={282} y={208} t="the goal" size={26} color={CYAN} rot={-6} />
    <path d="M250 395 C300 330 290 280 240 250" fill="none" stroke={CYAN} strokeWidth={3} strokeDasharray="2 9" strokeLinecap="round" markerEnd="url(#arrC)" />
    <Label x={296} y={344} t="learning now" size={23} color={CYAN} rot={-70} />
    <path d="M60 520 h330" stroke={CYAN} strokeWidth={3} strokeDasharray="3 8" strokeLinecap="round" />
    <Label x={60} y={508} t="in progress" size={24} color={CYAN} />
  </>
);

const ART = [
  { L: Mindset, R: MindsetR, I: MindsetInk },
  { L: Chess, R: ChessR, I: ChessInk },
  { L: Focus, R: FocusR, I: FocusInk },
  { L: Germany, R: GermanyR, I: GermanyInk },
];

/** One full open-book spread (900×605). `ink` adds the hidden cyan marks (only the lens shows them). */
export default function Spread({ ch, ink, lite = false }: { ch: number; ink: boolean; lite?: boolean }) {
  const id = useId().replace(/:/g, "");
  const A = ART[ch];
  return (
    <svg viewBox="0 0 900 605" width={900} height={605} style={{ display: "block" }} aria-hidden>
      <defs>
        <filter id={`r${id}`} x="-2%" y="-2%" width="104%" height="104%"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={ch + 3} result="n" /><feDisplacementMap in="SourceGraphic" in2="n" scale="2.4" /></filter>
        <filter id={`p${id}`}><feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" seed="4" /><feColorMatrix values="0 0 0 0 0.3  0 0 0 0 0.2  0 0 0 0 0.1  0 0 0 0.16 0" /></filter>
        <filter id={`g${id}`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
        <linearGradient id={`gut${id}`} x1="0" x2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="0.46" stopColor="#3a2412" stopOpacity="0.18" /><stop offset="0.5" stopColor="#2a190c" stopOpacity="0.4" /><stop offset="0.54" stopColor="#3a2412" stopOpacity="0.14" /><stop offset="1" stopColor="#000" stopOpacity="0" /></linearGradient>
        <radialGradient id={`vig${id}`} cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#5a3a1c" stopOpacity="0.28" /></radialGradient>
        <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke={SEPIA} strokeWidth="1.8" strokeLinecap="round" /></marker>
        <marker id="arrC" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M1 1 L9 5 L1 9" fill="none" stroke={CYAN} strokeWidth="2" strokeLinecap="round" /></marker>
      </defs>
      <rect width={900} height={605} fill={PAPER} />
      {!lite && <rect width={900} height={605} filter={`url(#p${id})`} />}
      <g filter={lite ? undefined : `url(#r${id})`}><A.L /><A.R /></g>
      <rect width={900} height={605} fill={`url(#vig${id})`} />
      <rect x={380} width={140} height={605} fill={`url(#gut${id})`} />
      {ink && <g filter={`url(#g${id})`}><A.I /></g>}
    </svg>
  );
}
