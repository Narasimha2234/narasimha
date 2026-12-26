import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { Roll } from '@/components/primitives/Hover';
import { useSectionGo } from '@/components/transition/PageTransition';
import { maskLine, rise, stagger, staggerChildren, useMotionSafe } from '@/lib/motion';
import resumePdf from '@/assets/narasimha.pdf';

/**
 * Hero: who and what, in one breath. The section is sticky; the two screens in
 * ScreensSection rise over it on the orange curve.
 */
const container = staggerChildren(stagger.base, 0.15);

const HeroSection = () => {
  const safe = useMotionSafe();
  const toSection = useSectionGo();
  const { scrollY } = useScroll();
  const progress = useTransform(scrollY, (v) => Math.min(1, v / window.innerHeight));
  const opacity = useTransform(progress, [0, 0.75], [1, 0]);
  const y = useTransform(progress, [0, 1], [0, -90]);

  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="sticky top-0 z-0 h-svh min-h-[34rem] overflow-hidden pt-[clamp(5.5rem,13svh,8.5rem)]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: 'radial-gradient(60% 55% at 74% 78%, hsl(var(--ember) / 0.16), transparent 70%)' }}
      />
      <Container className="relative">
        <motion.div style={safe ? { opacity, y } : undefined} className="[container-type:inline-size]">
          <motion.div initial={safe ? 'hidden' : false} animate="show" variants={container}>
            <h1 id="hero-title">
              <span className="sr-only">Narasimha Odugu, mobile app and web developer</span>
              <span
                aria-hidden="true"
                className="block text-[clamp(3rem,20.5cqi,8rem)] font-semibold leading-[0.9] tracking-[-0.055em] md:whitespace-nowrap md:text-[min(12.5cqi,25svh)]"
              >
                {['Narasimha', 'Odugu.'].map((w, i) => (
                  <span key={w} className="block overflow-hidden pb-[0.2em] pt-[0.06em] [margin-block:-0.06em_-0.2em] md:inline-block md:align-top">
                    <motion.span variants={maskLine} className="inline-block">
                      {i === 0 ? <>{w}<span className="hidden md:inline">&nbsp;</span></> : <>Odugu<span className="text-ember">.</span></>}
                    </motion.span>
                  </span>
                ))}
              </span>
            </h1>

            <div className="mt-[clamp(1.25rem,3.4svh,2.5rem)] flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <motion.p
                variants={rise}
                className="max-w-[25ch] text-[clamp(1.25rem,1rem+1vw,1.875rem)] font-medium leading-[1.2] tracking-[-0.03em]"
              >
                I build mobile apps and websites, from the first screen to the store.
              </motion.p>
              <motion.div variants={rise} className="flex items-center gap-7">
                <a
                  href="#work"
                  onClick={(e) => {
                    e.preventDefault();
                    toSection('work');
                  }}
                  className="tap pill hover-host inline-flex h-12 items-center rounded-full bg-primary px-7 font-medium text-primary-foreground"
                >
                  <Roll>See my work</Roll>
                </a>
                <a href={resumePdf} download="Narasimha-Odugu-Resume.pdf" className="tap hover-host inline-flex items-center">
                  <span className="ul-draw">
                    <Roll>Résumé</Roll>
                  </span>
                </a>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
};

export default HeroSection;
