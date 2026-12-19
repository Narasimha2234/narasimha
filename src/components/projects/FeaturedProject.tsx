import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMotionSafe, useScrub } from '@/lib/motion';
import { Canvas } from './Canvas';
import { ProjectLinks } from './ProjectLinks';
import type { Project } from './projectsData';

/**
 * One featured project with its own scroll range. The image is uncovered by a
 * vertical mask (with a very small internal drift). Information only starts once
 * the image has started revealing: number and category, title from under a mask,
 * summary, technologies and links, in that order. All of it is scrubbed to scroll
 * so it reverses cleanly. `lag` staggers a project against its neighbour.
 */
export const FeaturedProject = ({
  p,
  n,
  canvasClass,
  position,
  lag = 0,
  className,
  infoClass,
  imageClass,
}: {
  p: Project;
  n: string;
  canvasClass: string;
  position?: string;
  lag?: number;
  className?: string;
  infoClass?: string;
  imageClass?: string;
}) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 96%', 'start 32%'] });
  const r = scrollYProgress;

  const img = useScrub(r, 0 + lag, 0.55 + lag);
  const clip = useTransform(img, (v) => `inset(0 0 ${(1 - v) * 100}% 0)`);
  const drift = useTransform(img, [0, 1], ['-4%', '0%']);

  const num = useScrub(r, 0.3 + lag, 0.5 + lag);
  const title = useScrub(r, 0.36 + lag, 0.64 + lag);
  const titleY = useTransform(title, [0, 1], ['115%', '0%']);
  const summary = useScrub(r, 0.46 + lag, 0.74 + lag);
  const summaryY = useTransform(summary, [0, 1], [10, 0]);
  const rest = useScrub(r, 0.56 + lag, 0.86 + lag);
  const restY = useTransform(rest, [0, 1], [10, 0]);
  const on = <T extends object>(s: T) => (safe ? s : undefined);

  return (
    <article ref={ref} className={cn('group/proj', className)} aria-labelledby={`proj-${n}`}>
      <motion.div style={on({ clipPath: clip })} className={imageClass}>
        <Canvas p={p} className={canvasClass} position={position} drift={safe ? { y: drift } : undefined} />
      </motion.div>
      <div className={infoClass}>
        <motion.p style={on({ opacity: num })} className="flex items-baseline gap-4 text-small text-cream-muted">
          <span className="font-mono">{n}</span>
          <span className="tracking-[0.14em]">{p.category.toUpperCase()}</span>
        </motion.p>

        <h3 id={`proj-${n}`} className="mt-4 overflow-hidden text-h2" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}>
          <motion.span style={on({ y: titleY })} className="flex items-start gap-3">
            <span>{p.title}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-[0.35em] h-[0.7em] w-[0.7em] shrink-0 text-cream-muted transition-[transform,color] duration-ui ease-expo motion-reduce:transition-none [@media(hover:hover)]:group-hover/proj:-translate-y-1 [@media(hover:hover)]:group-hover/proj:translate-x-1 [@media(hover:hover)]:group-hover/proj:text-ember"
            />
          </motion.span>
        </h3>

        <motion.p style={on({ opacity: summary, y: summaryY })} className="mt-5 max-w-measure text-lead text-cream-soft">
          {p.summary}
        </motion.p>

        <motion.div style={on({ opacity: rest, y: restY })}>
          <p className="mt-6 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
          <details className="group/d mt-5 text-small text-cream-soft">
            <summary className="tap inline-flex cursor-pointer list-none items-center text-cream underline decoration-line underline-offset-[6px] transition-colors duration-micro hover:decoration-ember [&::-webkit-details-marker]:hidden">
              About this project
            </summary>
            <p className="mt-3 max-w-measure">{p.description}</p>
          </details>
          <ProjectLinks p={p} className="mt-2 flex flex-wrap gap-x-7" />
        </motion.div>
      </div>
    </article>
  );
};
