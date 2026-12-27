import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/primitives/Container';
import { Fly, Roll } from '@/components/primitives/Hover';
import { Browser, Phone } from '@/components/devices/Devices';
import { PageLink } from '@/components/transition/PageTransition';
import { useBox } from '@/hooks/use-box';
import { usePinned } from '@/hooks/use-pinned';
import type { Project } from '@/content/portfolio';
import { cn } from '@/lib/utils';
import { MorphDevice, PageDevice, PhonesDevice } from './ProjectDevices';

/**
 * One project, one full-screen world in its own colour. Its name arrives huge,
 * shrinks into place while the device rises, the steps play, and then the next
 * project slides over the top.
 *
 * Heights are in screens: `TRAVEL` of steps, then one for being covered.
 */
const TRAVEL = { both: 2, mobile: 1.7, web: 1.5 };
/** Where step `i` of `n` is at rest, as a share of the travel. The phone needs longer to open into a browser. */
const rest = (p: Project, i: number, n: number) => (p.kind === 'both' && i === n - 1 ? 0.93 : (i + 0.5) / n);

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const smooth = (v: number) => {
  const t = clamp(v);
  return t * t * (3 - 2 * t);
};
const theme = (p: Project) => ({ '--p-bg': p.theme.bg, '--p-fg': p.theme.fg }) as React.CSSProperties;

const CaseLink = ({ p, className }: { p: Project; className?: string }) => (
  <PageLink
    to={`/work/${p.slug}`}
    className={cn(
      'hover-host inline-flex h-12 shrink-0 items-center gap-2.5 rounded-full bg-[var(--p-fg)] px-6 font-medium text-[var(--p-bg)] transition-transform duration-ui [--roll-to:var(--p-bg)] active:scale-[0.96] lg:h-14 lg:px-7',
      className
    )}
  >
    <Roll>Case study</Roll>
    <span className="sr-only"> for {p.title}</span>
    <Fly icon={ArrowRight} />
  </PageLink>
);

export const ProjectScene = ({ p }: { p: Project }) => (usePinned() ? <Pinned p={p} /> : <Still p={p} />);

const Segment = ({ v, from, to, label, current, onClick }: { v: MotionValue<number>; from: number; to: number; label: string; current: boolean; onClick: () => void }) => {
  const scaleX = useTransform(v, [from, to], [0, 1]);
  return (
    <button type="button" aria-label={label} aria-current={current ? 'step' : undefined} onClick={onClick} className="group/seg flex h-11 flex-1 items-center">
      <span className="relative block h-[3px] w-full overflow-hidden rounded-full bg-[color-mix(in_srgb,var(--p-fg)_28%,transparent)] transition-[height] duration-micro group-hover/seg:h-[7px]">
        <motion.span style={{ scaleX }} className="absolute inset-0 origin-left rounded-full bg-[var(--p-fg)]" />
      </span>
    </button>
  );
};

