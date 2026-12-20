import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { duration, ease, inView, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Technologies. The categories are set large; point at one (or focus it) and the
 * rest quiet down while its tools appear beside it. On phones every category shows
 * its tools directly beneath it. Grouped from the original portfolio's tools.
 */

const categories = [
  { title: 'Mobile', items: ['React Native', 'Expo', 'React Native CLI'] },
  { title: 'Web', items: ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3'] },
  { title: 'UI Engineering', items: ['Material UI', 'Tailwind CSS', 'Shadcn/UI', 'Framer Motion', 'Figma'] },
  { title: 'Architecture', items: ['Redux', 'Redux Toolkit', 'REST APIs', 'Java', 'Spring Boot', 'Hibernate', 'JDBC', 'MySQL'] },
  { title: 'Integrations', items: ['Firebase', 'Axios', 'Razorpay', 'JWT'] },
  { title: 'Build & Release', items: ['Git', 'GitHub', 'App Store', 'Google Play'] },
];

const EcosystemSection = () => {
  const safe = useMotionSafe();
  const [active, setActive] = useState(0);
  const current = categories[active];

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
        <motion.h2
          id="eco-title"
          className="overflow-hidden text-h1"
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
            Tools I work with
          </motion.span>
        </motion.h2>

        <div className="mt-[clamp(2rem,1.5rem+2.5vw,4rem)] grid gap-x-[clamp(2rem,5vw,6rem)] gap-y-8 md:grid-cols-12">
          <ul className="md:col-span-6">
            {categories.map((c, i) => (
              <motion.li
                key={c.title}
                initial={safe ? { opacity: 0, y: 16 } : false}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={inView}
                transition={{ duration: duration.reveal, ease: ease.expo, delay: i * 0.06 }}
                className="py-1"
              >
                <h3>
                  <button
                    type="button"
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    aria-pressed={active === i}
                    className={cn(
                      'group flex items-center text-left text-[clamp(1.75rem,1.2rem+2.4vw,3.25rem)] font-medium leading-[1.15] tracking-[-0.03em] outline-none transition-[opacity,transform] duration-[600ms] ease-expo focus-visible:text-ember',
                      active === i ? 'translate-x-0 opacity-100' : 'opacity-35 hover:opacity-70 md:-translate-x-0'
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'hidden h-px bg-ember transition-[width] duration-[600ms] ease-expo md:block',
                        active === i ? 'mr-4 w-8' : 'mr-0 w-0'
                      )}
                    />
                    {c.title}
                  </button>
                </h3>
                {/* phones: tools directly under each category */}
                <p className="mb-3 mt-1 text-cream-soft md:hidden">{c.items.join(', ')}</p>
              </motion.li>
            ))}
          </ul>

          <div className="hidden md:col-span-5 md:col-start-8 md:block md:pt-3" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.ul
                key={current.title}
                initial={safe ? 'hidden' : false}
                animate="show"
                exit={safe ? 'out' : undefined}
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.05 } }, out: { transition: { staggerChildren: 0.02, staggerDirection: -1 } } }}
                className="flex min-h-[9rem] flex-wrap gap-x-6 gap-y-2"
              >
                {current.items.map((t) => (
                  <motion.li
                    key={t}
                    variants={{
                      hidden: { opacity: 0, y: 10 },
                      show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: ease.expo } },
                      out: { opacity: 0, y: -6, transition: { duration: 0.2 } },
                    }}
                    className="text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] text-cream"
                  >
                    {t}
                  </motion.li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default EcosystemSection;
