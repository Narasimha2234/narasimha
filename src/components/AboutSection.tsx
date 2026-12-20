import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { useMotionSafe } from '@/lib/motion';

/**
 * About: a minimal personal manifesto. Three oversized words are the only major
 * visual. Each is revealed through a vertical mask as the section scrolls into view;
 * progress is a motion value, so nothing re-renders while scrolling. Reverse
 * scrolling simply plays it back. Under reduced motion everything is shown at once.
 */

type P = MotionValue<number>;

const word = 'text-[clamp(3.5rem,1.25rem+9.5vw,10rem)] font-medium leading-[0.92] tracking-[-0.045em]';
const outline = { WebkitTextStroke: '1.5px hsl(var(--cream))', color: 'transparent' } as const;

/** Vertical typographic mask: the text rises out of a clipped line box. */
const Mask = ({ p, range, safe, children }: { p: P; range: [number, number]; safe: boolean; children: ReactNode }) => {
  const y = useTransform(p, range, ['108%', '0%']);
  return (
    <span className="block overflow-hidden" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}>
      <motion.span className="block" style={safe ? { y } : undefined}>
        {children}
      </motion.span>
    </span>
  );
};

/** Subtle fade and lift for the supporting copy. */
const Soft = ({ p, range, safe, className, children }: { p: P; range: [number, number]; safe: boolean; className?: string; children: ReactNode }) => {
  const opacity = useTransform(p, range, [0, 1]);
  const y = useTransform(p, range, [14, 0]);
  return (
    <motion.div className={className} style={safe ? { opacity, y } : undefined}>
      {children}
    </motion.div>
  );
};

const AboutSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 88%', 'end 68%'] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="section-y">
      <Container>
        <h2 id="about-title" className="sr-only">
          Think. Build. Refine. I turn complex problems into simple experiences.
        </h2>

        <Soft p={p} range={[0, 0.12]} safe={safe} className="text-small tracking-[0.18em] text-cream-muted">
          ABOUT ME
        </Soft>

        <div aria-hidden="true" className="mt-5 grid gap-y-2 md:grid-cols-12 md:gap-y-0">
          {/* Think. upper left */}
          <div className="md:col-span-7 md:row-start-1">
            <Mask p={p} range={[0.06, 0.32]} safe={safe}>
              <span className={word}>
                Think<span className="text-ember">.</span>
              </span>
            </Mask>
          </div>

          {/* supporting statement: upper-right negative space */}
          <Soft
            p={p}
            range={[0.5, 0.74]}
            safe={safe}
            className="order-last mt-6 max-w-[16ch] text-h3 leading-[1.25] text-cream-soft md:order-none md:col-span-4 md:col-start-9 md:row-start-1 md:mt-3 md:justify-self-end md:text-[clamp(1.25rem,1rem+0.9vw,1.75rem)]"
          >
            I turn complex problems into simple experiences.
          </Soft>

          {/* Build. centre, outlined */}
          <div className="ml-[8vw] md:col-span-8 md:col-start-3 md:row-start-2 md:ml-0">
            <Mask p={p} range={[0.2, 0.46]} safe={safe}>
              <span className={word} style={outline}>
                Build<span style={{ WebkitTextStroke: 0 }} className="text-ember">.</span>
              </span>
            </Mask>
          </div>

          {/* Refine. lower right */}
          <div className="ml-[16vw] md:col-span-8 md:col-start-5 md:row-start-3 md:ml-0 md:text-right">
            <Mask p={p} range={[0.34, 0.6]} safe={safe}>
              <span className={word}>
                Refine<span className="text-ember">.</span>
              </span>
            </Mask>
          </div>
        </div>

        {/* MY APPROACH: lower-left negative space (sits beside Refine. on large screens) */}
        <Soft p={p} range={[0.66, 0.92]} safe={safe} className="mt-8 md:-mt-[clamp(4rem,2rem+5vw,8rem)] md:max-w-[18rem]">
          <p className="text-small tracking-[0.18em] text-cream-muted">MY APPROACH</p>
          <p className="mt-3 text-cream-soft">Clarity over complexity.</p>
          <p className="mt-1 text-cream-soft">Quality beyond the surface.</p>
        </Soft>
      </Container>
    </section>
  );
};

export default AboutSection;
