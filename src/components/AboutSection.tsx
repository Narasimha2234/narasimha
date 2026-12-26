import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { about } from '@/content/portfolio';
import { ease, spring, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * About: one large paragraph with working controls set into the sentence. A live
 * clock, a phone that becomes a browser, a switch that turns the section's lights
 * off, and a button that answers. The words light up at reading pace.
 */

/** Shared shape for a control that sits on the text baseline; the hit area is larger than it looks. */
const chip =
  'relative inline-flex h-[0.92em] items-center justify-center rounded-full after:absolute after:-inset-x-1 after:-inset-y-2.5 focus-visible:!rounded-full';

const Clock = () => {
  const read = () => new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: about.timeZone });
  const [time, setTime] = useState(read);
  useEffect(() => {
    const t = window.setInterval(() => setTime(read()), 5000);
    return () => window.clearInterval(t);
  }, []);
  return <span className="whitespace-nowrap tabular-nums text-[#C93512] transition-colors duration-reveal group-data-[lights=off]:text-ember">{time}</span>;
};

/** Phone to browser, in miniature. Opens once by itself, then on tap. */
const Frame = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLButtonElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -35% 0px' });
  const [wide, setWide] = useState(false);
  useEffect(() => {
    if (!seen) return;
    const t = window.setTimeout(() => setWide(true), 500);
    return () => window.clearTimeout(t);
  }, [seen]);
  return (
    <button ref={ref} type="button" onClick={() => setWide((w) => !w)} aria-label={wide ? 'Browser. Show the phone' : 'Phone. Show the browser'} className={cn(chip, 'w-[1.5em] align-[-0.1em]')}>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ width: wide ? '1.45em' : '0.5em', borderRadius: wide ? '0.12em' : '0.15em' }}
        transition={{ duration: safe ? 0.7 : 0, ease: ease.expo }}
        className="relative block h-full overflow-hidden border-[0.055em] border-current bg-ember"
      >
        <motion.span
          initial={false}
          animate={{ height: wide ? '0.2em' : '0.09em', width: wide ? '100%' : '45%' }}
          transition={{ duration: safe ? 0.7 : 0, ease: ease.expo }}
          className="absolute left-1/2 top-0 block -translate-x-1/2 bg-current"
        />
      </motion.span>
    </button>
  );
};

const Switch = ({ on, onChange }: { on: boolean; onChange: () => void }) => (
  <button
    type="button"
    role="switch"
    aria-checked={on}
    aria-label="Lights"
    onClick={onChange}
    className={cn(chip, 'w-[1.65em] align-[-0.1em] !justify-start p-[0.09em] transition-colors duration-ui', on ? 'bg-ember' : 'bg-cream/30')}
  >
    <motion.span aria-hidden="true" initial={false} animate={{ x: on ? '0.73em' : '0em' }} transition={spring.press} className="block h-[0.74em] w-[0.74em] rounded-full bg-cream" />
  </button>
);

const Press = () => {
  const [n, setN] = useState(0);
  const label = about.pressLabels[Math.min(n, about.pressLabels.length - 1)];
  return (
    <motion.button
      type="button"
      onClick={() => setN((v) => v + 1)}
      whileTap={{ scale: 0.9, y: 3 }}
      transition={spring.press}
      className={cn(chip, 'align-[0.14em] whitespace-nowrap bg-current px-[0.42em]')}
    >
      <span aria-live="polite" className="text-[0.52em] font-medium tracking-[-0.02em] text-cream transition-colors duration-reveal group-data-[lights=off]:text-ink">
        {label}
      </span>
    </motion.button>
  );
};

const Lit = ({ i, n, p, children }: { i: number; n: number; p: MotionValue<number>; children: ReactNode }) => {
  const opacity = useTransform(p, [(i / n) * 0.92, Math.min(1, ((i + 3) / n) * 0.92 + 0.02)], [0.16, 1]);
  return <motion.span style={{ opacity }}>{children}</motion.span>;
};

const AboutSection = () => {
  const safe = useMotionSafe();
  const [lights, setLights] = useState(true);
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 82%', 'end 62%'] });

  const controls: Record<string, ReactNode> = {
    clock: <Clock />,
    frame: <Frame />,
    switch: <Switch on={lights} onChange={() => setLights((v) => !v)} />,
    press: <Press />,
  };
  // "word~{name}." becomes the word, the control and the punctuation, kept on one line.
  const parts = about.text.split(' ').map((word) => {
    const m = word.match(/^(?:(.+)~)?\{(\w+)\}(.*)$/);
    return m ? <span className="whitespace-nowrap">{m[1] && <>{m[1]}&nbsp;</>}{controls[m[2]]}{m[3]}</span> : word;
  });

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      data-lights={lights ? 'on' : 'off'}
      className={cn('group relative z-10 transition-colors duration-reveal', lights ? 'bg-cream text-ink' : 'bg-ink-surface text-cream')}
    >
      {/* the hero's curve again, now as the edge of this section */}
      <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[clamp(3rem,9vw,9rem)] w-full">
        <path d="M0 200 C 400 196 600 160 780 100 C 960 44 1200 12 1440 0 V 201 H 0 Z" className="transition-[fill] duration-reveal" fill={lights ? 'hsl(var(--cream))' : 'hsl(var(--ink-surface))'} />
      </svg>

      <Container className="pb-[clamp(4rem,3rem+5vw,8rem)] pt-[clamp(2.5rem,1.5rem+4vw,6rem)]">
        <h2 id="about-title" className="sr-only">
          About Narasimha
        </h2>
        <p ref={ref} className="max-w-[24em] text-[clamp(1.875rem,1.05rem+3.5vw,4.5rem)] font-semibold leading-[1.16] tracking-[-0.045em]">
          {Children.map(parts, (part, i) => (
            <>
              {safe ? <Lit i={i} n={parts.length} p={scrollYProgress}>{part}</Lit> : part}{' '}
            </>
          ))}
        </p>

        <div className="mt-[clamp(2.5rem,1.5rem+4vw,6rem)] grid gap-x-12 gap-y-7 md:grid-cols-2">
          {about.does.map((d) => (
            <div key={d.title} className="border-t border-ink/25 pt-5 transition-colors duration-reveal group-data-[lights=off]:border-cream/25">
              <h3 className="text-h3 font-medium">{d.title}</h3>
              <p className="mt-2 max-w-[42ch] text-lead opacity-80">{d.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
