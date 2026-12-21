import { useId } from "react";
import type { CaseChapter, CasePhoto, Sketch } from "../../data/siteData";

const hand = { fontFamily: '"Caveat", cursive', fontWeight: 700 } as const;
const INK = "#3a2618";

export const NoteArt = () => (
  <svg viewBox="0 0 466 392" width="100%" style={{ display: "block" }}>
    <path d="M14 22 L60 12 L110 24 L170 10 L230 22 L300 8 L360 20 L420 10 L452 30 L446 120 L456 200 L444 290 L452 360 L400 378 L340 364 L280 380 L210 366 L150 380 L90 366 L30 380 L12 340 L20 250 L10 160 L22 90Z" fill="#f3e8d2" stroke="#cdb48d" strokeWidth={2} />
    <g fill={INK} style={hand} fontSize={52}>
      <text x={44} y={104}>Note to self:</text><text x={44} y={176}>plan the failure</text><text x={44} y={236}>path before the</text><text x={44} y={296}>happy path.</text>
    </g>
  </svg>
);

export const NoteCardArt = ({ tag, text, rtl }: { tag: string; text: string; rtl?: boolean }) => (
  <svg viewBox="0 0 466 400" width="100%" style={{ display: "block" }}>
    <path d="M14 22 L60 12 L110 24 L170 10 L230 22 L300 8 L360 20 L420 10 L452 30 L446 120 L456 200 L444 290 L452 360 L400 386 L340 372 L280 388 L210 374 L150 388 L90 374 L30 388 L12 340 L20 250 L10 160 L22 90Z" fill="#f3e8d2" stroke="#cdb48d" strokeWidth={2} />
    <text x={rtl ? 420 : 44} y={84} textAnchor={rtl ? "end" : "start"} fill="#b02a20" style={hand} fontSize={44}>{tag}</text>
    <path d="M44 100 q100 -8 200 0 t160 -2" fill="none" stroke="#b02a20" strokeWidth={2.4} strokeLinecap="round" opacity={0.7} />
    <foreignObject x={36} y={116} width={394} height={250}>
      <div dir={rtl ? "rtl" : "ltr"} style={rtl ? { fontFamily: "Cairo, sans-serif", fontWeight: 700, fontSize: 30, lineHeight: 1.4, color: INK } : { ...hand, fontSize: 42, lineHeight: 1.18, color: INK }}>{text}</div>
    </foreignObject>
  </svg>
);

export const BinderArt = () => (
  <svg viewBox="0 0 448 228" width="100%" style={{ display: "block" }}>
    <path d="M70 60 C20 60 20 168 70 168 M378 60 C428 60 428 168 378 168" fill="none" stroke="#8f8f8f" strokeWidth={9} strokeLinecap="round" />
    <path d="M40 64 H408 L388 190 Q386 204 372 204 H76 Q62 204 60 190Z" fill="#17120f" />
    <path d="M70 78 H378" stroke="#4a403a" strokeWidth={6} strokeLinecap="round" />
  </svg>
);

export const BannerArt = () => (
  <svg viewBox="0 0 487 174" width="100%" style={{ display: "block" }}>
    <path d="M6 40 L74 40 L74 150 L6 150 L40 95Z" fill="#c9b184" />
    <path d="M481 40 L413 40 L413 150 L481 150 L447 95Z" fill="#c9b184" />
    <path d="M60 18 Q244 4 428 18 L428 132 Q244 146 60 132Z" fill="#efe1bd" stroke="#b79d6e" strokeWidth={2} />
    <path d="M60 132 L74 150 L74 132Z M428 132 L413 150 L413 132Z" fill="#a8905f" />
  </svg>
);

export const PinArt = () => (
  <svg viewBox="0 0 130 202" width="100%" style={{ display: "block" }}>
    <path d="M65 90 L65 196" stroke="#6b6b6b" strokeWidth={10} strokeLinecap="round" />
    <circle cx={65} cy={56} r={52} fill="#c4261b" /><circle cx={48} cy={38} r={15} fill="#ff8c7e" opacity={0.7} />
  </svg>
);

