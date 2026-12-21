import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";

function Char({ ch, index, total, progress }: { ch: string; index: number; total: number; progress: MotionValue<number> }) {
  const start = index / total;
  const end = (index + 1) / total;
  const opacity = useTransform(progress, [start, end], [0.2, 1]);
  if (ch === " ") return <>{" "}</>;
  return (
    <span className="relative inline-block">
      <span className="invisible">{ch}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }} aria-hidden>{ch}</motion.span>
    </span>
  );
}

function Word({ word, index, total, progress, last }: { word: string; index: number; total: number; progress: MotionValue<number>; last: boolean }) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0.2, 1]);
  return <><motion.span style={{ opacity }}>{word}</motion.span>{!last && " "}</>;
}

/** Character-by-character reveal driven by scroll progress. */
export default function AnimatedText({ text, className = "", style }: { text: string; className?: string; style?: React.CSSProperties }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const words = text.split(" ");
  if (/[\u0600-\u06FF]/.test(text)) {
    return (
      <p ref={ref} className={className} style={style}>
        {words.map((w, wi) => <Word key={wi} word={w} index={wi} total={words.length} progress={scrollYProgress} last={wi === words.length - 1} />)}
      </p>
    );
  }
  let i = 0;
  return (
    <p ref={ref} className={className} style={style} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden>
          <span className="inline-block whitespace-nowrap">
            {w.split("").map((c) => <Char key={i} ch={c} index={i++} total={text.length} progress={scrollYProgress} />)}
          </span>
          {wi < words.length - 1 && <Char ch=" " index={i++} total={text.length} progress={scrollYProgress} />}
        </span>
      ))}
    </p>
  );
}
