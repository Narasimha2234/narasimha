import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, motionValue, useInView, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/primitives/Container';
import { useStairEnd } from '@/components/experience/stairEnd';
import { certifications, education, type Certification } from '@/components/education/educationData';
import { duration, ease, lighting, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Education and certifications: "The Foundation".
 *
 * The orange line leaves the last step of the Experience section (from wherever
 * that really ends), runs down and across in straight segments, and stops at the
 * entrance of this section. Nothing here reveals until it has arrived. Then:
 * label, headline, supporting line, outlined year, degree, details; the foundation
 * stroke draws left to right; and only after it is drawn does each certification
 * appear, each as it enters the viewport.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/** Fades up 8–15px once `go` is true (and eases back when it turns false). */
const Rise = ({
  go,
  delay = 0,
  safe,
  className,
  children,
  as = 'div',
}: {
  go: boolean;
  delay?: number;
  safe: boolean;
  className?: string;
  children: React.ReactNode;
  as?: 'div' | 'p' | 'li';
}) => {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={safe ? { opacity: 0, y: 12 } : false}
      animate={safe ? { opacity: go ? 1 : 0, y: go ? 0 : 12 } : undefined}
      transition={go ? { duration: duration.reveal, ease: ease.expo, delay } : { duration: 0.3 }}
    >
      {children}
    </M>
  );
};

/** Typography rising from under a mask. */
const Unfold = ({
  go,
  delay = 0,
  safe,
  className,
  style,
  children,
  as: Tag = 'div',
}: {
  go: boolean;
  delay?: number;
  safe: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
  as?: 'div' | 'h2' | 'p' | 'h3';
}) => (
  <Tag className={cn('overflow-hidden', className)} style={{ ...mask, ...style }}>
    <motion.span
      className="block"
      initial={safe ? { y: '115%' } : false}
      animate={safe ? { y: go ? '0%' : '115%' } : undefined}
      transition={go ? { duration: 0.85, ease: ease.expo, delay } : { duration: 0.3 }}
    >
      {children}
    </motion.span>
  </Tag>
);

const CertRow = ({ c, i, open, safe }: { c: Certification; i: number; open: boolean; safe: boolean }) => {
  const ref = useRef<HTMLLIElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const go = open && seen;
  return (
    <li ref={ref} className="relative py-6 md:py-7">
      <motion.span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px origin-left bg-line"
        initial={safe ? { scaleX: 0 } : false}
        animate={safe ? { scaleX: go ? 1 : 0 } : undefined}
        transition={{ duration: duration.signature, ease: ease.inOut }}
      />
      <Rise go={go} safe={safe} delay={0.15} className="grid grid-cols-[2.25rem_1fr] gap-x-2 gap-y-1 md:grid-cols-12 md:items-baseline md:gap-x-[clamp(0.98rem,2.6vw,3.25rem)]">
        <p className="font-mono text-mono text-ember md:col-span-1">{String(i + 1).padStart(2, '0')}</p>
        <p className="text-lead md:col-span-5">{c.name}</p>
        <p className="col-start-2 text-cream-soft md:col-span-3 md:col-start-auto">{c.issuer}</p>
        <div className="col-start-2 flex flex-wrap items-baseline gap-x-6 text-small text-cream-muted md:col-span-3 md:col-start-auto md:justify-end">
          <p>{c.date}</p>
          {c.url && (
            <a
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tap group/link inline-flex items-center gap-1 text-cream outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span className="underline decoration-line underline-offset-[6px] group-hover/link:decoration-ember">Certificate</span>
              <span className="sr-only"> for {c.name}</span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-[250ms] ease-expo group-hover/link:-translate-y-1 group-hover/link:translate-x-1" />
            </a>
          )}
        </div>
      </Rise>
    </li>
  );
};

