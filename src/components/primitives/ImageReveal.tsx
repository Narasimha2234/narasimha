import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { inView, duration, ease, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Image that is uncovered by a wipe on first view, and drifts slightly inside
 * its frame as the page scrolls (parallax is optional). Plain under reduced motion.
 */
export const ImageReveal = ({
  src,
  alt,
  className,
  parallax = false,
}: {
  src: string;
  alt: string;
  className?: string;
  parallax?: boolean;
}) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);
  const drift = safe && parallax;

  return (
    <motion.div
      ref={ref}
      className={cn('overflow-hidden rounded-md bg-ink-surface', className)}
      initial={safe ? { clipPath: 'inset(0 0 100% 0)' } : false}
      whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
      viewport={inView}
      transition={{ duration: duration.signature, ease: ease.expo }}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        style={drift ? { y, scale: 1.12 } : undefined}
        className="h-full w-full object-cover transition-transform duration-signature ease-expo hover:scale-[1.03] motion-reduce:transition-none"
      />
    </motion.div>
  );
};
