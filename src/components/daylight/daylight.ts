import { useCallback, useEffect, useRef } from 'react';
import { animate, useMotionValue, useTransform, type AnimationPlaybackControls, type MotionValue } from 'framer-motion';
import { ease, useMotionSafe } from '@/lib/motion';

/** Daylight, the small app in the first screen. Its one real state is the hour of the day. */
export const options = {
  stars: [160, 40, 80],
  glow: ['soft', 'wide'],
  layers: [3, 4, 2],
} as const;
export type Key = keyof typeof options;
export type Look = { [K in Key]: (typeof options)[K][number] };
export const firstLook: Look = { stars: 160, glow: 'soft', layers: 3 };

/** The hours the code steps through when tapped: sunrise, noon, sunset, night. */
const stops = [6.3, 12.5, 18.1, 22.5];

const mod = (n: number) => ((n % 24) + 24) % 24;
export const clock = (h: number) => {
  const m = Math.round(h * 60) % 1440;
  const hh = Math.floor(m / 60);
  return `${hh % 12 || 12}:${String(m % 60).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`;
};
/** Two lines, said to the visitor at their own hour. */
export const greeting = (h: number) => (h < 5 || h >= 22 ? 'Still awake?' : `Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}`);
export const isDay = (h: number) => h >= 5 && h < 19.3;

export type Day = {
  hour: MotionValue<number>;
  /** Move by some hours, following a finger. */
  nudge: (by: number) => void;
  set: (h: number) => void;
  next: () => void;
};

/** Starts at first light, then runs forward to the visitor's own time once the app is built. */
export const useDay = (delay: number): Day => {
  const safe = useMotionSafe();
  // Unwrapped, so time always runs forward through midnight.
  const t = useMotionValue(4.7);
  const hour = useTransform(t, mod);
  const run = useRef<AnimationPlaybackControls>();

  const to = useCallback(
    (h: number, duration: number, wait = 0) => {
      run.current?.stop();
      const from = t.get();
      const target = from + mod(h - from);
      if (!safe) return t.set(target);
      run.current = animate(t, target, { duration, delay: wait, ease: ease.inOut });
    },
    [safe, t]
  );

  useEffect(() => {
    const d = new Date();
    to(d.getHours() + d.getMinutes() / 60, 3, delay);
    return () => run.current?.stop();
  }, [delay, to]);

  return {
    hour,
    nudge: (by) => {
      run.current?.stop();
      t.set(t.get() + by);
    },
    set: (h) => {
      run.current?.stop();
      t.set(h);
    },
    next: () => {
      const h = hour.get();
      to(stops.find((s) => s > h + 0.3) ?? stops[0], 1.8);
    },
  };
};
