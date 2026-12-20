import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { ScrollWords } from '@/components/primitives/ScrollWords';
import { duration, ease, inView, rise, useMotionSafe } from '@/lib/motion';

/**
 * About. Two things only: the headline, and one statement that lights up word by
 * word as you read down. The three principles close it, quietly.
 */

const statement =
  "I'm a software engineer who enjoys turning complex problems into simple, reliable digital experiences. From the first component to the final release, I care about the details.";

const principles = [
  { title: 'Keep it simple.', text: 'Clarity over complexity.' },
  { title: 'Build it right.', text: 'Quality beyond the surface.' },
  { title: 'Keep evolving.', text: 'Always learning and refining.' },
];

const AboutSection = () => {
  const safe = useMotionSafe();
  const initial = safe ? 'hidden' : false;
  return (
    <section id="about" aria-labelledby="about-title" className="section-y border-t border-line">
      <Container>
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

        <ScrollWords
          text={statement}
          className="mt-[clamp(1.75rem,1.4rem+1.8vw,3rem)] max-w-[34ch] text-[clamp(1.5rem,1rem+2vw,2.75rem)] font-medium leading-[1.2] tracking-[-0.025em] text-foreground md:ml-[calc(100%/12*4)] md:max-w-[30ch]"
        />

        <ul className="mt-[clamp(2rem,1.5rem+2.5vw,4rem)] flex flex-wrap gap-x-[clamp(2rem,5vw,5rem)] gap-y-5 md:ml-[calc(100%/12*4)]">
          {principles.map((p, i) => (
            <motion.li
              key={p.title}
              initial={safe ? { opacity: 0, y: 12 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: duration.reveal, ease: ease.expo, delay: 0.1 + i * 0.1 }}
            >
              <p className="text-h3">{p.title}</p>
              <p className="mt-1 text-small text-cream-muted">{p.text}</p>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default AboutSection;
