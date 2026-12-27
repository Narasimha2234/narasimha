import { useId } from 'react';
import { motion } from 'framer-motion';
import { ease, lighting, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/** The hero's orange curve, come back as a horizon. */
const ARC = 'M-200 200 C 380 200 560 175 700 118 C 860 54 1180 15 1560 -10';

/** How far the sun stands above the horizon, in its own diameters, and how much light it gives. */
const steps = [
  { y: '68%', light: 0.3 },
  { y: '32%', light: 0.5 },
  { y: '4%', light: 0.7 },
  { y: '-30%', light: 0.9 },
  { y: '-78%', light: 1 },
];

/**
 * Fills its positioned parent. The sun climbs one step for every blank the
 * visitor completes; the last step is the message being sent.
 */
const Sunrise = ({ step, className }: { step: number; className?: string }) => {
  const id = useId();
  const safe = useMotionSafe();
  const { y, light } = steps[step];
  const transition = { duration: safe ? (step === steps.length - 1 ? 2.4 : 1.4) : 0, ease: ease.out };

  return (
    <div aria-hidden="true" data-step={step} className={cn('pointer-events-none absolute inset-0 overflow-hidden', className ?? '[--d:clamp(8.5rem,17vw,17rem)] [--h:clamp(4.5rem,14vw,13rem)]')}>
      <div className="absolute bottom-[calc(var(--h)*0.7)] left-[78%] h-0 w-0">
        <motion.div initial={false} animate={{ opacity: light }} transition={transition} className="absolute -left-[60rem] -top-[34rem] h-[68rem] w-[120rem]">
          <div className="h-full w-full bg-[radial-gradient(closest-side,hsl(var(--ember)/0.34),hsl(var(--ember)/0.12)_45%,transparent)]" />
        </motion.div>
        <motion.div initial={false} animate={{ y }} transition={transition} className="absolute left-[calc(var(--d)/-2)] top-[calc(var(--d)/-2)] h-[var(--d)] w-[var(--d)]">
          <span className="absolute -inset-[70%] rounded-full bg-[radial-gradient(closest-side,hsl(var(--ember)/0.5),hsl(var(--ember)/0.14)_60%,transparent)]" />
          <span className="absolute inset-0 rounded-full bg-gradient-to-b from-[#ff8a63] to-ember to-70%" />
        </motion.div>
      </div>

      <svg viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-[var(--h)] w-full overflow-visible">
        <defs>
          <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1440" y2="0">
            <stop offset="0" stopColor={lighting.ember} stopOpacity="0.12" />
            <stop offset="0.45" stopColor={lighting.ember} stopOpacity="0.6" />
            <stop offset="0.78" stopColor="#ffb194" />
            <stop offset="1" stopColor={lighting.ember} stopOpacity="0.7" />
          </linearGradient>
        </defs>
        <path d={`${ARC} V 201 H -200 Z`} fill="hsl(var(--ink-raised))" />
        <motion.g initial={false} animate={{ opacity: 0.35 + light * 0.65 }} transition={transition} fill="none" stroke={`url(#${id})`}>
          <path d={ARC} strokeOpacity="0.16" strokeWidth="22" vectorEffect="non-scaling-stroke" />
          <path d={ARC} strokeWidth={lighting.edgeWidth} vectorEffect="non-scaling-stroke" />
        </motion.g>
      </svg>
    </div>
  );
};

export default Sunrise;
