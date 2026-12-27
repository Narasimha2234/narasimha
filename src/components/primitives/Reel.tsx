import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

/** One digit of a counter: a strip of 0 to 9 that rolls to `value`. Size it with font-size. */
export const Reel = ({ value, delay, safe, className }: { value: number; delay: number; safe: boolean; className?: string }) => (
  <span className={cn('year-reel -mr-[0.05em] block h-[1.04em] w-[0.68em] overflow-hidden', className)}>
    <motion.span
      className="block"
      initial={false}
      animate={{ y: `${-value * 1.04}em` }}
      transition={safe ? { type: 'spring', stiffness: 90, damping: 17, mass: 0.9, delay } : { duration: 0 }}
    >
      {Array.from({ length: 10 }, (_, n) => (
        <span key={n} className="flex h-[1.04em] items-center justify-center leading-none">
          {n}
        </span>
      ))}
    </motion.span>
  </span>
);
