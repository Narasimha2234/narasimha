import { useEffect, useRef } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';

/** Daylight, the small app in the first screen. Its one real state is the hour of the day. */
export const options = {
  stars: [160, 40, 80],
  glow: ['soft', 'wide'],
  layers: [3, 4, 2],
} as const;
export type Key = keyof typeof options;
export type Look = { [K in Key]: (typeof options)[K][number] };
export const firstLook: Look = { stars: 160, glow: 'soft', layers: 3 };

export const clock = (h: number) => {
  const m = Math.round(h * 60) % 1440;
  const hh = Math.floor(m / 60);
  return `${hh % 12 || 12}:${String(m % 60).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`;
};
/** Two lines, said to the visitor at their own hour. */
export const greeting = (h: number) => (h < 5 || h >= 22 ? 'Still awake?' : `Good ${h < 12 ? 'morning' : h < 17 ? 'afternoon' : 'evening'}`);

export type Day = {
  hour: MotionValue<number>;
  /** Only the timeline calls this. From then on the time is the visitor's to keep. */
  set: (h: number) => void;
};

const now = () => {
  const d = new Date();
  return d.getHours() + d.getMinutes() / 60;
};

/** The visitor's own time, kept current until they drag the timeline. Nothing else moves it. */
export const useDay = (): Day => {
  const hour = useMotionValue(now());
  const held = useRef(false);

  useEffect(() => {
    const tick = window.setInterval(() => !held.current && hour.set(now()), 10_000);
    return () => window.clearInterval(tick);
  }, [hour]);

  return {
    hour,
    set: (h) => {
      held.current = true;
      hour.set(Math.min(23.99, Math.max(0, h)));
    },
  };
};
