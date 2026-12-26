import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { Browser, BrowserBar } from '@/components/devices/Devices';
import { CaseLink } from './SceneText';
import { useBox } from '@/hooks/use-box';
import { usePinned } from '@/hooks/use-pinned';
import type { Project } from '@/content/portfolio';

/** Web project: a wide browser window whose page scrolls as you do. */
const Words = ({ p }: { p: Project }) => (
  <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
    <div>
      <p className="text-small text-cream-soft">
        {p.platform}, {p.year}
      </p>
      <h3 className="mt-1 text-[clamp(2.25rem,1.4rem+3.2vw,4.75rem)] font-semibold leading-[1] tracking-[-0.05em]">{p.title}</h3>
    </div>
    <div className="max-w-[44ch] lg:pb-1">
      <p className="text-cream-soft">{p.summary}</p>
      <CaseLink p={p} />
    </div>
  </div>
);

export const BrowserScene = ({ p }: { p: Project }) => {
  const pinned = usePinned();
  if (!pinned)
    return (
      <article aria-label={p.title} className="py-16">
        <Container className="space-y-8">
          <Words p={p} />
          <Browser shot={p.web!} url={p.url} />
        </Container>
      </article>
    );
  return <Pinned p={p} />;
};

const Pinned = ({ p }: { p: Project }) => {
  const ref = useRef<HTMLElement>(null);
  const [view, viewBox] = useBox<HTMLDivElement>();
  const [page, pageBox] = useBox<HTMLImageElement>();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const travel = Math.max(0, pageBox.h - viewBox.h);
  const y = useTransform(scrollYProgress, [0.06, 0.94], [0, -travel]);

  return (
    <article ref={ref} aria-label={p.title} className="relative h-[300vh]">
      <div className="sticky top-0 h-svh overflow-hidden">
        <Container className="flex h-full flex-col gap-6 pt-20 lg:gap-9 lg:pt-[11svh]">
          <Words p={p} />
          <div className="device-edge flex min-h-0 flex-1 flex-col overflow-hidden rounded-t-[10px] bg-ink-surface">
            <BrowserBar url={p.url} />
            <div ref={view} className="relative min-h-0 flex-1 overflow-hidden">
              <motion.img ref={page} style={{ y }} src={p.web!.src} alt={p.web!.alt} className="block w-full" />
            </div>
          </div>
        </Container>
      </div>
    </article>
  );
};