const Pinned = ({ p }: { p: Project }) => {
  const ref = useRef<HTMLElement>(null);
  const [frame, box] = useBox<HTMLDivElement>();
  const [step, setStep] = useState(0);
  const travel = TRAVEL[p.kind];
  const count = p.steps.length;
  const heading = useRef<HTMLHeadingElement>(null);
  const [copy, copyBox] = useBox<HTMLDivElement>();
  /** Width of the name in em, so it can be sized to the screen. */
  const [em, setEm] = useState(p.title.length * 0.5);
  const wide = p.kind === 'web';

  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const v = useTransform(raw, (r) => clamp((r * (travel + 1)) / travel));
  const covered = useTransform(raw, (r) => clamp(r * (travel + 1) - travel));
  const scale = useTransform(covered, [0, 1], [1, 0.93]);
  const shade = useTransform(covered, [0, 1], [0, 0.5]);
  /** 0: huge name alone. 1: name in place, device up. */
  const intro = useTransform(() => smooth((enter.get() + raw.get() * (travel + 1) - 0.62) / 0.7));

  useMotionValueEvent(v, 'change', (n) => setStep(Math.min(count - 1, Math.floor(n * count))));

  useLayoutEffect(() => {
    const measure = () => {
      const el = heading.current;
      if (el) setEm(el.offsetWidth / parseFloat(getComputedStyle(el).fontSize));
    };
    measure();
    document.fonts?.ready.then(measure);
  }, [box.w]);

  const go = (i: number) => {
    const el = ref.current;
    if (!el || i < 0 || i >= count) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + rest(p, i, count) * travel * window.innerHeight, behavior: 'smooth' });
  };

  // Same breakpoint as `lg`, so sizes and classes always agree.
  const desk = box.w > 0 && window.innerWidth >= 1024;
  const top = desk ? '11svh' : '4.5rem';
  const big = Math.min(box.w / em, box.h * 0.5) || 100;
  const small = desk ? Math.min(80, (box.w * (wide ? 0.6 : 0.3)) / em) : Math.min(46, (box.w * 0.8) / em);
  const titleScale = useTransform(intro, (t) => 1 + (small / big - 1) * t);
  const titleY = useTransform(intro, (t) => (1 - t) * (box.h * 0.46 - big * 0.5));
  const deviceY = useTransform(intro, (t) => (1 - t) * box.h * 0.95);
  const words = useTransform(intro, [0.86, 1], [0, 1]);

  const Device = { both: MorphDevice, mobile: PhonesDevice, web: PageDevice }[p.kind];

  return (
    <article ref={ref} aria-label={p.title} style={{ ...theme(p), height: `${(travel + 2) * 100}vh` }} className="on-panel relative -mb-[100vh]">
      <motion.div style={{ scale }} className="sticky top-0 h-screen origin-top overflow-hidden rounded-t-[1.75rem] bg-[var(--p-bg)] text-[var(--p-fg)] lg:rounded-t-[2.5rem]">
        <motion.div
          onPanEnd={(e, { offset, velocity }) => {
            if ((e as PointerEvent).pointerType === 'mouse' || Math.abs(offset.x) < 44 || Math.abs(offset.x) < Math.abs(offset.y) * 1.4) return;
            if (Math.abs(velocity.x) > 40 || Math.abs(offset.x) > 90) go(step + (offset.x < 0 ? 1 : -1));
          }}
          className="h-svh touch-pan-y"
        >
          <Container className="h-full">
            <div ref={frame} className="relative h-full">
              <motion.h3
                ref={heading}
                style={{ fontSize: big, scale: titleScale, y: titleY }}
                className="absolute left-0 top-[4.5rem] -ml-[0.02em] origin-top-left whitespace-nowrap font-semibold leading-[0.95] tracking-[-0.06em] lg:top-[11svh]"
              >
                {p.title}
              </motion.h3>

              <motion.div
                ref={copy}
                style={{ opacity: words, top: `calc(${top} + ${small * 1.2}px)` }}
                className={cn('absolute left-0 right-0', wide ? 'lg:grid lg:grid-cols-[1fr_minmax(0,27rem)] lg:gap-12' : 'lg:bottom-[11svh] lg:flex lg:w-[31%] lg:flex-col')}
              >
                <p className="opacity-85">
                  {p.platform}, {p.year}
                </p>
                <div className={cn(wide ? 'lg:-mt-[4.75rem]' : 'lg:mt-auto')}>
                  <div className="mt-2 grid lg:mt-0">
                    {p.steps.map((s, i) => (
                      <div
                        key={s.title}
                        className={cn(
                          'transition-[opacity,transform] duration-ui ease-out [grid-area:1/1]',
                          i === step ? 'delay-150' : 'pointer-events-none opacity-0',
                          i < step && '-translate-y-3',
                          i > step && 'translate-y-3'
                        )}
                      >
                        <p className={cn('text-[1.25rem] font-semibold leading-[1.15] tracking-[-0.03em]', wide ? 'lg:text-[1.75rem]' : 'lg:text-[clamp(1.75rem,2.6vw,2.75rem)]')}>{s.title}</p>
                        <p className="mt-1.5 max-w-[34ch] leading-snug opacity-90 lg:mt-3 lg:text-lead">{s.text}</p>
                      </div>
                    ))}
                  </div>
                  <div className={cn('mt-1 flex items-center gap-5 lg:mt-5', wide && 'lg:mt-2')}>
                    <div className="flex flex-1 gap-1.5">
                      {p.steps.map((s, i) => (
                        <Segment key={s.title} v={v} from={i / count} to={(i + 1) / count} label={s.title} current={i === step} onClick={() => go(i)} />
                      ))}
                    </div>
                    <CaseLink p={p} />
                  </div>
                </div>
              </motion.div>

              <motion.div
                style={{ y: deviceY, ...(desk && !wide ? {} : { top: `calc(${top} + ${small * 1.2 + copyBox.h + (desk ? 28 : 12)}px)` }) }}
                className={cn(
                  'absolute',
                  wide ? 'inset-x-0 bottom-0' : 'inset-x-0 bottom-0 lg:bottom-[7svh] lg:left-[36%] lg:right-[calc(var(--gutter)*-0.4)] lg:top-[7svh]'
                )}
              >
                <Device p={p} v={v} desk={desk} onPick={go} />
              </motion.div>
            </div>
          </Container>
        </motion.div>
        <motion.div aria-hidden="true" style={{ opacity: shade }} className="pointer-events-none absolute inset-0 bg-black" />
      </motion.div>
    </article>
  );
};

/** Reduced motion, or a phone held sideways: the same worlds, nothing pinned. */
const Still = ({ p }: { p: Project }) => {
  let device: ReactNode;
  if (p.kind === 'web') device = <Browser shot={p.web!} url={p.url} />;
  else if (p.kind === 'mobile')
    device = (
      <div className="grid grid-cols-3 gap-[3%]">
        {p.phones.map((s) => (
          <Phone key={s.src} shot={s} />
        ))}
      </div>
    );
  else
    device = (
      <div className="relative pb-[8%]">
        <Browser shot={p.web!} url={p.url} className="ml-auto w-[88%]" />
        <Phone shot={p.phones[0]} className="absolute bottom-0 left-0 w-[25%]" />
      </div>
    );
  return (
    <article aria-label={p.title} style={theme(p)} className="on-panel rounded-t-[1.75rem] bg-[var(--p-bg)] pb-24 pt-14 text-[var(--p-fg)] [&:not(:first-of-type)]:-mt-8 lg:rounded-t-[2.5rem] lg:pt-20">
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <h3 className="text-[clamp(3rem,2rem+3.4vw,5rem)] font-semibold leading-[0.95] tracking-[-0.06em]">{p.title}</h3>
          <p className="mt-2 opacity-85">
            {p.platform}, {p.year}
          </p>
          <ul className="mt-6 space-y-5">
            {p.steps.map((s) => (
              <li key={s.title}>
                <p className="text-h3 font-semibold">{s.title}</p>
                <p className="mt-1 max-w-[38ch] opacity-90">{s.text}</p>
              </li>
            ))}
          </ul>
          <CaseLink p={p} className="mt-8" />
        </div>
        <div className="lg:col-span-8">{device}</div>
      </Container>
    </article>
  );
};
