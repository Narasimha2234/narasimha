import { motion, type Variants } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { duration, ease, inView, useMotionSafe } from '@/lib/motion';

/**
 * Technologies: three contrasting, edge-to-edge engineering layers (Create,
 * Integrate, Ship). Every tool is plain text and visible by scrolling; there is no
 * hover, tab or hidden state. Each layer reveals once, independently, when it
 * enters the viewport, and then stays.
 *
 * Ship's Fastlane, EAS, TestFlight, Vercel, build automation and release management
 * were supplied by the owner (not present in the old portfolio data).
 */

type Layer = {
  n: string;
  label: string;
  title: string;
  note: string;
  primary: string[];
  support: string[][];
  surface: string; // background
  ink: string; // primary text
  soft: string; // secondary text
};

const layers: Layer[] = [
  {
    n: '01',
    label: 'MOBILE & WEB',
    title: 'Create',
    note: 'Interfaces & experiences',
    primary: ['React Native', 'React', 'Expo'],
    support: [
      ['TypeScript', 'JavaScript', 'React Native CLI'],
      ['Material UI', 'Tailwind CSS', 'Shadcn/UI'],
      ['HTML5', 'CSS3', 'Framer Motion', 'Figma'],
    ],
    surface: 'bg-[#242220]',
    ink: 'text-[#F5EBDD]',
    soft: 'text-[#B5ADA3]',
  },
  {
    n: '02',
    label: 'DATA & SERVICES',
    title: 'Integrate',
    note: 'Architecture & integrations',
    primary: ['Redux Toolkit', 'Firebase', 'REST APIs'],
    support: [
      ['Redux', 'Axios'],
      ['Razorpay', 'JWT'],
      ['Java', 'Spring Boot', 'Hibernate'],
      ['JDBC', 'MySQL'],
    ],
    surface: 'bg-[#F5EBDD]',
    ink: 'text-[#121212]',
    soft: 'text-[#655D54]',
  },
  {
    n: '03',
    label: 'PRODUCTION',
    title: 'Ship',
    note: 'Build & release',
    primary: ['Fastlane', 'EAS', 'GitHub'],
    support: [
      ['TestFlight', 'App Store', 'Google Play'],
      ['Git', 'Vercel'],
      ['Build automation', 'Release management'],
    ],
    surface: 'bg-[#2A2723]',
    ink: 'text-[#F5EBDD]',
    soft: 'text-[#B5ADA3]',
  },
];

/* Module-level variants: stages overlap rather than wait for each other. */
const rise = (delay: number, d = 0.4): Variants => ({
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: d, ease: ease.expo, delay } },
});
const labelV = rise(0.05, 0.4);
const noteV = rise(0.3, 0.4);
const headV: Variants = {
  hidden: { y: '112%' },
  show: { y: '0%', transition: { duration: 0.65, ease: ease.expo, delay: 0.12 } },
};
const listV: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.055, delayChildren: 0.34 } },
};
const lineV: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.42, ease: ease.expo } },
};

const LayerBlock = ({ l, safe }: { l: Layer; safe: boolean }) => (
  <article aria-labelledby={`layer-${l.n}`} className={`relative overflow-hidden ${l.surface} ${l.ink}`}>
    {/* oversized, near-invisible number */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[-0.12em] right-[2vw] select-none font-medium leading-none tracking-[-0.06em] opacity-[0.04] text-[clamp(5.5rem,3rem+16vw,13rem)]"
    >
      {l.n}
    </span>

    <Container className="relative">
      <motion.div
        className="grid gap-x-[clamp(2rem,4vw,5rem)] gap-y-6 py-[clamp(2.25rem,1.75rem+2.2vw,3.75rem)] lg:grid-cols-[minmax(0,45fr)_minmax(0,55fr)]"
        initial={safe ? 'hidden' : false}
        whileInView="show"
        viewport={inView}
      >
        <div className="[container-type:inline-size]">
          <motion.p variants={labelV} className="text-small tracking-[0.18em]">
            <span className={l.soft}>
              {l.n} / {l.label}
            </span>
          </motion.p>
          <h3
            id={`layer-${l.n}`}
            className="mt-4 overflow-hidden font-medium leading-[1] tracking-[-0.05em]"
            style={{ fontSize: 'min(20cqw, 6rem)', paddingBlock: '0.08em', marginBlock: '-0.08em' }}
          >
            <motion.span variants={headV} className="block">
              {l.title}
              <span className="text-ember">.</span>
            </motion.span>
          </h3>
          <motion.p variants={noteV} className={`mt-4 ${l.soft}`}>
            {l.note}
          </motion.p>
        </div>

        <motion.div variants={listV} className="lg:self-center">
          <motion.ul variants={listV}>
            <motion.li
              variants={lineV}
              className="text-[clamp(1.25rem,1rem+1.1vw,1.875rem)] font-medium leading-[1.2] tracking-[-0.025em]"
            >
              {l.primary.join(' · ')}
            </motion.li>
          </motion.ul>
          <motion.ul variants={listV} className={`mt-[clamp(1rem,0.8rem+0.8vw,1.5rem)] space-y-1.5 text-[clamp(0.9375rem,0.9rem+0.25vw,1.0625rem)] leading-[1.45] ${l.soft}`}>
            {l.support.map((row) => (
              <motion.li key={row.join()} variants={lineV}>
                {row.join(' · ')}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </Container>
  </article>
);

const EcosystemSection = () => {
  const safe = useMotionSafe();
  return (
    <section id="skills" aria-labelledby="eco-title">
      <Container className="section-y !pb-[clamp(2rem,1.5rem+2vw,3.5rem)]">
        <motion.p
          initial={safe ? { opacity: 0, y: 10 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: duration.reveal, ease: ease.expo }}
          className="mb-4 text-small tracking-[0.18em] text-cream-muted"
        >
          TECHNOLOGIES
        </motion.p>
        <motion.h2
          id="eco-title"
          className="overflow-hidden text-h1 leading-[1.02]"
          style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}
          initial={safe ? 'hidden' : false}
          whileInView="show"
          viewport={inView}
        >
          <motion.span
            className="block"
            variants={{ hidden: { y: '115%' }, show: { y: '0%' } }}
            transition={{ duration: duration.signature, ease: ease.expo, delay: 0.08 }}
          >
            From code to release<span className="text-ember">.</span>
          </motion.span>
        </motion.h2>
      </Container>

      {layers.map((l) => (
        <LayerBlock key={l.n} l={l} safe={safe} />
      ))}
    </section>
  );
};

export default EcosystemSection;
