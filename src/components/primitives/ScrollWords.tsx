import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useMotionSafe } from '@/lib/motion';

const Word = ({ w, p, a, b }: { w: string; p: MotionValue<number>; a: number; b: number }) => {
  const opacity = useTransform(p, [a, b], [0.2, 1]);
  return <motion.span style={{ opacity }}>{w}</motion.span>;
};

/** Text whose words light up one after another as it scrolls through the viewport. */
export const ScrollWords = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const safe = useMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 55%'] });
  const words = text.split(' ');
  const n = words.length;
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          {safe ? <Word w={w} p={scrollYProgress} a={(i / n) * 0.85} b={(i / n) * 0.85 + 0.15} /> : w}
          {i < n - 1 ? ' ' : ''}
        </span>
      ))}
    </p>
  );
};
