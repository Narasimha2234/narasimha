import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { Phone } from '@/components/devices/Devices';
import { SceneText } from './SceneText';
import { useBox } from '@/hooks/use-box';
import { usePinned } from '@/hooks/use-pinned';
import type { Project, Shot } from '@/content/portfolio';

/** Mobile project: a row of phones that steps past, one screen and one idea at a time. */
export const PhonesScene = ({ p }: { p: Project }) => {
  const pinned = usePinned();
  return pinned ? <Pinned p={p} /> : <Still p={p} />;
};

/** Holds on each screen, then moves to the next. */
const settle = (v: number, last: number) => {
  const t = Math.min(last, Math.max(0, v * (last + 1) - 0.5));
  const i = Math.floor(t);
  const f = Math.min(1, Math.max(0, (t - i - 0.2) / 0.6));
  return i + f * f * (3 - 2 * f);
};

const Slide = ({ shot, i, at, height }: { shot: Shot; i: number; at: MotionValue<number>; height: number }) => {
  const w = (height * 390) / 844;
  const x = useTransform(at, (v) => (i - v) * w * 1.12);
  const scale = useTransform(at, (v) => 1 - Math.min(1, Math.abs(i - v)) * 0.16);
  const opacity = useTransform(at, (v) => 1 - Math.min(1, Math.abs(i - v)) * 0.62);
  return (
    <motion.div style={{ x, scale, opacity, width: w, marginLeft: -w / 2 }} className="absolute left-1/2 top-1/2 -mt-[var(--half)]">
      <Phone shot={shot} />
    </motion.div>
  );
};

const Pinned = ({ p }: { p: Project }) => {
  const ref = useRef<HTMLElement>(null);
  const [stage, box] = useBox<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const last = p.phones.length - 1;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const at = useTransform(scrollYProgress, (v) => settle(v, last));
  useMotionValueEvent(at, 'change', (v) => setActive(Math.round(v)));
  const height = Math.min(box.h, 780, (box.w * 0.8 * 844) / 390);

  return (
    <article ref={ref} aria-label={p.title} className="relative h-[320vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Container className="flex h-full flex-col gap-5 pb-6 pt-20 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-[7svh]">
          <SceneText p={p} active={active} className="lg:order-2 lg:col-span-4 lg:col-start-9" />
          <div
            ref={stage}
            className="phones-stage relative min-h-0 flex-1 lg:order-1 lg:col-span-8 lg:row-start-1 lg:h-full"
            style={{ '--half': `${height / 2}px` } as React.CSSProperties}
          >
            {box.w > 0 && p.phones.map((s, i) => <Slide key={s.src} shot={s} i={i} at={at} height={height} />)}
          </div>
        </Container>
      </div>
    </article>
  );
};

const Still = ({ p }: { p: Project }) => (
  <article aria-label={p.title} className="py-16">
    <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
      <SceneText p={p} active={0} stacked className="lg:col-span-4" />
      <div className="grid grid-cols-3 gap-[3%] lg:col-span-8">
        {p.phones.map((s) => (
          <Phone key={s.src} shot={s} />
        ))}
      </div>
    </Container>
  </article>
);
