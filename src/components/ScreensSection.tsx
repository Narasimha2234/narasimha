import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import HelloApp from '@/components/hello/HelloApp';
import HelloCode, { typedAt } from '@/components/hello/HelloCode';
import { options, start, type Hello, type Key } from '@/components/hello/hello';
import { ease, lighting, useMotionSafe } from '@/lib/motion';

/**
 * One developer, two screens. An editor and a phone rise over the hero on the
 * orange curve. The code types itself, the phone runs it, and either one can be
 * played with: change a value and the app changes, press the app and the code does.
 */
const ARC = 'M-200 200 C 380 200 560 175 700 118 C 860 54 1180 15 1560 -10';

const ScreensSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  // They start close together and settle apart as the page scrolls.
  const codeScale = useTransform(p, [0.25, 0.9], [0.94, 1]);
  const phoneY = useTransform(p, [0.25, 0.9], ['7%', '0%']);
  const [value, setValue] = useState<Hello>(start);
  const edit = (k: Key) =>
    setValue((v) => {
      const all = options[k] as readonly (string | number)[];
      return { ...v, [k]: all[(all.indexOf(v[k]) + 1) % all.length] };
    });

  const enter = (delay: number) => ({
    initial: safe ? { y: 220, opacity: 0 } : (false as const),
    animate: { y: 0, opacity: 1 },
    transition: { duration: 1.3, ease: ease.expo, delay },
  });

  return (
    <div className="relative z-10 -mt-[30svh] pb-[clamp(6rem,13vw,13rem)] md:-mt-[37svh]">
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
        <div className="absolute inset-x-0 bottom-0 top-[calc(24svh-1px)] bg-gradient-to-b from-ink-raised to-ink" />
      </div>

      <Container className="relative">
        {/* Small screens: phone first, editor in front of its lower edge. Larger: side by side, phone in front. */}
        <div ref={ref} className="mx-auto flex max-w-[74rem] flex-col items-center pt-2 md:flex-row-reverse md:items-start md:justify-center">
          <motion.div {...enter(0.55)} className="w-[60%] max-w-[16rem] shrink-0 md:z-10 md:-ml-[5%] md:mt-[3%] md:w-[27%] md:max-w-none">
            <motion.div style={safe ? { y: phoneY } : undefined}>
              <HelloApp value={value} onHi={() => setValue((v) => ({ ...v, hi: v.hi + 1 }))} at={typedAt} />
            </motion.div>
          </motion.div>
          <motion.div {...enter(0.7)} className="relative z-10 -mt-[16%] w-full md:z-0 md:mt-0 md:w-[78%]">
            <motion.div style={safe ? { scale: codeScale } : undefined} className="origin-top md:origin-top-left">
              <HelloCode value={value} onEdit={edit} />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </div>
  );
};

export default ScreensSection;
