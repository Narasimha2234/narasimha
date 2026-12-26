import { motion } from 'framer-motion';
import { duration, ease, inView, useMotionSafe } from '@/lib/motion';

/**
 * Headline whose words rise one after another from under a mask when it scrolls
 * into view. Works however the text wraps. The full sentence is exposed to
 * assistive tech as the heading's label; the animated words are decorative.
 */
export const MaskedWords = ({
  text,
  delay = 0,
  gap = 0.05,
}: {
  text: string;
  delay?: number;
  gap?: number;
}) => {
  const safe = useMotionSafe();
  const words = text.split(' ');
  return (
    <motion.span
      initial={safe ? 'hidden' : false}
      whileInView="show"
      viewport={inView}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden align-top"
            style={{ paddingBlock: '0.1em', marginBlock: '-0.1em', paddingRight: '0.08em', marginRight: i < words.length - 1 ? '0.18em' : '-0.08em' }}
          >
            <motion.span
              className="inline-block"
              variants={{
                hidden: { y: '115%' },
                show: { y: '0%', transition: { duration: duration.reveal + 0.2, ease: ease.expo } },
              }}
            >
              {w}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.span>
  );
};