/* sketches used by polaroids and cards */
export function SketchArt({ kind, size = 100 }: { kind: Sketch; size?: number }) {
  const c = "#4b3320";
  const s = size;
  return (
    <svg viewBox="0 0 100 100" width={s} height={s} fill="none" stroke={c} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {kind === "board" && <><rect x={14} y={14} width={72} height={72} />{[0, 1, 2, 3].map((i) => [0, 1, 2, 3].map((j) => (i + j) % 2 === 0 ? <rect key={`${i}${j}`} x={14 + i * 18} y={14 + j * 18} width={18} height={18} fill={c} opacity={0.35} stroke="none" /> : null))}<path d="M36 78 v-14 q-6 -6 0 -14 q8 -2 8 -14 q-8 -2 -8 -8 h22 q0 6 -8 8 q0 12 8 14 q6 8 0 14 v14z" fill="#f3e9d3" /></>}
      {kind === "reticle" && <><circle cx={50} cy={50} r={32} /><circle cx={50} cy={50} r={3} fill={c} /><path d="M50 10 v22 M50 68 v22 M10 50 h22 M68 50 h22" /></>}
      {kind === "plane" && <><path d="M12 56 L88 28 L66 76 L52 58 L38 66 L40 52Z" fill="#f3e9d3" /><path d="M52 58 L88 28" /></>}
      {kind === "flow" && <><rect x={10} y={14} width={26} height={18} rx={4} /><rect x={62} y={40} width={26} height={18} rx={4} /><rect x={10} y={68} width={26} height={18} rx={4} /><path d="M36 23 C50 23 50 49 62 49 M62 52 C50 60 50 77 36 77" /></>}
    </svg>
  );
}

export function CardArt({ card }: { card: CaseChapter["card"] }) {
  return (
    <svg viewBox="0 0 469 329" width="100%" style={{ display: "block" }}>
      <rect x={4} y={4} width={461} height={321} rx={14} fill="#f2e6cf" stroke="#bda57d" strokeWidth={3} />
      <rect x={22} y={22} width={150} height={190} fill="#d9c8a6" stroke="#8b6a47" strokeWidth={2} />
      {card.icon === "face"
        ? <image href="/images/omar-smile.jpg" x={22} y={22} width={150} height={190} preserveAspectRatio="xMidYMid slice" style={{ filter: "sepia(.55) contrast(1.05)" }} />
        : <foreignObject x={22} y={50} width={150} height={150}><div style={{ display: "grid", placeItems: "center", height: "100%" }}><SketchArt kind={card.icon} size={120} /></div></foreignObject>}
      <text x={196} y={58} fontSize={26} fill="#a6392f" style={hand} letterSpacing={2}>{card.tag.toUpperCase()}</text>
      <text x={196} y={104} fontSize={40} fill={INK} style={hand}>{card.title}</text>
      {card.lines.map((l, i) => <text key={l} x={196} y={146 + i * 34} fontSize={27} fill="#5a4330" style={hand}>{l}</text>)}
      <path d="M22 244 H447" stroke="#bda57d" strokeWidth={2} strokeDasharray="4 6" />
      <text x={22} y={290} fontSize={26} fill="#8b6a47" style={hand}>filed: field notes · confidential</text>
      <circle cx={414} cy={276} r={26} fill="none" stroke="#a6392f" strokeWidth={3} opacity={0.7} /><path d="M402 276 l9 9 l16 -18" stroke="#a6392f" strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />
    </svg>
  );
}

export function PolaroidArt({ photo }: { photo: CasePhoto }) {
  return (
    <svg viewBox="0 0 382 419" width="100%" style={{ display: "block" }}>
      <rect x={4} y={4} width={374} height={411} fill="#fbf6ea" stroke="#d8cdb4" strokeWidth={2} />
      <rect x={28} y={28} width={326} height={290} fill="#cdbb98" />
      {photo.src
        ? <image href={photo.src} x={28} y={28} width={326} height={290} preserveAspectRatio={photo.pos === "top" ? "xMidYMin slice" : "xMidYMid slice"} style={{ filter: "sepia(.35) contrast(1.05)" }} />
        : <foreignObject x={28} y={28} width={326} height={290}><div style={{ display: "grid", placeItems: "center", height: "100%", background: "#e4d5b4" }}><SketchArt kind={photo.sketch} size={190} /></div></foreignObject>}
      <text x={191} y={378} textAnchor="middle" fontSize={44} fill={INK} style={hand}>{photo.caption}</text>
    </svg>
  );
}

