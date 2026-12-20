import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { ScrollWords } from '@/components/primitives/ScrollWords';
import { experiences } from '@/components/experience/experienceData';
import { duration, ease, inView, rise, useMotionSafe } from '@/lib/motion';

/**
 * About: an editorial statement. The headline masks in; the statement beside it
 * lights up word by word as you read down; facts and principles sit below in
 * hairline columns. Facts come from the portfolio's own data.
 */

const statement =
  "I'm a software engineer who enjoys turning complex problems into simple, reliable digital experiences. From the first component to the final release, I care about the details.";

const principles = [
  { n: '01', title: 'Keep it simple.', text: 'Clarity over complexity.' },
  { n: '02', title: 'Build it right.', text: 'Quality beyond the surface.' },
  { n: '03', title: 'Keep evolving.', text: 'Always learning and refining.' },
];

const current = experiences[experiences.length - 1];
const facts = [
  { k: 'Based in', v: current.location },
  { k: 'Currently', v: `${current.title}, ${current.company}` },
  { k: 'Focus', v: 'Mobile and web applications' },
];

const AboutSection = () => {
  const safe = useMotionSafe();
  const initial = safe ? 'hidden' : false;
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-t border-line">
      <Container>
        <div className="grid gap-x-[clamp(2rem,5vw,6rem)] gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <motion.p initial={initial} whileInView="show" viewport={inView} variants={rise} className="mb-4 text-small tracking-[0.18em] text-cream-muted">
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
          </div>

          <div className="lg:col-span-7 lg:pt-8">
            <ScrollWords
              text={statement}
              className="text-[clamp(1.375rem,1rem+1.5vw,2.125rem)] font-medium leading-[1.25] tracking-[-0.02em] text-foreground"
            />
          </div>
        </div>

        <motion.dl
          initial={initial}
          whileInView="show"
          viewport={inView}
          variants={rise}
          className="mt-[clamp(2rem,1.5rem+2vw,3.5rem)] grid divide-line border-y border-line sm:grid-cols-3 sm:divide-x [&>div]:py-5 sm:[&>div]:px-6 sm:[&>div:first-child]:pl-0"
        >
          {facts.map((f) => (
            <div key={f.k} className="border-b border-line last:border-b-0 sm:border-b-0">
              <dt className="text-small text-cream-muted">{f.k}</dt>
              <dd className="mt-1 text-lead">{f.v}</dd>
            </div>
          ))}
        </motion.dl>

        <ol className="mt-[clamp(1.5rem,1.2rem+1.5vw,2.5rem)] grid gap-6 md:grid-cols-3 md:gap-x-[clamp(1.5rem,3vw,3rem)]">
          {principles.map((p, i) => (
            <motion.li
              key={p.n}
              initial={safe ? { opacity: 0, y: 14 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: duration.reveal, ease: ease.expo, delay: i * 0.08 }}
              className="group"
            >
              <p className="font-mono text-mono text-cream-muted transition-colors duration-ui group-hover:text-ember">{p.n}</p>
              <h3 className="mt-3 text-h3">{p.title}</h3>
              <p className="mt-1.5 text-cream-soft">{p.text}</p>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default AboutSection;
