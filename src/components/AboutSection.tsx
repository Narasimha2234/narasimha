import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { FlowLines } from '@/components/illustrations/FlowLines';
import { duration, ease, inView, rise, stagger, staggerChildren, useMotionSafe } from '@/lib/motion';

/**
 * About: an engineering philosophy, set as type. Each stage starts when its own
 * element scrolls into view, and plays at a steady pace (like a good page turn),
 * so it works at any scroll speed:
 *   label and headline mask in, the orange line then four neutral lines draw
 *   left to right, the description follows, the divider draws, the three
 *   principles stagger in, and everything rests in its static layout.
 */

const principles = [
  { n: '01', title: 'Keep it simple.', text: 'Clarity over complexity.' },
  { n: '02', title: 'Build it right.', text: 'Quality beyond the surface.' },
  { n: '03', title: 'Keep evolving.', text: 'Always learning and refining.' },
];

const list = staggerChildren(stagger.loose, 0.1);

const AboutSection = () => {
  const safe = useMotionSafe();
  const initial = safe ? 'hidden' : false;
  const art = useRef<SVGSVGElement>(null);
  const artInView = useInView(art, inView);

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

        <div className="mt-[clamp(3rem,2rem+4vw,6rem)] grid items-center gap-x-[clamp(2rem,6vw,8rem)] gap-y-12 md:grid-cols-12">
          <div className="md:col-span-6">
            <FlowLines
              ref={art}
              play={safe ? artInView : undefined}
              className="w-full max-w-[34rem]"
            />
          </div>
          <motion.div
            initial={initial}
            whileInView="show"
            viewport={inView}
            variants={rise}
            transition={{ delay: 0.7 }}
            className="max-w-measure space-y-5 md:col-span-5 md:col-start-8"
          >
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
          initial={safe ? { scaleX: 0 } : false}
          whileInView={{ scaleX: 1 }}
          viewport={inView}
          transition={{ duration: duration.signature, ease: ease.inOut }}
        />

        <motion.ol
          initial={initial}
          whileInView="show"
          viewport={inView}
          variants={list}
          className="grid gap-12 pt-[clamp(2.5rem,2rem+3vw,4.5rem)] md:grid-cols-3 md:gap-x-[clamp(2rem,5vw,6rem)]"
        >
          {principles.map((it) => (
            <motion.li key={it.n} variants={rise}>
              <p className="font-mono text-mono text-cream-muted">{it.n}</p>
              <h3 className="mt-4 text-h3">{it.title}</h3>
              <p className="mt-2 text-cream-soft">{it.text}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Container>
    </section>
  );
};

export default AboutSection;
