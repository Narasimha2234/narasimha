import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { Browser, Phone } from '@/components/devices/Devices';
import { projects } from '@/content/portfolio';
import { ease, lighting, useMotionSafe } from '@/lib/motion';

/**
 * One developer, two screens. A browser and a phone rise over the hero on the
 * orange curve, start apart, and come together as the page scrolls.
 */
const ARC = 'M-200 200 C 380 200 560 175 700 118 C 860 54 1180 15 1560 -10';

const ScreensSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  // At rest the browser is small and the phone stands in front of it; scrolling opens them out.
  const browserScale = useTransform(p, [0.25, 0.9], [0.8, 1]);
  const browserX = useTransform(p, [0.25, 0.9], ['-5%', '0%']);
  const phoneY = useTransform(p, [0.25, 0.9], ['-38%', '0%']);
  const phoneX = useTransform(p, [0.25, 0.9], ['22%', '0%']);
  const lead = projects.find((x) => x.kind === 'both') ?? projects[0];

  const enter = (delay: number) => ({
    initial: safe ? { y: 220, opacity: 0 } : (false as const),
    animate: { y: 0, opacity: 1 },
    transition: { duration: 1.3, ease: ease.expo, delay },
  });

  return (
    <div className="relative z-10 -mt-[30svh] md:-mt-[37svh]">
      {/* curve and the surface below it */}
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[-7svh]">
        <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[24svh] w-full overflow-visible">
          <defs>
            <linearGradient id="rim" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
              <stop offset="0" stopColor={lighting.ember} stopOpacity="0" />
              <stop offset="0.35" stopColor={lighting.ember} stopOpacity="0.6" />
              <stop offset="1" stopColor={lighting.ember} />
            </linearGradient>
          </defs>
          <path d={`${ARC} V 201 H -200 Z`} fill="hsl(var(--ink-raised))" />
          <path d={ARC} fill="none" stroke="url(#rim)" strokeOpacity="0.16" strokeWidth="22" vectorEffect="non-scaling-stroke" />
          <path d={ARC} fill="none" stroke="url(#rim)" strokeWidth={lighting.edgeWidth} vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="absolute inset-x-0 bottom-0 top-[calc(24svh-1px)] bg-gradient-to-b from-ink-raised via-ink-raised to-ink" />
      </div>

      <Container className="relative">
        <div ref={ref} className="relative mx-auto max-w-[72rem] pb-[9%] pt-2">
          <motion.div {...enter(0.55)}>
            <motion.div style={safe ? { x: browserX, scale: browserScale } : undefined} className="ml-auto w-[88%] origin-top md:w-[86%]">
              <Browser shot={lead.web!} url={lead.url} eager />
            </motion.div>
          </motion.div>
          <motion.div {...enter(0.75)} className="absolute bottom-0 left-0 w-[29%] md:w-[23%]">
            <motion.div style={safe ? { x: phoneX, y: phoneY } : undefined}>
              <Phone shot={lead.phones[0]} eager />
            </motion.div>
          </motion.div>
        </div>
      </Container>

      <section aria-labelledby="screens-title" className="relative">
        <Container className="grid gap-x-12 gap-y-8 pb-[clamp(4rem,3rem+5vw,8rem)] pt-[clamp(3.5rem,2.5rem+4vw,7rem)] lg:grid-cols-12">
          <h2 id="screens-title" className="max-w-[16ch] text-h1 lg:col-span-7">
            For the phone in your hand and the browser in front of you.
          </h2>
          <div className="space-y-5 text-lead text-cream-soft lg:col-span-5 lg:pt-2">
            <p>
              <span className="text-foreground">On mobile,</span> I build React Native apps for Android and iOS and take them through release on both stores.
            </p>
            <p>
              <span className="text-foreground">On the web,</span> I build React applications in TypeScript, down to the API they talk to.
            </p>
          </div>
        </Container>
      </section>
    </div>
  );
};

export default ScreensSection;
