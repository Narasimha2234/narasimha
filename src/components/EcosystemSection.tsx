import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { duration, ease, inView, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Technologies: a slow ticker of everything in the toolbox above an indexed table
 * of how it is grouped. The ticker is decoration (aria-hidden); the table carries
 * the real content. Grouped from the tools listed on the original portfolio.
 */

const categories = [
  { title: 'Mobile', items: ['React Native', 'Expo', 'React Native CLI'] },
  { title: 'Web', items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'UI Engineering', items: ['Material UI', 'Tailwind CSS', 'Shadcn/UI', 'Framer Motion', 'Figma'] },
  { title: 'Architecture', items: ['Redux', 'Redux Toolkit', 'REST APIs', 'Java', 'Spring Boot', 'Hibernate', 'JDBC', 'MySQL'] },
  { title: 'Integrations', items: ['Firebase', 'Axios', 'Razorpay', 'JWT'] },
  { title: 'Build & Release', items: ['Git', 'GitHub', 'App Store', 'Google Play'] },
];

const all = Array.from(new Set(categories.flatMap((c) => c.items)));
const rowA = all.filter((_, i) => i % 2 === 0);
const rowB = all.filter((_, i) => i % 2 === 1);

const Track = ({ items, hidden }: { items: string[]; hidden?: boolean }) => (
  <div className="marquee-track" aria-hidden={hidden ? 'true' : undefined}>
    {items.map((t, i) => (
      <span key={`${t}-${i}`} className="flex items-center gap-[inherit] whitespace-nowrap">
        <span
          className={cn(
            'text-[clamp(1.5rem,1rem+2vw,2.75rem)] font-medium leading-none tracking-[-0.03em]',
            i % 2 === 0
              ? 'text-cream'
              : 'text-background [-webkit-text-stroke:1.5px_hsl(var(--cream)/0.7)] [paint-order:stroke_fill]'
          )}
        >
          {t}
        </span>
        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-ember" />
      </span>
    ))}
  </div>
);

const Ticker = ({ items, reverse }: { items: string[]; reverse?: boolean }) => (
  <div aria-hidden="true" className={cn('marquee py-2', reverse && 'rev')}>
    <Track items={items} />
    <Track items={items} hidden />
  </div>
);

const EcosystemSection = () => {
  const safe = useMotionSafe();
  return (
    <section id="skills" aria-labelledby="eco-title" className="section-y border-t border-line">
      <Container>
        <motion.p
          initial={safe ? { opacity: 0, y: 10 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: duration.reveal, ease: ease.expo }}
          className="mb-4 text-small tracking-[0.18em] text-cream-muted"
        >
          TECHNOLOGIES
        </motion.p>
        <motion.h2 id="eco-title" className="overflow-hidden text-h1" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }} initial={safe ? "hidden" : false} whileInView="show" viewport={inView}>
          <motion.span
            className="block"
            variants={{ hidden: { y: "115%" }, show: { y: "0%" } }}
            transition={{ duration: duration.signature, ease: ease.expo, delay: 0.08 }}
          >
            Tools I work with
          </motion.span>
        </motion.h2>
      </Container>

      <div className="mt-[clamp(1.5rem,1.2rem+1.5vw,2.5rem)] space-y-1">
        <Ticker items={rowA} />
        <Ticker items={rowB} reverse />
      </div>

      <Container>
        <ul className="mt-[clamp(1.75rem,1.4rem+1.8vw,3rem)] border-b border-line">
          {categories.map((c, i) => (
            <motion.li
              key={c.title}
              initial={safe ? { opacity: 0, y: 14 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: duration.reveal, ease: ease.expo, delay: (i % 3) * 0.06 }}
              className="group grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-3 border-t border-line py-5 transition-colors duration-ui hover:bg-ink-raised/60 md:grid-cols-12 md:items-baseline"
            >
              <p className="font-mono text-mono text-cream-muted transition-colors duration-ui group-hover:text-ember md:col-span-1">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="text-h3 transition-transform duration-ui ease-expo group-hover:translate-x-1.5 md:col-span-3">{c.title}</h3>
              <ul className="flex flex-wrap gap-2 md:col-span-8">
                {c.items.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-line px-3 py-1 text-small text-cream-soft transition-colors duration-ui group-hover:border-cream/25 hover:!border-ember hover:text-cream"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default EcosystemSection;