export function ObjectArt({ kind }: { kind: CaseChapter["object"] }) {
  const id = useId().replace(/:/g, "");
  const g = `url(#b${id})`;
  return (
    <svg viewBox="0 0 462 462" width="100%" style={{ display: "block" }}>
      <defs><linearGradient id={`b${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f3d48a" /><stop offset="0.5" stopColor="#b8842f" /><stop offset="1" stopColor="#6f4a14" /></linearGradient></defs>
      {kind === "gear" && <><path d="M231 40 l28 0 l8 40 a150 150 0 0 1 40 17 l34 -24 l40 40 l-24 34 a150 150 0 0 1 17 40 l40 8 v56 l-40 8 a150 150 0 0 1 -17 40 l24 34 l-40 40 l-34 -24 a150 150 0 0 1 -40 17 l-8 40 h-56 l-8 -40 a150 150 0 0 1 -40 -17 l-34 24 l-40 -40 l24 -34 a150 150 0 0 1 -17 -40 l-40 -8 v-56 l40 -8 a150 150 0 0 1 17 -40 l-24 -34 l40 -40 l34 24 a150 150 0 0 1 40 -17 l8 -40z" fill={g} stroke="#4a3010" strokeWidth={6} /><circle cx={231} cy={231} r={64} fill="#2a1c0e" /><circle cx={231} cy={231} r={40} fill={g} /></>}
      {kind === "rook" && <path d="M110 60 h64 v44 h36 v-44 h42 v44 h36 v-44 h64 v110 l-34 40 v110 l44 40 v52 H100 v-52 l44 -40 V210 l-34 -40z" fill={g} stroke="#4a3010" strokeWidth={6} strokeLinejoin="round" />}
      {kind === "pad" && <><path d="M90 150 Q60 150 50 220 L36 340 Q32 400 84 396 Q112 392 130 350 L150 316 H312 L332 350 Q350 392 378 396 Q430 400 426 340 L412 220 Q402 150 372 150Z" fill={g} stroke="#4a3010" strokeWidth={6} strokeLinejoin="round" /><circle cx={140} cy={230} r={34} fill="#2a1c0e" /><circle cx={140} cy={230} r={20} fill={g} /><circle cx={322} cy={270} r={34} fill="#2a1c0e" /><circle cx={322} cy={270} r={20} fill={g} /><path d="M236 200 v50 M211 225 h50" stroke="#2a1c0e" strokeWidth={14} strokeLinecap="round" /><circle cx={360} cy={200} r={12} fill="#2a1c0e" /><circle cx={332} cy={176} r={12} fill="#2a1c0e" /></>}
      {kind === "key" && <><circle cx={140} cy={150} r={96} fill={g} stroke="#4a3010" strokeWidth={6} /><circle cx={140} cy={150} r={46} fill="#2a1c0e" /><path d="M210 214 L410 414 l30 -30 l-28 -28 l-26 26 l-24 -24 l24 -24 l-44 -44 l-50 -2z" fill={g} stroke="#4a3010" strokeWidth={6} strokeLinejoin="round" /><path d="M64 250 q-20 60 30 92 l24 -40" fill="#c4261b" stroke="#6e130c" strokeWidth={4} /></>}
    </svg>
  );
}

export function MagnifierArt() {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 275 484" width="100%" style={{ display: "block", overflow: "visible" }}>
      <defs><linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#f6dc98" /><stop offset="0.5" stopColor="#b8842f" /><stop offset="1" stopColor="#6a4512" /></linearGradient></defs>
      <path d="M137 238 L137 400" stroke="#5a3a1c" strokeWidth={44} strokeLinecap="round" />
      <rect x={115} y={236} width={44} height={46} fill={`url(#m${id})`} />
      <rect x={118} y={296} width={38} height={160} rx={18} fill="#3b2412" />
      <circle cx={137} cy={138} r={112} fill="none" stroke={`url(#m${id})`} strokeWidth={22} />
      <circle cx={137} cy={138} r={101} fill="none" stroke="#4a3010" strokeWidth={3} opacity={0.5} />
    </svg>
  );
}

export function TabArt({ dir, label }: { dir: "left" | "right"; label: string }) {
  return (
    <div className="tab-art" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
      <svg className="tab-diamond" viewBox="0 0 44 68" width={44} height={68} style={{ filter: "drop-shadow(0 4px 6px rgba(30,10,2,.45))", transition: "transform .35s cubic-bezier(.2,.9,.3,1.3)" }}>
        <path d="M22 2 42 34 22 66 2 34Z" fill="#111" stroke="#f2f2f2" strokeWidth={2.4} />
        <path d={dir === "left" ? "M26 22 15 34l11 12" : "M18 22l11 12-11 12"} fill="none" stroke="#fff" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="tab-chip" style={{ font: "800 13px 'Hanken Grotesk Variable',sans-serif", color: "#fff", background: "#111", border: "1.5px solid #ddd", borderRadius: 5, padding: "2px 7px" }}>{label}</span>
    </div>
  );
}
