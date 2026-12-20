import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { cn } from '@/lib/utils';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { Canvas } from './Canvas';
import { ProjectLinks } from './ProjectLinks';
import type { Project } from './projectsData';

/**
 * The featured projects as one stage. A wide image on the left, the project's
 * words on the right, and a selector underneath whose thin ember line fills while a
 * project is on show and then moves to the next. It pauses on hover or focus and
 * when off screen, can be stopped with the Pause control, and never advances at
 * all under reduced motion. Each new image is uncovered by a wipe from a
 * different direction.
 */

const SHOWN = 'inset(0 0 0 0)';
const WIPES = ['inset(0 100% 0 0)', 'inset(100% 0 0 0)', 'inset(0 0 0 100%)'];

export const Showcase = ({ projects }: { projects: Project[] }) => {
  const safe = useMotionSafe();
  const root = useRef<HTMLDivElement>(null);
  const started = useInView(root, { once: true, amount: 0.3 });
  const onScreen = useInView(root, { amount: 0.3 });
  const [cur, setCur] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [hold, setHold] = useState(false); // hover or focus
  const [stopped, setStopped] = useState(false); // Pause control
  const n = projects.length;

  const go = useCallback(
    (i: number) => {
      if (i === cur) return;
      setPrev(cur);
      setCur(i);
    },
    [cur]
  );

  const running = safe && started && onScreen && !hold && !stopped;
  const p = projects[cur];
  const num = (i: number) => String(i + 1).padStart(2, '0');

  return (
    <div ref={root} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
      <div className="grid gap-x-[clamp(1.5rem,3.5vw,4rem)] gap-y-6 lg:grid-cols-12 lg:items-center">
        {/* stage */}
        <div className="lg:col-span-8">
          <div role="img" aria-label={`${p.title} preview`} className="relative overflow-hidden rounded-[3px] bg-ink-surface" style={{ aspectRatio: '2.1 / 1' }}>
            {prev !== null && (
              <div className="absolute inset-0" aria-hidden="true">
                <Canvas p={projects[prev]} className="h-full w-full rounded-none" position={projects[prev].title === 'UltraClips' ? '70% 50%' : undefined} />
              </div>
            )}
            <motion.div
              key={cur}
              className="absolute inset-0"
              initial={safe ? { clipPath: WIPES[cur % WIPES.length] } : false}
              animate={safe ? { clipPath: started ? SHOWN : WIPES[cur % WIPES.length] } : undefined}
              transition={{ duration: 1.1, ease: ease.inOut }}
            >
              <Canvas p={p} className="h-full w-full rounded-none" position={p.title === 'UltraClips' ? '70% 50%' : undefined} />
            </motion.div>
          </div>
        </div>

        {/* words */}
        <div className="lg:col-span-4" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={cur}
              initial={safe ? { opacity: 0, y: 14 } : false}
              animate={{ opacity: started || !safe ? 1 : 0, y: 0 }}
              exit={safe ? { opacity: 0, y: -8, transition: { duration: 0.25 } } : undefined}
              transition={{ duration: duration.reveal, ease: ease.expo, delay: safe ? 0.15 : 0 }}
              className="lg:min-h-[17rem]"
            >
              <p className="flex items-baseline gap-3 text-small text-cream-muted">
                <span className="font-mono">{num(cur)}</span>
                <span className="tracking-[0.14em]">{p.category.toUpperCase()}</span>
              </p>
              <h3 className="mt-3 text-h2">{p.title}</h3>
              <p className="mt-3 text-cream-soft">{p.description}</p>
              <p className="mt-3 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
              <ProjectLinks p={p} className="mt-3 flex flex-wrap gap-x-7" />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* selector */}
      <div className="mt-[clamp(1.25rem,1rem+1vw,2rem)] flex items-start gap-[clamp(1rem,3vw,3rem)]">
        <ol className="grid flex-1 grid-cols-3 gap-[clamp(0.75rem,2vw,2rem)]">
          {projects.map((q, i) => (
            <li key={q.title}>
              <button
                type="button"
                onClick={() => go(i)}
                aria-current={cur === i ? 'true' : undefined}
                className="group block w-full text-left outline-none"
              >
                <span aria-hidden="true" className="relative block h-px w-full bg-line">
                  {cur === i && (
                    <span
                      key={`bar-${cur}`}
                      className="story-bar absolute inset-0 bg-ember"
                      data-run={running ? 'true' : 'false'}
                      data-static={safe ? 'false' : 'true'}
                      onAnimationEnd={() => go((cur + 1) % n)}
                    />
                  )}
                </span>
                <span className="mt-3 flex items-baseline gap-3 py-1">
                  <span className={cn('font-mono text-mono transition-colors duration-ui', cur === i ? 'text-ember' : 'text-cream-muted group-hover:text-cream-soft')}>{num(i)}</span>
                  <span className={cn('text-small leading-snug transition-colors duration-ui group-focus-visible:text-ember', cur === i ? 'text-foreground' : 'text-cream-muted group-hover:text-cream-soft', 'sr-only md:not-sr-only')}>
                    {q.title}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
        {safe && (
          <button
            type="button"
            onClick={() => setStopped((v) => !v)}
            aria-pressed={stopped}
            className="tap hover-host mt-2 shrink-0 text-small text-cream-muted outline-none transition-colors duration-ui hover:text-foreground focus-visible:text-ember"
          >
            <span className="ul-draw">{stopped ? 'Play' : 'Pause'}</span>
          </button>
        )}
      </div>
    </div>
  );
};
