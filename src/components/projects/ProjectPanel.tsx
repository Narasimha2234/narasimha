import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { Canvas } from './Canvas';
import { ProjectLinks } from './ProjectLinks';
import type { Project } from './projectsData';

/**
 * One featured project: the image, then a quiet caption. The image is uncovered by
 * a directional wipe; the caption follows it. Nothing is boxed.
 */

const HIDDEN = { right: 'inset(0 100% 0 0)', left: 'inset(0 0 0 100%)', up: 'inset(100% 0 0 0)' } as const;
const SHOWN = 'inset(0 0 0 0)';
const at = (delay: number) => ({ duration: duration.reveal, ease: ease.expo, delay });

export const ProjectPanel = ({
  p,
  i,
  reveal,
  position,
}: {
  p: Project;
  i: number;
  reveal: keyof typeof HIDDEN;
  position?: string;
}) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -18% 0px' });
  const n = String(i + 1).padStart(2, '0');
  const ratio = p.image ? `${p.image.width} / ${p.image.height}` : '2 / 1';
  const off = i % 2 === 1;

  return (
    <li ref={ref} className={cn('lg:col-span-7', off ? 'lg:col-start-6' : 'lg:col-start-1')}>
      <article aria-labelledby={`proj-${n}`}>
        <motion.div
          initial={safe ? { clipPath: HIDDEN[reveal] } : false}
          animate={safe ? { clipPath: seen ? SHOWN : HIDDEN[reveal] } : undefined}
          transition={{ duration: 1.25, ease: ease.inOut }}
          style={{ aspectRatio: ratio }}
          className="overflow-hidden rounded-[3px]"
        >
          <Canvas p={p} className="h-full w-full rounded-none" position={position} />
        </motion.div>

        <div className="mt-6 grid gap-x-[clamp(1.5rem,4vw,5rem)] gap-y-4 md:grid-cols-12">
          <div className="md:col-span-6">
            <motion.p
              initial={safe ? { opacity: 0 } : false}
              animate={safe ? { opacity: seen ? 1 : 0 } : undefined}
              transition={at(0.3)}
              className="flex items-baseline gap-3 text-small text-cream-muted"
            >
              <span className="font-mono">{n}</span>
              <span className="tracking-[0.14em]">{p.category.toUpperCase()}</span>
            </motion.p>
            <h3 id={`proj-${n}`} className="mt-3 overflow-hidden text-h2" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}>
              <motion.span
                className="block"
                initial={safe ? { y: '115%' } : false}
                animate={safe ? { y: seen ? '0%' : '115%' } : undefined}
                transition={{ duration: duration.signature, ease: ease.expo, delay: 0.4 }}
              >
                {p.title}
              </motion.span>
            </h3>
          </div>

          <motion.div
            initial={safe ? { opacity: 0, y: 12 } : false}
            animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 12 } : undefined}
            transition={at(0.6)}
            className="md:col-span-6"
          >
            <p className="max-w-measure text-cream-soft">{p.description}</p>
            <p className="mt-3 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
            <ProjectLinks p={p} className="mt-3 flex flex-wrap gap-x-7" />
          </motion.div>
        </div>
      </article>
    </li>
  );
};
