import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { motion, motionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { lighting } from '@/lib/motion';
import { ExperienceCard } from './ExperienceCard';
import { experiences } from './experienceData';
import { computeStairs, pw, type Stairs } from './stairs';

/**
 * The staircase canvas, in two modes that share one geometry:
 *  - camera: on tablet and desktop the canvas travels (right and up) while the page
 *    scrolls natively through a tall wrapper; a sticky stage keeps it on screen.
 *  - swipe: on phones the page does not move; the canvas swipes natively and its
 *    vertical offset follows the active role.
 * Cards are measured, so heights, travel and scroll length all come from the data.
 */

const n = experiences.length;

type Props = {
  mode: 'camera' | 'swipe';
  heading: (stageRef: React.RefObject<HTMLDivElement>) => React.ReactNode;
  onNoFit: () => void;
};

export const Stair = ({ mode, heading, onNoFit }: Props) => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLElement | null)[]>([]);
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const [hs, setHs] = useState<number[]>([]);
  const [vh, setVh] = useState(0);
  const version = useMemo(() => motionValue(0), []);
  const tlRef = useRef<Stairs | null>(null);
  const wrapTop = useRef(0);

  const swipe = mode === 'swipe';
  const W = Math.round(swipe ? stage.w * 0.86 : Math.min(736, Math.max(300, stage.w * 0.9)));
  const wide = !swipe && W >= 620;
  const maxH = hs.length ? Math.max(...hs) : 0;
  const sh = swipe ? maxH + 80 : stage.h;

  /* ---- measure stage, cards and viewport ---- */
  const measure = useCallback(() => {
    const st = stageRef.current;
    if (st) {
      const r = st.getBoundingClientRect();
      setStage((p) => (Math.round(r.width) === p.w && Math.round(r.height) === p.h ? p : { w: Math.round(r.width), h: Math.round(r.height) }));
    }
    const next = cards.current.map((c) => Math.ceil(c?.getBoundingClientRect().height ?? 0));
    setHs((p) => (p.length === next.length && p.every((v, i) => v === next[i]) ? p : next));
    setVh(window.innerHeight);
    if (wrapRef.current) wrapTop.current = wrapRef.current.getBoundingClientRect().top + window.scrollY;
  }, []);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (stageRef.current) ro.observe(stageRef.current);
    cards.current.forEach((c) => c && ro.observe(c));
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure, W]);

  const g = useMemo(
    () => (stage.w && vh && hs.length === n && hs.every(Boolean) ? computeStairs({ W, heights: hs, sw: stage.w, sh: Math.max(sh, 1), vh }) : null),
    [W, hs, stage.w, sh, vh]
  );

  useEffect(() => {
    tlRef.current = g;
    version.set(version.get() + 1);
    if (g && !swipe && g.needH > stage.h) onNoFit();
  }, [g, swipe, stage.h, version, onNoFit]);

  /* ---- camera (page scroll) ---- */
  const { scrollY } = useScroll();
  const sy = useSpring(scrollY, { stiffness: 220, damping: 34, mass: 0.35, restDelta: 0.2 });
  const yy = useTransform([sy, version], ([v]: number[]) => v - wrapTop.current);
  const camX = useTransform([yy, version], ([v]: number[]) => {
    const c = tlRef.current?.tl.cam;
    return c ? pw(c.stops, c.x, v, c.eased) : 0;
  });
  const camY = useTransform([yy, version], ([v]: number[]) => {
    const c = tlRef.current?.tl.cam;
    return c ? pw(c.stops, c.y, v, c.eased) : 0;
  });
  const tx = useTransform(camX, (v) => -v);
  const ty = useTransform(camY, (v) => -v);
  const drawn = useTransform([yy, version], ([v]: number[]) => {
    const t = tlRef.current;
    if (!t) return 0;
    return Math.min(1, pw(t.tl.draw.stops, t.tl.draw.vals, v) / t.total);
  });

  /* ---- swipe: vertical offset follows horizontal position ---- */
  const { scrollX } = useScroll({ container: swipe ? scrollerRef : undefined });
  const swipeY = useTransform([scrollX, version], ([v]: number[]) => {
    const t = tlRef.current;
    if (!t) return 0;
    return -pw(t.cx, t.cy, v);
  });

  const totalPx = g?.tl.total ?? 0;

  const track = (
    <motion.div
      className="absolute left-0 top-0 will-change-transform"
      style={{ width: g?.worldW ?? 0, height: g?.worldH ?? 0, x: swipe ? 0 : tx, y: swipe ? swipeY : ty }}
    >
      {g && (
        <svg aria-hidden="true" className="pointer-events-none absolute left-0 top-0 overflow-visible" width={g.worldW} height={g.worldH} fill="none">
          <motion.path
            d={g.d}
            stroke={lighting.emberRgb}
            strokeWidth={1.25}
            strokeLinecap="round"
            strokeLinejoin="miter"
            style={swipe ? undefined : { pathLength: drawn }}
          />
        </svg>
      )}
      <ol>
        {experiences.map((e, i) => (
          <li
            key={`${e.period}-${i}`}
            ref={(el) => (cards.current[i] = el)}
            className="absolute snap-center"
            style={{ width: W, left: g?.xs[i] ?? 0, top: g?.cardTop[i] ?? 0, visibility: g ? 'visible' : 'hidden' }}
          >
            <Reveal i={i} yy={yy} version={version} tlRef={tlRef} wide={wide} live={!swipe} />
          </li>
        ))}
      </ol>
    </motion.div>
  );

  if (swipe) {
    return (
      <>
        {heading(stageRef)}
        <div
          ref={(el) => {
            scrollerRef.current = el;
            (stageRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
          }}
          tabIndex={0}
          role="region"
          aria-label="Professional experience, swipe sideways"
          className="relative mt-10 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain outline-none focus-visible:ring-2 focus-visible:ring-ember"
          style={{ height: sh }}
        >
          <div className="relative" style={{ width: g?.worldW ?? '100%', height: sh }}>
            {track}
          </div>
        </div>
      </>
    );
  }

  return (
    <div ref={wrapRef} style={{ height: vh ? vh + totalPx : '100svh' }} className="relative">
      <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden lg:flex-row">
        {heading(stageRef)}
        <div
          ref={stageRef}
          className="relative min-h-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_48px)]"
        >
          {track}
        </div>
      </div>
    </div>
  );
};

const Reveal = ({
  i,
  yy,
  version,
  tlRef,
  wide,
  live,
}: {
  i: number;
  yy: ReturnType<typeof useTransform<number, number>>;
  version: ReturnType<typeof motionValue<number>>;
  tlRef: React.MutableRefObject<Stairs | null>;
  wide: boolean;
  live: boolean;
}) => {
  const r = useTransform([yy, version], ([v]: number[]) => {
    const w = tlRef.current?.tl.reveal[i];
    if (!w) return 0;
    return Math.min(1, Math.max(0, (v - w.s) / (w.e - w.s || 1)));
  });
  return <ExperienceCard e={experiences[i]} i={i} r={live ? r : undefined} wide={wide} />;
};

