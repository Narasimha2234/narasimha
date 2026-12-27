import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { useLocation, useNavigate, useNavigationType } from 'react-router-dom';
import { projects } from '@/content/portfolio';
import { ease, useMotionSafe } from '@/lib/motion';

/**
 * Page change: the hero's orange curve sweeps up over the screen, the page is
 * swapped behind it, and it carries on out of the top. On the way to a project the
 * curtain is that project's colour. Also owns scroll position,
 * because the browser cannot restore it while the page is being swapped.
 */
const Ctx = createContext<(to: string) => void>(() => {});
export const usePageGo = () => useContext(Ctx);

/** Smooth-scrolls on the home page; from any other page it travels home first. */
export const useSectionGo = () => {
  const go = usePageGo();
  const { pathname } = useLocation();
  return useCallback(
    (id: string) => {
      if (pathname !== '/') return go(`/#${id}`);
      if (id === 'home') window.scrollTo({ top: 0 });
      else document.getElementById(id)?.scrollIntoView();
      window.history.replaceState(window.history.state, '', `#${id}`);
    },
    [go, pathname]
  );
};

const KEY = 'scroll-positions';
const readPositions = (): Record<string, number> => {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? '{}');
  } catch {
    return {};
  }
};

/** A page opened from a link or the address bar starts at its top; a reload keeps its place. */
const openedFresh = () => (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'navigate';

const useScrollPosition = () => {
  const { pathname, hash, key: entry } = useLocation();
  const key = `${entry}:${pathname}`;
  const first = useRef(true);
  const type = useNavigationType();
  const positions = useRef(readPositions());
  const current = useRef(key);
  current.current = key;

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    const save = () => {
      positions.current[current.current] = window.scrollY;
    };
    const store = () => {
      try {
        sessionStorage.setItem(KEY, JSON.stringify(positions.current));
      } catch {
        /* private mode: positions simply are not kept across reloads */
      }
    };
    window.addEventListener('scroll', save, { passive: true });
    window.addEventListener('pagehide', store);
    return () => {
      window.removeEventListener('scroll', save);
      window.removeEventListener('pagehide', store);
    };
  }, []);

  // Only a change of page moves the scroll; in-page links scroll themselves.
  useLayoutEffect(() => {
    const saved = first.current && openedFresh() ? undefined : positions.current[key];
    first.current = false;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (type === 'POP' && saved !== undefined) window.scrollTo({ top: saved, behavior: 'instant' });
    else if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);
};

const nextFrames = () => new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

const INK = 'hsl(var(--ink-surface))';

export const PageTransition = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const safe = useMotionSafe();
  const busy = useRef(false);
  const [visible, setVisible] = useState(false);
  const [tint, setTint] = useState(INK);
  const pos = useMotionValue(130);
  const y = useTransform(pos, (v) => `${v}lvh`);
  useScrollPosition();

  const go = useCallback(
    async (to: string) => {
      if (busy.current) return;
      const arrive = () => document.getElementById('main')?.focus({ preventScroll: true });
      if (!safe) {
        navigate(to);
        await nextFrames();
        return arrive();
      }
      busy.current = true;
      pos.set(130);
      setTint(projects.find((p) => to === `/work/${p.slug}`)?.theme.bg ?? INK);
      setVisible(true);
      await animate(pos, 0, { duration: 0.6, ease: ease.inOut });
      navigate(to);
      await nextFrames();
      arrive();
      await animate(pos, -130, { duration: 0.7, ease: ease.inOut });
      setVisible(false);
      busy.current = false;
    },
    [navigate, pos, safe]
  );

  return (
    <Ctx.Provider value={go}>
      {children}
      <motion.div
        aria-hidden="true"
        style={{ y, visibility: visible ? 'visible' : 'hidden', backgroundColor: tint }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-lvh"
      >
        <Edge className="bottom-full" d="M0 100 C 30 100 62 8 100 0 V 100 Z" line="M0 100 C 30 100 62 8 100 0" fill={tint} />
        <Edge className="top-full" d="M0 0 H 100 C 62 8 30 100 0 100 Z" line="M100 0 C 62 8 30 100 0 100" fill={tint} />
      </motion.div>
    </Ctx.Provider>
  );
};

const Edge = ({ className, d, line, fill }: { className: string; d: string; line: string; fill: string }) => (
  <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={`absolute inset-x-0 h-[26lvh] w-full overflow-visible ${className}`}>
    <path d={d} fill={fill} />
    <path d={line} fill="none" stroke="hsl(var(--ember))" strokeWidth="3" vectorEffect="non-scaling-stroke" />
  </svg>
);

/** A real link that plays the page transition on a plain click. */
export const PageLink = ({ to, onClick, ...props }: { to: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const go = usePageGo();
  return (
    <a
      href={to}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        go(to);
      }}
      {...props}
    />
  );
};
