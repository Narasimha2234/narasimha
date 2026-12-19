import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { ViewportNarrow, ViewportWide } from '@/components/illustrations/Viewport';
import { lighting, useMotionSafe, useScrub } from '@/lib/motion';

/**
 * Expertise, and the Eclipse Reveal surface.
 *
 * Choreography (all scroll-linked, so it scrubs forward and in reverse):
 *  1. Eclipse: this section rises over the sticky hero. The curve is the mask.
 *     The headline has no entrance of its own; the curve uncovers it.
 *  2. Handover: as the curve leaves the top of the screen its rim softens, and
 *     the Mobile drawing, already approaching, begins to draw in orange.
 *  3. Mobile assembles (outline, interface lines, orange edge top to bottom,
 *     then its text), and its strokes settle from orange to neutral.
 *  4. Web does the same a little later, with identical timing and colour.
 *
 * The surface is visible at zero scroll: it overlaps the bottom of the hero as
 * a large, asymmetric curve rising from the bottom and easing out toward the right.
 */

// Large-radius sweep: flat and off screen at the left, then rising steeply from the bottom
// near the middle and easing out toward the right edge (a convex, hill-like shoulder).
const ARC = 'M-200 200 C 380 200 560 175 700 118 C 860 54 1180 15 1560 -10';

const EclipseEdge = ({ safe }: { safe: boolean }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 45%', 'end start'] });
  // Bright while it crosses the screen, softer as it exits.
  const rim = useTransform(scrollYProgress, [0, 0.45, 1], [1, 0.9, 0.2]);
  const halo = useTransform(scrollYProgress, [0, 0.45, 1], [1, 0.7, 0]);

  return (
    <div ref={ref} aria-hidden="true" className="relative -mb-px h-[clamp(8rem,24svh,16rem)]">
      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id="rim" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0" stopColor={lighting.ember} stopOpacity="0" />
            <stop offset="0.3" stopColor={lighting.ember} stopOpacity="0.45" />
            <stop offset="0.6" stopColor={lighting.emberSoft} stopOpacity="1" />
            <stop offset="1" stopColor={lighting.ember} stopOpacity="1" />
          </linearGradient>
        </defs>
        <path d={`${ARC} V 201 H -200 Z`} fill="hsl(var(--ink-raised))" />
        <motion.g style={safe ? { opacity: halo } : undefined}>
          <path d={ARC} fill="none" stroke="url(#rim)" strokeOpacity="0.1" strokeWidth="34" vectorEffect="non-scaling-stroke" />
          <path d={ARC} fill="none" stroke="url(#rim)" strokeOpacity="0.2" strokeWidth="12" vectorEffect="non-scaling-stroke" />
        </motion.g>
        <motion.path
          d={ARC}
          fill="none"
          stroke="url(#rim)"
          strokeWidth={lighting.edgeWidth}
          vectorEffect="non-scaling-stroke"
          style={safe ? { opacity: rim } : undefined}
        />
      </svg>
    </div>
  );
};

/** One column: its own scroll window drives drawing, stroke colour and text, so Mobile leads and Web follows. */
const Assembly = ({
  safe,
  className,
  illustration,
  children,
}: {
  safe: boolean;
  className: string;
  illustration: (progress?: MotionValue<number>) => React.ReactNode;
  children: (reveal: (from: number, to: number) => React.CSSProperties | undefined) => React.ReactNode;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 92%', 'start 38%'] });
  const t1 = useScrub(scrollYProgress, 0.4, 0.75);
  const t2 = useScrub(scrollYProgress, 0.5, 0.85);
  const t3 = useScrub(scrollYProgress, 0.6, 0.95);
  const y1 = useTransform(t1, [0, 1], [10, 0]);
  const y2 = useTransform(t2, [0, 1], [10, 0]);
  const y3 = useTransform(t3, [0, 1], [10, 0]);
  const steps = [
    { opacity: t1, y: y1 },
    { opacity: t2, y: y2 },
    { opacity: t3, y: y3 },
  ];
  const reveal = (from: number, to: number) =>
    safe ? (steps[from === 0.4 ? 0 : from === 0.5 ? 1 : 2] as unknown as React.CSSProperties) : undefined;

  return (
    <div ref={ref} className={className}>
      <div className="mb-6 w-fit">
        {illustration(safe ? scrollYProgress : undefined)}
      </div>
      {children(reveal)}
    </div>
  );
};

const ExpertiseSection = () => {
  const safe = useMotionSafe();

  return (
    <div className="relative z-10 -mt-[8svh] md:-mt-[17svh]">
      <EclipseEdge safe={safe} />
      <section
        id="expertise"
        aria-labelledby="expertise-title"
        className="pb-[clamp(2.92rem,1.46rem+4.88vw,5.85rem)] pt-[clamp(1.46rem,0.98rem+2.44vw,3.41rem)]"
        style={{
          background:
            'linear-gradient(180deg, hsl(var(--ink-raised)) 0%, hsl(var(--ink-raised)) 72%, hsl(var(--ink)) 100%)',
        }}
      >
        <Container>
          <h2 id="expertise-title" className="max-w-[18ch] text-h1">
            <MaskedWords text="For the phone in your hand and the browser in front of you." gap={0.045} />
          </h2>

          <div className="mt-[clamp(1.95rem,1.46rem+2.92vw,4.39rem)] grid gap-x-[clamp(0.98rem,2.92vw,3.9rem)] gap-y-10 md:grid-cols-12">
            <Assembly
              safe={safe}
              className="md:col-span-5"
              illustration={(p) => <ViewportNarrow progress={p} className="h-[clamp(7rem,5rem+6vw,10rem)] w-auto" />}
            >
              {(reveal) => (
                <>
                  <motion.h3 style={reveal(0.4, 0.75)} className="text-h3">Mobile</motion.h3>
                  <motion.p style={reveal(0.5, 0.85)} className="mt-5 max-w-measure text-lead text-cream-soft">
                    React Native apps for Android and iOS, with native integrations and Firebase
                    services behind them.
                  </motion.p>
                  <motion.p style={reveal(0.6, 0.95)} className="mt-5 max-w-measure text-base text-cream-muted">
                    I take them all the way to the App Store and Google Play, and automate the build
                    and release so shipping stays routine.
                  </motion.p>
                </>
              )}
            </Assembly>

            <Assembly
              safe={safe}
              className="md:col-span-5 md:col-start-8 md:mt-[clamp(1.95rem,3.9vw,4.39rem)]"
              illustration={(p) => <ViewportWide progress={p} className="h-[clamp(7rem,5rem+6vw,10rem)] w-auto" />}
            >
              {(reveal) => (
                <>
                  <motion.h3 style={reveal(0.4, 0.75)} className="text-h3">Web</motion.h3>
                  <motion.p style={reveal(0.5, 0.85)} className="mt-5 max-w-measure text-lead text-cream-soft">
                    Modern web applications in React, written in TypeScript and JavaScript.
                  </motion.p>
                  <motion.p style={reveal(0.6, 0.95)} className="mt-5 max-w-measure text-base text-cream-muted">
                    Built end to end, down to the Spring Boot API they talk to. I also contribute to
                    open source.
                  </motion.p>
                </>
              )}
            </Assembly>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ExpertiseSection;
