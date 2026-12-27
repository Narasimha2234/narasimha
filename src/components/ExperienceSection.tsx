import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { timeline } from '@/content/portfolio';
import { useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Work and education on one timeline. A giant year stays beside the chapters and
 * rolls back digit by digit, like a counter, as each one reaches the middle.
 */
const Digit = ({ value, delay, safe }: { value: number; delay: number; safe: boolean }) => (
  <span className="year-reel block -mr-[0.05em] h-[1.04em] w-[0.68em] overflow-hidden">
    <motion.span
      className="block"
      initial={false}
      animate={{ y: `${-value * 1.04}em` }}
      transition={safe ? { type: 'spring', stiffness: 90, damping: 17, mass: 0.9, delay } : { duration: 0 }}
    >
      {Array.from({ length: 10 }, (_, n) => (
        <span key={n} className="flex h-[1.04em] items-center justify-center leading-none">
          {n}
        </span>
      ))}
    </motion.span>
  </span>
);

const ExperienceSection = () => {
  const safe = useMotionSafe();
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * (window.innerWidth < 1024 ? 0.6 : 0.55);
      let at = 0;
      rows.current.forEach((r, i) => {
        if (r && r.getBoundingClientRect().top <= line) at = i;
      });
      setActive(at);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const now = timeline[active];

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-ink">
      <Container className="pb-[clamp(5rem,3rem+7vw,11rem)] pt-[clamp(4rem,3rem+4vw,8rem)]">
        <h2 id="experience-title" className="max-w-[12ch] text-display">
          <MaskedWords text="Experience and education" />
        </h2>

        <div className="mt-8 lg:grid lg:grid-cols-12 lg:gap-x-12">
          <div aria-hidden="true" className="contents lg:col-span-6 lg:block">
            <div className="sticky top-0 z-10 -mx-[var(--gutter)] flex items-end gap-4 bg-ink px-[var(--gutter)] pb-3 pt-4 lg:mx-0 lg:block lg:h-svh lg:content-center lg:bg-transparent lg:p-0">
              <div className="-ml-[0.06em] flex text-[clamp(5rem,25vw,9rem)] font-semibold lg:text-[min(18.5vw,18rem)]">
                {String(now.from).split('').map((d, i) => (
                  <Digit key={i} value={Number(d)} delay={(3 - i) * 0.05} safe={safe} />
                ))}
              </div>
              <p className="pb-4 text-lead text-cream-soft lg:pb-0 lg:pl-2 lg:text-h2">
                to <span className={cn('transition-colors duration-ui', now.to ? 'text-foreground' : 'text-ember')}>{now.to ?? 'now'}</span>
              </p>
            </div>
          </div>

          <ol className="lg:col-span-6">
            {timeline.map((c, i) => (
              <li
                key={c.title}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className={cn(
                  'border-t border-line py-9 transition-opacity duration-reveal first:border-0 lg:flex lg:min-h-[74svh] lg:flex-col lg:justify-center lg:border-0 lg:py-0 lg:first:min-h-svh lg:last:min-h-svh',
                  safe && i !== active && 'lg:opacity-30'
                )}
              >
                <p className="text-lead text-cream-soft">
                  {c.kind}
                  <span className="sr-only">
                    , {c.from} to {c.to ?? 'now'}
                  </span>
                </p>
                <h3 className="mt-2 text-h1 leading-[1.02]">{c.title}</h3>
                <p className="mt-3 text-h3 text-ember">{c.place}</p>
                <ul className="mt-6 max-w-[34rem] space-y-3 text-lead text-cream/85 lg:mt-9 lg:space-y-4">
                  {c.points.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
