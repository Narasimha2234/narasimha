import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Roll } from '@/components/primitives/Hover';
import { cn } from '@/lib/utils';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { Canvas } from './Canvas';
import { ProjectLinks } from './ProjectLinks';
import type { Project } from './projectsData';

/**
 * One featured project. Its image is uncovered by a directional wipe when it
 * scrolls into view (`reveal` sets the direction, so the gallery is not one
 * repeated effect), and its information only follows once the image has begun:
 * number and category, title from under a mask, summary, then technologies and
 * links. The image itself never scales or drifts.
 */

const HIDDEN = {
  right: 'inset(0 100% 0 0)', // wipes left to right
  up: 'inset(100% 0 0 0)', // wipes bottom to top
} as const;
const SHOWN = 'inset(0 0 0 0)';

const wipe = { duration: 1.25, ease: ease.inOut };
const at = (delay: number) => ({ duration: duration.reveal, ease: ease.expo, delay });

export const FeaturedProject = ({
  p,
  n,
  reveal,
  canvasClass,
  position,
  className,
  infoClass,
  imageClass,
}: {
  p: Project;
  n: string;
  reveal: keyof typeof HIDDEN;
  canvasClass: string;
  position?: string;
  className?: string;
  infoClass?: string;
  imageClass?: string;
}) => {
  const safe = useMotionSafe();
  const imgRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const imgIn = useInView(imgRef, { once: true, margin: '0px 0px -18% 0px' });
  const infoIn = useInView(infoRef, { once: true, margin: '0px 0px -6% 0px' });
  const imgOn = imgIn;
  const infoOn = imgIn && infoIn; // information never precedes its image

  const state = (on: boolean) => (safe ? (on ? 'show' : 'hidden') : false);

  return (
    <article className={cn('group/proj', className)} aria-labelledby={`proj-${n}`}>
      <div ref={imgRef} className={imageClass}>
        <motion.div
          initial={safe ? { clipPath: HIDDEN[reveal] } : false}
          animate={safe ? { clipPath: imgOn ? SHOWN : HIDDEN[reveal] } : undefined}
          transition={wipe}
        >
          <Canvas p={p} className={canvasClass} position={position} />
        </motion.div>
      </div>

      <div ref={infoRef} className={infoClass}>
        <motion.p
          initial={safe ? { opacity: 0 } : false}
          animate={safe ? { opacity: infoOn ? 1 : 0 } : undefined}
          transition={at(0.1)}
          className="flex items-baseline gap-4 text-small text-cream-muted"
        >
          <span className="font-mono">{n}</span>
          <span className="tracking-[0.14em]">{p.category.toUpperCase()}</span>
        </motion.p>

        <h3 id={`proj-${n}`} className="mt-4 overflow-hidden text-h2" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}>
          <motion.span
            initial={safe ? { y: '115%' } : false}
            animate={safe ? { y: infoOn ? '0%' : '115%' } : undefined}
            transition={at(0.2)}
            className="flex items-start gap-3"
          >
            <span>{p.title}</span>
            <ArrowUpRight
              aria-hidden="true"
              className="mt-[0.35em] h-[0.7em] w-[0.7em] shrink-0 text-cream-muted transition-[transform,color] duration-ui ease-expo motion-reduce:transition-none [@media(hover:hover)]:group-hover/proj:-translate-y-1 [@media(hover:hover)]:group-hover/proj:translate-x-1 [@media(hover:hover)]:group-hover/proj:text-ember"
            />
          </motion.span>
        </h3>

        <motion.p
          initial={safe ? { opacity: 0, y: 14 } : false}
          animate={safe ? { opacity: infoOn ? 1 : 0, y: infoOn ? 0 : 14 } : undefined}
          transition={at(0.35)}
          className="mt-5 max-w-measure text-lead text-cream-soft"
        >
          {p.summary}
        </motion.p>

        <motion.div
          initial={safe ? { opacity: 0, y: 14 } : false}
          animate={safe ? { opacity: infoOn ? 1 : 0, y: infoOn ? 0 : 14 } : undefined}
          transition={at(0.5)}
        >
          <p className="mt-6 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
          <details className="mt-5 text-small text-cream-soft">
            <summary className="tap hover-host inline-flex cursor-pointer list-none items-center text-cream transition-colors duration-ui hover:text-foreground [&::-webkit-details-marker]:hidden">
              <span className="ul-draw">
                <Roll>About this project</Roll>
              </span>
            </summary>
            <p className="mt-3 max-w-measure">{p.description}</p>
          </details>
          <ProjectLinks p={p} className="mt-2 flex flex-wrap gap-x-7" />
        </motion.div>
      </div>
    </article>
  );
};
