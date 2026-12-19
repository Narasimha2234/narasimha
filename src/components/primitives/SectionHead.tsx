import { motion } from 'framer-motion';
import { inView, maskLine, rise, stagger, staggerChildren, useMotionSafe } from '@/lib/motion';

const group = staggerChildren(stagger.base, 0);

/** Left-aligned editorial heading: the h2 rises from under a mask, then an optional short line. */
export const SectionHead = ({ id, title, lead }: { id: string; title: string; lead?: string }) => {
  const safe = useMotionSafe();
  return (
    <motion.div
      className="mb-[clamp(1.46rem,0.98rem+1.95vw,2.92rem)]"
      initial={safe ? 'hidden' : false}
      whileInView="show"
      viewport={inView}
      variants={group}
    >
      <h2 id={id} className="text-h1">
        <span className="block overflow-hidden" style={{ paddingBlock: '0.08em', marginBlock: '-0.08em' }}>
          <motion.span variants={maskLine} className="block">
            {title}
          </motion.span>
        </span>
      </h2>
      {lead && (
        <motion.p variants={rise} className="mt-6 max-w-measure text-lead text-cream-soft">
          {lead}
        </motion.p>
      )}
    </motion.div>
  );
};
