import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { ExperienceCard } from '@/components/experience/ExperienceCard';
import { Stair } from '@/components/experience/Stair';
import { experiences } from '@/components/experience/experienceData';
import { setStairEnd } from '@/components/experience/stairEnd';
import { duration, ease, useMotionSafe } from '@/lib/motion';

/**
 * Experience, as a staircase. Heading and canvas are separate layers: the heading
 * stays where it is while the canvas travels. Three presentations:
 *  - camera (tablet, desktop): sticky stage, canvas moves with page scroll;
 *  - stack (phones, reduced motion, or roles too tall for the stage): a vertical
 *    staircase on ordinary scrolling. Each role steps in a little further and the
 *    orange line steps down with it, so nothing is hidden behind a sideways swipe.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

const Heading = ({ className }: { className?: string }) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  const on = safe ? (seen ? 'show' : 'hidden') : undefined;
  return (
    <div ref={ref} className={className}>
      <motion.p
        initial={safe ? 'hidden' : false}
        animate={on}
        variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: duration.reveal, ease: ease.expo }}
        className="mb-6 text-small tracking-[0.18em] text-cream-muted"
      >
        PROFESSIONAL EXPERIENCE
      </motion.p>
      <h2 id="experience-title" className="overflow-hidden text-h1 leading-[1.02]" style={mask}>
        <motion.span
          className="block"
          initial={safe ? { y: '115%' } : false}
          animate={safe ? { y: seen ? '0%' : '115%' } : undefined}
          transition={{ duration: duration.signature, ease: ease.expo, delay: 0.15 }}
        >
          Moving forward<span className="text-ember">.</span>
        </motion.span>
      </h2>
      <motion.p
        initial={safe ? { opacity: 0, y: 10 } : false}
        animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 10 } : undefined}
        transition={{ duration: duration.reveal, ease: ease.expo, delay: 0.4 }}
        className="mt-6 max-w-measure text-lead text-cream-soft"
      >
        Learning, building and growing with every role.
      </motion.p>
    </div>
  );
};

/** If the staircase ever fails to initialise, fall back to the readable list. */
class Guard extends Component<{ onFail: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onFail();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/** One role in the vertical staircase: a stepped orange line that draws, then the role. */
const StackItem = ({ e, i, last }: { e: (typeof experiences)[number]; i: number; last: boolean }) => {
  const safe = useMotionSafe();
  const step = 'min(1.6rem, 6vw)';
  const view = { once: true, margin: '0px 0px -12% 0px' } as const;
  return (
    <li className="relative" style={{ marginLeft: `calc(${step} * ${i})`, paddingLeft: '1.25rem', paddingBottom: last ? 0 : 'clamp(2.5rem,6vw,4rem)' }}>
      {/* connector: runs from the previous role's line across to this one */}
      {i > 0 && (
        <motion.span
          aria-hidden="true"
          className="absolute top-0 h-px origin-left bg-ember"
          style={{ right: '100%', width: step, marginRight: '-1px' }}
          initial={safe ? { scaleX: 0 } : false}
          whileInView={{ scaleX: 1 }}
          viewport={view}
          transition={{ duration: duration.reveal, ease: ease.inOut }}
        />
      )}
      <motion.span
        aria-hidden="true"
        className="absolute bottom-0 left-0 top-0 w-px origin-top bg-ember"
        initial={safe ? { scaleY: 0 } : false}
        whileInView={{ scaleY: 1 }}
        viewport={view}
        transition={{ duration: duration.signature, ease: ease.inOut, delay: 0.15 }}
      />
      <motion.div
        initial={safe ? { opacity: 0, y: 16 } : false}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ duration: duration.reveal, ease: ease.expo, delay: 0.35 }}
      >
        <ExperienceCard e={e} i={i} wide={false} />
      </motion.div>
    </li>
  );
};

const useNarrow = () => {
  const [narrow, setNarrow] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const f = () => setNarrow(mq.matches);
    mq.addEventListener('change', f);
    return () => mq.removeEventListener('change', f);
  }, []);
  return narrow;
};

const ExperienceSection = () => {
  const safe = useMotionSafe();
  const narrow = useNarrow();
  const [stack, setStack] = useState(false);
  const noFit = useCallback(() => setStack(true), []);

  // If the viewport changes, give the staircase another chance to fit.
  useEffect(() => {
    if (!stack) return;
    let w = window.innerWidth;
    const f = () => {
      if (window.innerWidth !== w) {
        w = window.innerWidth;
        setStack(false);
      }
    };
    window.addEventListener('resize', f);
    return () => window.removeEventListener('resize', f);
  }, [stack]);

  const sectionRef = useRef<HTMLElement>(null);
  const mode = !safe || stack || narrow || experiences.length < 2 ? 'stack' : 'camera';

  // List layout: the line leaves from the bottom of the last role's vertical line.
  useEffect(() => {
    if (mode !== 'stack') return;
    const sec = sectionRef.current;
    if (!sec) return;
    const measure = () => {
      const items = sec.querySelectorAll('ol > li');
      const last = items[items.length - 1];
      if (!last) return;
      const li = last.getBoundingClientRect();
      setStairEnd({ x: li.left + 0.5, up: Math.max(0, sec.getBoundingClientRect().bottom - li.bottom), read: window.innerHeight * 0.8 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sec);
    return () => ro.disconnect();
  }, [mode]);

  return (
    <section ref={sectionRef} id="experience" aria-labelledby="experience-title" className="border-t border-line">
      <Container>
        {mode === 'stack' && (
          <div className="section-y">
            <Heading />
            <ol className="mt-[clamp(1.46rem,0.98rem+1.95vw,2.92rem)]">
              {experiences.map((e, i) => (
                <StackItem key={`${e.period}-${i}`} e={e} i={i} last={i === experiences.length - 1} />
              ))}
            </ol>
          </div>
        )}
        {mode === 'camera' && (
          <Guard onFail={noFit}>
            <Stair
              onNoFit={noFit}
              heading={() => (
                <Heading className="shrink-0 pb-6 pt-[clamp(2.44rem,1.95rem+1.95vw,3.9rem)] lg:w-[32%] lg:self-center lg:pb-0 lg:pr-10 lg:pt-0" />
              )}
            />
          </Guard>
        )}
      </Container>
    </section>
  );
};

export default ExperienceSection;
