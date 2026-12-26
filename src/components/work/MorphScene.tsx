import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { Browser, BrowserBar, Phone } from '@/components/devices/Devices';
import { SceneText } from './SceneText';
import { useBox } from '@/hooks/use-box';
import { usePinned } from '@/hooks/use-pinned';
import { useScrub } from '@/lib/motion';
import type { Project } from '@/content/portfolio';

/**
 * The signature scene: a phone, scrolled, becomes a browser. The web page sits
 * behind the phone screen at its final size, so widening the frame uncovers it
 * instead of stretching anything.
 */
const smooth = (v: number) => {
  const t = Math.min(1, Math.max(0, v));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

export const MorphScene = ({ p }: { p: Project }) => {
  const pinned = usePinned();
  return pinned ? <Pinned p={p} /> : <Still p={p} />;
};

const Pinned = ({ p }: { p: Project }) => {
  const ref = useRef<HTMLElement>(null);
  const [stage, box] = useBox<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => setActive(v < 0.26 ? 0 : v < 0.54 ? 1 : 2));

  const small = box.w < 560;
  const bar = small ? 32 : 36;
  const phoneH = Math.min(box.h, 760, (box.w * 0.8 * 844) / 390);
  const phoneW = (phoneH * 390) / 844;
  const webW = small ? box.w : Math.min(box.w, (box.h - bar) * 1.5);
  const webH = (small ? Math.min(box.h, webW * 1.2) : webW / 1.5 + bar);

  const swipe = useScrub(scrollYProgress, 0.18, 0.32);
  const m = useTransform(scrollYProgress, (v) => smooth((v - 0.42) / 0.34));
  const width = useTransform(m, (t) => mix(phoneW, webW, t));
  const height = useTransform(m, (t) => mix(phoneH, webH, t));
  const borderRadius = useTransform(m, (t) => mix(phoneW * 0.145, 10, t));
  const padding = useTransform(m, (t) => mix(phoneW * 0.024, 0, t));
  const innerRadius = useTransform(m, (t) => mix(phoneW * 0.126, 10, t));
  const phoneOpacity = useTransform(m, [0.01, 0.14], [1, 0]);
  const barY = useTransform(m, [0.08, 0.5], ['-100%', '0%']);
  const x1 = useTransform(swipe, [0, 1], ['0%', '-100%']);
  const x2 = useTransform(swipe, [0, 1], ['100%', '0%']);

  return (
    <article ref={ref} aria-label={p.title} className="relative h-[340vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Container className="flex h-full flex-col gap-5 pb-6 pt-20 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-[9svh]">
          <SceneText p={p} active={active} className="lg:col-span-4" />
          <div ref={stage} className="relative min-h-0 flex-1 lg:col-span-8 lg:h-full">
            {box.w > 0 && (
              <motion.div
                style={{ width, height, borderRadius, padding, x: '-50%', y: '-50%' }}
                className="device-edge absolute left-1/2 top-1/2 bg-[#0a0a0a]"
              >
                <motion.div style={{ borderRadius: innerRadius }} className="relative h-full w-full overflow-hidden bg-ink-surface">
                  <img
                    src={p.web!.src}
                    alt={p.web!.alt}
                    className="absolute left-1/2 max-w-none -translate-x-1/2 object-cover object-left-top"
                    style={{ width: webW, height: `calc(100% - ${bar}px)`, top: bar }}
                  />
                  <motion.div style={{ y: barY }} className="absolute inset-x-0 top-0">
                    <BrowserBar url={p.url} />
                  </motion.div>
                  <motion.div style={{ opacity: phoneOpacity }} className="absolute inset-0 overflow-hidden">
                    {p.phones.slice(0, 2).map((s, i) => (
                      <motion.div key={s.src} style={{ x: i ? x2 : x1 }} className="absolute inset-0">
                        <img src={s.src} alt={s.alt} className="absolute left-1/2 top-0 max-w-none -translate-x-1/2" style={{ width: phoneW }} />
                      </motion.div>
                    ))}
                  </motion.div>
                </motion.div>
              </motion.div>
            )}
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
      <div className="relative pb-[8%] lg:col-span-8">
        <Browser shot={p.web!} url={p.url} className="ml-auto w-[88%]" />
        <Phone shot={p.phones[0]} className="absolute bottom-0 left-0 w-[25%]" />
      </div>
    </Container>
  </article>
);
