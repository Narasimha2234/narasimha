import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { useMotionSafe } from '@/lib/motion';

/**
 * About: an editorial manifesto. Left column (about 55%): the three words as one
 * stacked composition with progressive indents, sized from the column width so
 * "Refine." always fits. Right column: the statement and two principles, balanced
 * against the words and separated by a static hairline. Below lg it stacks.
 *
 * Motion is one scroll-progress motion value (no re-renders); stages overlap.
 */

type P = MotionValue<number>;
type Tag = 'div' | 'p' | 'li';

const stroke = { WebkitTextStroke: 'clamp(1px, 0.011em, 2px) hsl(var(--cream))', color: 'transparent' } as const;

/** Vertical clipping mask: the line rises into place; layout never moves. */
const Mask = ({ p, range, safe, className, style, children }: { p: P; range: [number, number]; safe: boolean; className?: string; style?: React.CSSProperties; children: ReactNode }) => {
  const y = useTransform(p, range, ['108%', '0%']);
  return (
    <span className="block overflow-hidden" style={{ paddingBlock: '0.08em', marginBlock: '-0.08em' }}>
      <motion.span className={`block ${className ?? ''}`} style={safe ? { ...style, y } : style}>
        {children}
      </motion.span>
    </span>
  );
};

/** Subtle fade and small lift for supporting copy. */
const Soft = ({ p, range, safe, as = 'div', className, children }: { p: P; range: [number, number]; safe: boolean; as?: Tag; className?: string; children: ReactNode }) => {
  const opacity = useTransform(p, range, [0, 1]);
  const y = useTransform(p, range, [12, 0]);
  const M = motion[as];
  return (
    <M className={className} style={safe ? { opacity, y } : undefined}>
      {children}
    </M>
  );
};

const principles = ['Clarity over complexity.', 'Quality beyond the surface.'];

const AboutSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'end 80%'] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="section-y">
      <Container>
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-center">
          {/* manifesto */}
          <div className="lg:col-span-7 lg:pr-[clamp(2rem,4vw,4rem)] [container-type:inline-size]">
            <Soft p={p} range={[0, 0.1]} safe={safe} as="p" className="mb-5 text-small tracking-[0.18em] text-cream-muted">
              ABOUT ME
            </Soft>
            <h2
              id="about-title"
              className="text-[clamp(3.25rem,2rem+8vw,9.5rem)] font-medium leading-[0.97] tracking-[-0.05em]"
              style={{ fontSize: 'min(24cqw, 9.5rem)' }}
            >
              <Mask p={p} range={[0.04, 0.3]} safe={safe}>
                Think<span className="text-ember">.</span>
              </Mask>
              <Mask p={p} range={[0.14, 0.4]} safe={safe} className="pl-[0.1em] lg:pl-[0.4em]" style={stroke}>
                Build<span className="text-ember" style={{ WebkitTextStroke: 0 }}>.</span>
              </Mask>
              <Mask p={p} range={[0.24, 0.5]} safe={safe} className="pl-[0.2em] lg:pl-[0.8em]">
                Refine<span className="text-ember">.</span>
              </Mask>
            </h2>
          </div>

          {/* supporting content */}
          <div className="lg:col-span-5 lg:border-l lg:border-line lg:py-6 lg:pl-[clamp(2rem,4vw,4rem)]">
            <Soft p={p} range={[0.36, 0.6]} safe={safe} as="p" className="max-w-[20ch] text-[clamp(1.5rem,1.05rem+1.5vw,2.5rem)] font-medium leading-[1.2] tracking-[-0.025em] text-foreground">
              I turn complex problems into simple experiences.
            </Soft>

            <Soft p={p} range={[0.5, 0.68]} safe={safe} as="p" className="mt-[clamp(1.75rem,1.25rem+2vw,3rem)] text-small tracking-[0.18em] text-cream-muted">
              MY APPROACH
            </Soft>
            <ul className="mt-3 max-w-[26rem]">
              {principles.map((t, i) => (
                <Soft
                  key={t}
                  p={p}
                  range={[0.56 + i * 0.08, 0.78 + i * 0.08]}
                  safe={safe}
                  as="li"
                  className="flex items-baseline gap-3 border-t border-line py-3 text-cream-soft last:border-b"
                >
                  <span className="font-mono text-mono text-ember">{String(i + 1).padStart(2, '0')}</span>
                  <span aria-hidden="true" className="text-cream-muted">—</span>
                  <span>{t}</span>
                </Soft>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