const EducationSection = () => {
  const safe = useMotionSafe();
  const end = useStairEnd();
  const secRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const [geo, setGeo] = useState({ w: 0, lx: 0, ly: 0, top: 0, vh: 0 });
  const version = useMemo(() => motionValue(0), []);

  const measure = useCallback(() => {
    const sec = secRef.current;
    const lab = labelRef.current;
    if (!sec || !lab) return;
    const s = sec.getBoundingClientRect();
    const l = lab.getBoundingClientRect();
    setGeo({ w: Math.round(s.width), lx: Math.round(l.left), ly: Math.round(l.top - s.top), top: Math.round(s.top + window.scrollY), vh: window.innerHeight });
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (secRef.current) ro.observe(secRef.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  // Entrance stroke: down from the stair end, across, then down to the label.
  const line = useMemo(() => {
    if (!end || !geo.w) return null;
    const y1 = clamp(geo.ly - 36, 16, 40);
    const y2 = Math.max(y1 + 10, geo.ly - 16);
    const d = `M${end.x} 0 V${end.up + y1} H${geo.lx} V${end.up + y2}`;
    const len = end.up + y1 + Math.abs(end.x - geo.lx) + (y2 - y1);
    return { d, len, up: end.up, read: end.read };
  }, [end, geo]);

  useEffect(() => {
    version.set(version.get() + 1);
  }, [line, geo.top, geo.vh, version]);

  const { scrollY } = useScroll();
  const drawn = useTransform([scrollY, version], ([v]: number[]) => {
    if (!line) return 0;
    const budget = Math.max(160, geo.vh * 0.4);
    const px = v + line.read - (geo.top - line.up);
    return clamp(px / budget, 0, 1);
  });

  // Content waits for the line. Without a measured line it simply shows.
  const [arrived, setArrived] = useState(false);
  const [near, setNear] = useState(false);
  useMotionValueEvent(drawn, 'change', (v) => setArrived((p) => (p ? v > 0.9 : v >= 0.97)));
  // Once the section itself is entering view, show it whether or not the line has finished.
  useMotionValueEvent(scrollY, 'change', (v) => {
    if (!geo.top) return;
    setNear((p) => (p ? v + geo.vh * 0.95 > geo.top : v + geo.vh * 0.8 > geo.top));
  });
  const [fallback, setFallback] = useState(false);
  useEffect(() => {
    const t = window.setTimeout(() => setFallback(true), 1500);
    return () => window.clearTimeout(t);
  }, []);
  const go = !safe || arrived || near || (!line && fallback);

  // Foundation stroke finishes before certifications begin.
  const [found, setFound] = useState(false);
  useEffect(() => {
    if (!safe) setFound(true);
    else if (!go) setFound(false);
  }, [go, safe]);

  return (
    <section ref={secRef} id="education" aria-labelledby="education-title" className="section-y relative border-t border-line">
      {line && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute left-0 z-10 overflow-visible"
          style={{ top: -line.up, height: line.up + geo.ly, width: geo.w }}
          fill="none"
        >
          <motion.path
            d={line.d}
            stroke={lighting.emberRgb}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="miter"
            style={safe ? { pathLength: drawn } : undefined}
          />
        </svg>
      )}

      <Container>
        <Rise go={go} safe={safe}>
          <p ref={labelRef} className="mb-6 text-small tracking-[0.18em] text-cream-muted">
            EDUCATION &amp; CERTIFICATIONS
          </p>
        </Rise>
        <h2 id="education-title" className="text-h1 leading-[1.02]">
          <span className="sr-only">Built on foundations.</span>
          <Unfold go={go} safe={safe} delay={0.08} as="div" className="block">
            <span aria-hidden="true">
              Built on foundations<span className="text-ember">.</span>
            </span>
          </Unfold>
        </h2>
        <Rise go={go} safe={safe} delay={0.2} className="mt-4 max-w-measure text-lead text-cream-soft">
          <p>A foundation in engineering. A commitment to learning.</p>
        </Rise>

        {/* Academic foundation */}
        <div className="mt-[clamp(1.75rem,1.25rem+2vw,3.25rem)] grid gap-x-[clamp(1.3rem,3.9vw,5.2rem)] gap-y-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Unfold go={go} safe={safe} delay={0.28} as="p" className="block">
              <span
                aria-hidden="true"
                className="text-[min(22vw,5.5rem)] font-semibold leading-[0.9] tracking-[-0.05em] text-background [-webkit-text-stroke:2.5px_hsl(var(--cream))] [paint-order:stroke_fill] md:text-[clamp(3.5rem,1.5rem+6vw,8rem)]"
              >
                {education.to}
              </span>
              <span className="sr-only">Graduated {education.to}</span>
            </Unfold>
            <Rise go={go} safe={safe} delay={0.4} className="mt-5">
              <p className="font-mono text-mono text-cream">
                {education.from} — {education.to}
              </p>
              <p className="mt-1 text-small tracking-[0.18em] text-cream-muted">GRADUATED</p>
            </Rise>
          </div>

          <div className="md:col-span-6 md:col-start-7 md:pt-3">
            <Rise go={go} safe={safe} delay={0.3}>
              <p className="text-small tracking-[0.18em] text-ember">ACADEMIC FOUNDATION</p>
            </Rise>
            <Unfold go={go} safe={safe} delay={0.36} as="h3" className="mt-4 block text-h2">
              {education.degree}
            </Unfold>
            <Rise go={go} safe={safe} delay={0.46} className="mt-2 max-w-measure text-h3 text-cream-soft">
              <p>{education.field}</p>
            </Rise>
            <Rise go={go} safe={safe} delay={0.56} className="mt-5 space-y-0.5">
              <p className="text-lead">{education.school}</p>
              <p className="text-cream-soft">{education.location}</p>
              <p className="pt-3 text-small text-cream-muted">GPA: {education.score}</p>
            </Rise>
          </div>
        </div>

        {/* Foundation stroke */}
        <motion.div
          aria-hidden="true"
          className="mt-[clamp(1.75rem,1.25rem+2vw,3rem)] h-px origin-left bg-ember"
          initial={safe ? { scaleX: 0 } : false}
          animate={safe ? { scaleX: go ? 1 : 0 } : undefined}
          transition={go ? { duration: 0.8, ease: ease.inOut, delay: 0.7 } : { duration: 0.3 }}
          onAnimationComplete={() => go && setFound(true)}
        />

        {/* Certifications */}
        <Rise go={found} safe={safe} className="mt-8 flex items-baseline justify-between gap-6">
          <h3 className="flex w-full items-baseline justify-between gap-6 text-small tracking-[0.18em]">
            <span className="text-cream-muted">CONTINUOUS LEARNING</span>
            <span className="text-cream-soft">CERTIFICATIONS</span>
          </h3>
        </Rise>
        <ol className="mt-6">
          {certifications.map((c, i) => (
            <CertRow key={`${c.name}-${i}`} c={c} i={i} open={found} safe={safe} />
          ))}
        </ol>
        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-line"
          initial={safe ? { scaleX: 0 } : false}
          animate={safe ? { scaleX: found ? 1 : 0 } : undefined}
          transition={{ duration: duration.signature, ease: ease.inOut, delay: 0.3 }}
        />
      </Container>
    </section>
  );
};

export default EducationSection;
