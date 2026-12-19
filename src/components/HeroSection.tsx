import { useEffect, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { maskLine, rise, stagger, staggerChildren, useMotionSafe } from '@/lib/motion';

/**
 * Hero: a personal introduction. Only identity and designation.
 *
 * The section is sticky, so the Expertise section can rise over it (the
 * Eclipse Reveal). While it is being covered, the content drifts up and dims.
 */

const nameStagger = staggerChildren(stagger.base, 0.25);

const HeroSection = () => {
  const motionSafe = useMotionSafe();
  const sectionRef = useRef<HTMLElement>(null);

  /* Content drifts up and dims as the next surface covers it. */
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, (v) => {
    const h = typeof window === 'undefined' ? 800 : window.innerHeight;
    return 1 - Math.min(1, v / h) * 0.7;
  });
  const drift = useTransform(scrollY, (v) => -v * 0.14);

  /* Very soft ember light that follows the cursor (mouse only). */
  const lightX = useMotionValue(0);
  const lightY = useMotionValue(0);
  const sx = useSpring(lightX, { stiffness: 80, damping: 26, mass: 0.7 });
  const sy = useSpring(lightY, { stiffness: 80, damping: 26, mass: 0.7 });
  const light = useMotionTemplate`radial-gradient(700px circle at ${sx}px ${sy}px, hsl(var(--ember) / 0.1), transparent 62%)`;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rest = () => {
      const r = el.getBoundingClientRect();
      lightX.set(r.width * 0.72);
      lightY.set(r.height * 0.62);
    };
    rest();
    sx.jump(lightX.get());
    sy.jump(lightY.get());
    if (!motionSafe) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      lightX.set(e.clientX - r.left);
      lightY.set(e.clientY - r.top);
    };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', rest);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', rest);
    };
  }, [motionSafe, lightX, lightY, sx, sy]);

  const hidden = motionSafe ? 'hidden' : false;

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-labelledby="hero-title"
      className="sticky top-0 z-0 flex h-[100svh] flex-col justify-end overflow-hidden pb-[clamp(3.5rem,11svh,7rem)]"
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: light }} />

      <Container className="relative">
        <motion.div
          style={motionSafe ? { opacity: fade, y: drift } : undefined}
          className="[container-type:inline-size]"
        >
          <motion.div initial={hidden} animate="show" variants={nameStagger}>
            <motion.p variants={rise} className="mb-[clamp(0.75rem,2.5cqi,1.75rem)] text-[clamp(1.125rem,1.02rem+0.5vw,1.5rem)] leading-[1.5] text-cream-soft">
              Hello, I'm
            </motion.p>

            <h1
              id="hero-title"
              className="font-semibold leading-[0.9] tracking-[-0.05em] text-[clamp(3rem,21cqi,8rem)] md:text-[clamp(4rem,12.4cqi,15rem)]"
            >
              <span className="sr-only">Narasimha Odugu</span>
              <span aria-hidden="true" className="block md:inline">
                <span
                  className="inline-block overflow-hidden align-top"
                  style={{ paddingBlock: '0.06em', marginBlock: '-0.06em' }}
                >
                  <motion.span variants={maskLine} className="inline-block">
                    Narasimha
                  </motion.span>
                </span>
              </span>{' '}
              <span aria-hidden="true" className="block md:inline">
                <span
                  className="inline-block overflow-hidden align-top"
                  style={{ paddingBlock: '0.06em', marginBlock: '-0.06em' }}
                >
                  <motion.span variants={maskLine} className="inline-block">
                    Odugu<span className="text-ember">.</span>
                  </motion.span>
                </span>
              </span>
            </h1>

            <div className="mt-[clamp(1.75rem,4.5cqi,3.5rem)]">
              <div className="overflow-hidden" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}>
                <motion.p variants={maskLine} className="text-[clamp(1.375rem,1.1rem+1vw,2rem)] font-normal leading-[1.15] tracking-[-0.03em] text-foreground">
                  Mobile App &amp; Web Developer
                </motion.p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default HeroSection;
