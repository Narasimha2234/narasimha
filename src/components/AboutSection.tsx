import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { FlowLines } from '@/components/illustrations/FlowLines';
import { useMotionSafe, useScrub } from '@/lib/motion';

/**
 * About: an engineering philosophy, set as type. One scroll-linked timeline
 * (it scrubs forward and in reverse), in these stages:
 *   1 label and headline rise from under a mask   2-3 the flowing lines draw,
 *   orange centre first   4 description   5 divider draws   6 principles in
 *   turn   7 everything rests in its static layout.
 */

const principles = [
  { n: '01', title: 'Keep it simple.', text: 'Clarity over complexity.' },
  { n: '02', title: 'Build it right.', text: 'Quality beyond the surface.' },
  { n: '03', title: 'Keep evolving.', text: 'Always learning and refining.' },
];

/** Fade and lift, driven by a window of the section's progress. */
const useLift = (p: MotionValue<number>, from: number, to: number, distance = 14) => {
  const t = useScrub(p, from, to);
  const y = useTransform(t, [0, 1], [distance, 0]);
  return { opacity: t, y };
};

const AboutSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start 85%', 'end 60%'] });

  const head = useScrub(p, 0, 0.2);
  const headY = useTransform(head, [0, 1], ['112%', '0%']);
  const label = useLift(p, 0, 0.14, 8);
  const desc = useLift(p, 0.38, 0.56);
  const rule = useScrub(p, 0.52, 0.68);
  const pr = [useLift(p, 0.62, 0.78), useLift(p, 0.7, 0.86), useLift(p, 0.78, 0.94)];

  const mask = { paddingBlock: '0.08em', marginBlock: '-0.08em' };
  const up = (s: object) => (safe ? s : undefined);

  return (
    <section ref={ref} id="about" aria-labelledby="about-title" className="section-y border-t border-line">
      <Container>
        <motion.p style={up(label)} className="mb-6 text-small tracking-[0.18em] text-cream-muted">
          ABOUT ME
        </motion.p>

        <h2 id="about-title" className="text-h1 leading-[1.02]">
          {['I care about how', 'things work'].map((line, i) => (
            <span key={line} className="block overflow-hidden" style={mask}>
              <motion.span className="block" style={up({ y: headY })}>
                {line}
                {i === 1 && <span className="text-ember">.</span>}
              </motion.span>
            </span>
          ))}
        </h2>

        <div className="mt-[clamp(3rem,2rem+4vw,6rem)] grid items-center gap-x-[clamp(2rem,6vw,8rem)] gap-y-12 md:grid-cols-12">
          <FlowLines
            progress={safe ? p : undefined}
            className="w-full max-w-[34rem] md:col-span-6"
          />
          <motion.div style={up(desc)} className="max-w-measure space-y-5 md:col-span-5 md:col-start-8">
            <p className="text-lead text-foreground">
              I'm a software engineer who enjoys turning complex problems into simple, reliable
              digital experiences.
            </p>
            <p className="text-lead text-cream-soft">
              From the first component to the final release, I care about the details.
            </p>
          </motion.div>
        </div>

        <motion.div
          aria-hidden="true"
          className="mt-[clamp(4rem,3rem+5vw,8rem)] h-px origin-left bg-line"
          style={up({ scaleX: rule })}
        />

        <ol className="grid gap-12 pt-[clamp(2.5rem,2rem+3vw,4.5rem)] md:grid-cols-3 md:gap-x-[clamp(2rem,5vw,6rem)]">
          {principles.map((it, i) => (
            <motion.li key={it.n} style={up(pr[i])}>
              <p className="font-mono text-mono text-cream-muted">{it.n}</p>
              <h3 className="mt-4 text-h3">{it.title}</h3>
              <p className="mt-2 text-cream-soft">{it.text}</p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default AboutSection;
