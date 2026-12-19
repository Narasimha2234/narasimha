import { motion, type MotionStyle } from 'framer-motion';
import { cn } from '@/lib/utils';
import type { Project } from './projectsData';

/**
 * A product canvas: the real screenshot at its own proportions when we have one,
 * otherwise a restrained neutral placeholder (no invented interface).
 * Hover (pointer devices only): the screenshot eases up by ~2.5%.
 */
export const Canvas = ({
  p,
  className,
  position = 'center',
  drift,
}: {
  p: Project;
  className?: string;
  position?: string;
  drift?: MotionStyle;
}) => (
  <div className={cn('relative overflow-hidden rounded-[3px] bg-ink-surface', className)}>
    {p.image ? (
      <motion.div className="absolute inset-x-0 top-0 h-[104%]" style={drift}>
        <img
          src={p.image.src}
          width={p.image.width}
          height={p.image.height}
          alt={`${p.title} screenshot`}
          loading="lazy"
          decoding="async"
          style={{ objectPosition: position }}
          className="h-full w-full object-cover transition-transform duration-signature ease-expo motion-reduce:transition-none [@media(hover:hover)]:group-hover/proj:scale-[1.025]"
        />
      </motion.div>
    ) : (
      <Placeholder />
    )}
  </div>
);

/** Three empty device outlines. Says what is missing instead of faking an interface. */
const Placeholder = () => (
  <div role="img" aria-label="Application screenshots to be added" className="absolute inset-0 flex flex-col items-center justify-center gap-6">
    <div className="flex items-end gap-[clamp(0.75rem,2vw,1.75rem)]">
      {[0.74, 1, 0.74].map((h, i) => (
        <div
          key={i}
          className="aspect-[9/19] rounded-[14px] border border-line"
          style={{ width: `clamp(3.5rem, ${h * 9}vw, ${h * 8.5}rem)` }}
        />
      ))}
    </div>
    <p className="text-small text-cream-muted">Screenshots to be added</p>
  </div>
);
