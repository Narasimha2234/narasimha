import { useEffect, useRef } from 'react';
import { motion, useInView, useScroll, useSpring } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { ExperienceCard } from '@/components/experience/ExperienceCard';
import { experiences } from '@/components/experience/experienceData';
import { setStairEnd } from '@/components/experience/stairEnd';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Experience as a vertical timeline, the same on every screen. A spine runs down
 * the left; it fills with the orange line as you scroll, each role hangs off a node
 * on it, and each role rises into place as it arrives. Heading stays beside the
 * timeline on large screens and sits above it on tablets and phones.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

const Heading = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.3 });
  return (
    <div ref={ref}>
      <motion.p
        initial={safe ? { opacity: 0, y: 10 } : false}
        animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 10 } : undefined}
        transition={{ duration: duration.reveal, ease: ease.expo }}
        className="mb-4 text-small tracking-[0.18em] text-cream-muted"
      >
        PROFESSIONAL EXPERIENCE
      </motion.p>
      <h2 id="experience-title" className="overflow-hidden text-h1 leading-[1.02]" style={mask}>
        <motion.span
          className="block"
          initial={safe ? { y: '115%' } : false}
          animate={safe ? { y: seen ? '0%' : '115%' } : undefined}
          transition={{ duration: duration.signature, ease: ease.expo, delay: 0.1 }}
        >
          Moving forward<span className="text-ember">.</span>
        </motion.span>
      </h2>
      <motion.p
        initial={safe ? { opacity: 0, y: 10 } : false}
        animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 10 } : undefined}
        transition={{ duration: duration.reveal, ease: ease.expo, delay: 0.3 }}
        className="mt-4 max-w-measure text-lead text-cream-soft"
      >
        Learning, building and growing with every role.
      </motion.p>
    </div>
  );
};

const Item = ({ e, i, safe }: { e: (typeof experiences)[number]; i: number; safe: boolean }) => {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -14% 0px' });
  const on = !safe || seen;
  const current = /present/i.test(e.period);
  return (
    <li ref={ref} className="relative pb-[clamp(2.25rem,1.5rem+3vw,3.75rem)] pl-[clamp(1.5rem,1rem+2.5vw,3rem)] last:pb-0">
      {/* node on the spine */}
      <span
        aria-hidden="true"
        className={cn(
          'absolute left-0 top-[0.65rem] z-10 h-[0.7rem] w-[0.7rem] -translate-x-1/2 rounded-full border transition-[background-color,border-color,box-shadow] duration-[700ms] ease-expo',
          on ? 'border-ember bg-ember' : 'border-line bg-background',
          on && current && 'shadow-[0_0_0_5px_hsl(var(--ember)/0.18)]'
        )}
      />
      <motion.div
        initial={safe ? { opacity: 0, y: 18 } : false}
        animate={safe ? { opacity: seen ? 1 : 0, y: seen ? 0 : 18 } : undefined}
        transition={{ duration: duration.reveal, ease: ease.expo }}
      >
        <ExperienceCard e={e} i={i} />
      </motion.div>
    </li>
  );
};

const ExperienceSection = () => {
  const safe = useMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);

  // The spine fills with the page scroll.
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 75%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 32, mass: 0.4, restDelta: 0.0005 });

  // Education's entrance line continues from the bottom of the spine.
  useEffect(() => {
    const sec = sectionRef.current;
    const list = listRef.current;
    if (!sec || !list) return;
    const measure = () => {
      const l = list.getBoundingClientRect();
      setStairEnd({ x: l.left + 0.5, up: Math.max(0, sec.getBoundingClientRect().bottom - l.bottom), read: window.innerHeight * 0.75 });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sec);
    ro.observe(list);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="experience" aria-labelledby="experience-title" className="section-y border-t border-line">
      <Container>
        <div className="grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-[clamp(2rem,1.5rem+2vw,3.5rem)] lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Heading />
          </div>

          <ol ref={listRef} className="relative ml-[0.35rem] lg:col-span-8 lg:ml-0">
            {/* spine: hairline track, ember fill */}
            <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-px bg-line" />
            <motion.span
              aria-hidden="true"
              className="absolute bottom-0 left-0 top-0 w-px origin-top bg-ember"
              style={safe ? { scaleY: fill } : undefined}
            />
            {experiences.map((e, i) => (
              <Item key={`${e.period}-${i}`} e={e} i={i} safe={safe} />
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
