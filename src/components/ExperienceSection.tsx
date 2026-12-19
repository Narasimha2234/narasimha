import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { ExperienceCard } from '@/components/experience/ExperienceCard';
import { Stair } from '@/components/experience/Stair';
import { experiences } from '@/components/experience/experienceData';
import { duration, ease, useMotionSafe } from '@/lib/motion';

/**
 * Experience, as a staircase. Heading and canvas are separate layers: the heading
 * stays where it is while the canvas travels. Three presentations:
 *  - camera (tablet, desktop): sticky stage, canvas moves with page scroll;
 *  - swipe (phones): native horizontal swiping between roles;
 *  - stack (reduced motion, or roles too tall for the stage): a plain readable list.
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

  const mode = !safe || stack || experiences.length < 2 ? 'stack' : narrow ? 'swipe' : 'camera';

  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line">
      <Container>
        {mode === 'stack' && (
          <div className="section-y">
            <Heading />
            <ol className="mt-[clamp(3rem,2rem+4vw,6rem)] space-y-[clamp(3rem,2rem+4vw,5rem)]">
              {experiences.map((e, i) => (
                <li
                  key={`${e.period}-${i}`}
                  className="border-l border-ember pl-6 md:max-w-[46rem]"
                  style={{ marginLeft: `min(${i * 4}rem, 12vw)` }}
                >
                  <ExperienceCard e={e} i={i} wide={false} />
                </li>
              ))}
            </ol>
          </div>
        )}
        {mode === 'swipe' && (
          <Guard onFail={noFit}>
            <div className="py-[clamp(4rem,3rem+6vw,8rem)]">
              <Stair mode="swipe" onNoFit={noFit} heading={() => <Heading />} />
            </div>
          </Guard>
        )}
        {mode === 'camera' && (
          <Guard onFail={noFit}>
            <Stair
              mode="camera"
              onNoFit={noFit}
              heading={() => (
                <Heading className="shrink-0 pb-6 pt-[clamp(5rem,4rem+4vw,8rem)] lg:w-[32%] lg:self-center lg:pb-0 lg:pr-10 lg:pt-0" />
              )}
            />
          </Guard>
        )}
      </Container>
    </section>
  );
};

export default ExperienceSection;
