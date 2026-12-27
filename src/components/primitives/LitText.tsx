import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useMotionSafe } from '@/lib/motion';

const Word = ({ at, from, to, children }: { at: MotionValue<number>; from: number; to: number; children: string }) => {
  const opacity = useTransform(at, [from, to], [0.22, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

/** A paragraph whose words light up as it is scrolled through, as in About. */
export const LitText = ({ text, className }: { text: string; className?: string }) => {
  const ref = useRef<HTMLParagraphElement>(null);
  const safe = useMotionSafe();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'end 48%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {safe
        ? words.map((w, i) => (
            <Word key={i} at={scrollYProgress} from={(i / words.length) * 0.9} to={(i / words.length) * 0.9 + 0.1}>
              {w}
            </Word>
          ))
        : text}
    </p>
  );
};
