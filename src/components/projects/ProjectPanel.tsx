import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { Canvas } from './Canvas';
import { ProjectLinks } from './ProjectLinks';
import type { Project } from './projectsData';

/**
 * One featured project as a case-study panel. On large screens the panels are
 * sticky, so each one slides up over the one before it as you scroll. Inside, the
 * image is uncovered by a directional wipe and the information follows it.
 */

const HIDDEN = { right: 'inset(0 100% 0 0)', left: 'inset(0 0 0 100%)', up: 'inset(100% 0 0 0)' } as const;
const SHOWN = 'inset(0 0 0 0)';
const at = (delay: number) => ({ duration: duration.reveal, ease: ease.expo, delay });

export const ProjectPanel = ({
  p,
  i,
  reveal,
  position,
  flip,
}: {
  p: Project;
  i: number;
  reveal: keyof typeof HIDDEN;
  position?: string;
  flip?: boolean;
}) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const n = String(i + 1).padStart(2, '0');
  const ratio = p.image ? `${p.image.width} / ${p.image.height}` : '16 / 10';

  return (
    <li className="md:sticky" style={{ top: `calc(5.25rem + ${i * 0.85}rem)` }}>
      <article
        ref={ref}
        aria-labelledby={`proj-${n}`}
        className="group/proj grid gap-6 rounded-2xl border border-line bg-[hsl(var(--ink-raised))] p-5 shadow-[0_-18px_40px_-24px_rgba(0,0,0,0.9)] transition-colors duration-ui hover:border-cream/20 md:p-7 lg:grid-cols-12 lg:items-center lg:gap-x-[clamp(1.5rem,3.5vw,4rem)]"
      >
        <div className={cn('flex flex-col lg:col-span-5', flip && 'lg:order-2')}>
          <motion.div
            initial={safe ? { opacity: 0, y: 12 } : false}
            animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 12 } : undefined}
            transition={at(0.25)}
            className="flex items-center gap-3 text-small"
          >
            <span className="font-mono text-cream-muted">{n}</span>
            <span className="rounded-full border border-line px-2.5 py-0.5 tracking-[0.1em] text-cream-soft">{p.category.toUpperCase()}</span>
          </motion.div>

          <h3 id={`proj-${n}`} className="mt-4 overflow-hidden text-h2" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}>
            <motion.span
              className="block"
              initial={safe ? { y: '115%' } : false}
              animate={safe ? { y: seen ? '0%' : '115%' } : undefined}
              transition={{ duration: duration.signature, ease: ease.expo, delay: 0.3 }}
            >
              {p.title}
            </motion.span>
          </h3>

          <motion.div
            initial={safe ? { opacity: 0, y: 12 } : false}
            animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 12 } : undefined}
            transition={at(0.5)}
          >
            <p className="mt-3 max-w-measure text-cream-soft">{p.description}</p>
            <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Technologies">
              {p.technologies.map((t) => (
                <li key={t} className="rounded-full border border-line px-2.5 py-0.5 text-small text-cream-muted">
                  {t}
                </li>
              ))}
            </ul>
            <ProjectLinks p={p} className="mt-5 flex flex-wrap gap-x-7" />
          </motion.div>
        </div>

        <div className={cn('lg:col-span-7', flip && 'lg:order-1')}>
          <motion.div
            initial={safe ? { clipPath: HIDDEN[reveal] } : false}
            animate={safe ? { clipPath: seen ? SHOWN : HIDDEN[reveal] } : undefined}
            transition={{ duration: 1.2, ease: ease.inOut }}
            style={{ aspectRatio: ratio }}
            className="overflow-hidden rounded-xl border border-line"
          >
            <Canvas p={p} className="h-full w-full rounded-none" position={position} />
          </motion.div>
        </div>
      </article>
    </li>
  );
};
