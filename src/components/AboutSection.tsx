import { motion, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { FlowLines } from '@/components/illustrations/FlowLines';
import { useArtProgress, useFlowActive, useFlowReveal } from '@/components/flow/FlowProvider';
import { duration, inView, rise, useMotionSafe } from '@/lib/motion';

/**
 * About: an engineering philosophy, set as type. The label and headline mask in
 * when they scroll into view. Everything else is driven by the master orange line
 * (see FlowProvider): the four neutral lines follow it, then the description, the
 * divider and the principles appear as it reaches each of them, and the line
 * carries on into Technologies.
 */

const principles = [
  { n: '01', title: 'Keep it simple.', text: 'Clarity over complexity.' },
  { n: '02', title: 'Build it right.', text: 'Quality beyond the surface.' },
  { n: '03', title: 'Keep evolving.', text: 'Always learning and refining.' },
];

const Principle = ({ i, n, title, text, active }: { i: number; active: boolean } & (typeof principles)[number]) => {
  const r = useFlowReveal(`p${i}`, 120);
  const y = useTransform(r, [0, 1], [14, 0]);
  return (
    <li data-flow={`pr-${i}`}>
      <motion.div style={active ? { opacity: r, y } : undefined}>
        <p className="font-mono text-mono text-cream-muted">{n}</p>
        <h3 className="mt-4 text-h3">{title}</h3>
        <p className="mt-2 text-cream-soft">{text}</p>
      </motion.div>
    </li>
  );
};

const AboutSection = () => {
  const safe = useMotionSafe();
  const active = useFlowActive();
  const initial = safe ? 'hidden' : false;

  const art = useArtProgress();
  const desc = useFlowReveal('desc', 120);
  const descY = useTransform(desc, [0, 1], [14, 0]);
  const rule = useFlowReveal('aboutRule', 260);

  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-t border-line">
      <Container>
        <motion.p
          initial={initial}
          whileInView="show"
          viewport={inView}
          variants={rise}
          className="mb-6 text-small tracking-[0.18em] text-cream-muted"
        >
          ABOUT ME
        </motion.p>

        <h2 id="about-title" className="text-h1 leading-[1.02]">
          <span className="sr-only">I care about how things work.</span>
          <span aria-hidden="true" className="block">
            <MaskedWords text="I care about how" delay={0.1} />
          </span>
          <span aria-hidden="true" className="block">
            <MaskedWords text="things work" delay={0.35} />
            <motion.span
              className="text-ember"
              initial={safe ? { opacity: 0 } : false}
              whileInView={{ opacity: 1 }}
              viewport={inView}
              transition={{ delay: 1.1, duration: duration.ui }}
            >
              .
            </motion.span>
          </span>
        </h2>

        <div className="mt-[clamp(1.46rem,0.98rem+1.95vw,2.92rem)] grid items-center gap-x-[clamp(0.98rem,2.92vw,3.9rem)] gap-y-8 md:grid-cols-12">
          <div className="md:col-span-6">
            <FlowLines progress={active ? art : undefined} className="w-full max-w-[34rem]" />
          </div>
          <div data-flow="desc" className="max-w-measure md:col-span-5 md:col-start-8">
            <motion.div style={active ? { opacity: desc, y: descY } : undefined} className="space-y-5">
              <p className="text-lead text-foreground">
                I'm a software engineer who enjoys turning complex problems into simple, reliable
                digital experiences.
              </p>
              <p className="text-lead text-cream-soft">
                From the first component to the final release, I care about the details.
              </p>
            </motion.div>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          data-flow="about-rule"
          className="mt-[clamp(1.95rem,1.46rem+2.44vw,3.9rem)] h-px origin-left bg-line"
          style={active ? { scaleX: rule } : undefined}
        />

        <ol className="grid gap-8 pt-[clamp(1.22rem,0.98rem+1.46vw,2.2rem)] md:grid-cols-3 md:gap-x-[clamp(0.98rem,2.44vw,2.92rem)]">
          {principles.map((p, i) => (
            <Principle key={p.n} i={i} active={active} {...p} />
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default AboutSection;
