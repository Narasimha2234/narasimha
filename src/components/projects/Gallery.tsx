import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { Canvas } from './Canvas';
import { ProjectLinks } from './ProjectLinks';
import type { Project } from './projectsData';

/**
 * Featured projects as a sticky index beside a scrolling gallery (large screens):
 * the project's words stay in view on the left while its image passes on the right,
 * and swap as the next image reaches the middle of the screen. Below lg it is a
 * plain stack: image, then caption. No timers, no hover, no hidden content.
 */

const HIDDEN = ['inset(0 100% 0 0)', 'inset(100% 0 0 0)', 'inset(0 0 0 100%)'];
const SHOWN = 'inset(0 0 0 0)';
const num = (i: number) => String(i + 1).padStart(2, '0');

const Info = ({ p, i, total, mobile }: { p: Project; i: number; total: number; mobile?: boolean }) => (
  <div>
    <p className="flex items-baseline gap-3 text-small text-cream-muted">
      <span className="font-mono text-ember">{num(i)}</span>
      {!mobile && <span className="font-mono">/ {num(total - 1)}</span>}
      <span className="tracking-[0.14em]">{p.category.toUpperCase()}</span>
    </p>
    <h3 className="mt-3 text-[clamp(1.75rem,1.2rem+2vw,3.25rem)] font-medium leading-[1.05] tracking-[-0.035em]">{p.title}</h3>
    <p className="mt-4 max-w-measure text-cream-soft">{p.description}</p>
    <p className="mt-3 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
    <ProjectLinks p={p} className="mt-4 flex flex-wrap gap-x-7" />
  </div>
);

const Item = ({ p, i, total, register }: { p: Project; i: number; total: number; register: (el: HTMLElement | null, i: number) => void }) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const ratio = p.image ? `${p.image.width} / ${p.image.height}` : '16 / 10';
  const wipe = HIDDEN[i % HIDDEN.length];

  return (
    <li
      ref={(el) => {
        (ref as React.MutableRefObject<HTMLLIElement | null>).current = el;
        register(el, i);
      }}
      aria-label={p.title}
    >
      <motion.div
        initial={safe ? { clipPath: wipe } : false}
        animate={safe ? { clipPath: seen ? SHOWN : wipe } : undefined}
        transition={{ duration: 1.15, ease: ease.inOut }}
        style={{ aspectRatio: ratio }}
        className="overflow-hidden rounded-[3px] bg-ink-surface"
        role="img"
        aria-label={`${p.title} preview`}
      >
        <Canvas p={p} className="h-full w-full rounded-none" />
      </motion.div>

      {/* caption for stacked layouts only */}
      <motion.div
        initial={safe ? { opacity: 0, y: 14 } : false}
        animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 14 } : undefined}
        transition={{ duration: duration.reveal, ease: ease.expo, delay: 0.3 }}
        className="mt-5 lg:hidden"
      >
        <Info p={p} i={i} total={total} mobile />
      </motion.div>
    </li>
  );
};

export const Gallery = ({ projects }: { projects: Project[] }) => {
  const safe = useMotionSafe();
  const [active, setActive] = useState(0);
  const els = useRef<(HTMLElement | null)[]>([]);
  const register = (el: HTMLElement | null, i: number) => {
    els.current[i] = el;
  };

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(els.current.indexOf(e.target as HTMLElement));
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    els.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const p = projects[active];

  return (
    <div className="grid gap-x-[clamp(2rem,4vw,5rem)] lg:grid-cols-12">
      {/* sticky index (large screens) */}
      <div className="hidden lg:col-span-4 lg:block">
        <div className="sticky top-[30vh]" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active}
              initial={safe ? { opacity: 0, y: 16 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={safe ? { opacity: 0, y: -10, transition: { duration: 0.2 } } : undefined}
              transition={{ duration: duration.reveal, ease: ease.expo }}
            >
              <Info p={p} i={active} total={projects.length} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* gallery */}
      <ol className="space-y-[clamp(2.5rem,2rem+3vw,5rem)] lg:col-span-8">
        {projects.map((q, i) => (
          <Item key={q.title} p={q} i={i} total={projects.length} register={register} />
        ))}
      </ol>
    </div>
  );
};
