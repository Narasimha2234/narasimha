import { useSyncExternalStore } from 'react';

/**
 * Where the Experience section's last step ends, so the Education section can
 * continue the same orange line from the real end point (which depends on how
 * many roles exist and on the layout in use).
 *  x    viewport x of the end of the final platform (or the vertical line, in the list layout)
 *  up   how far above the top of the Education section that point sits
 *  read screen y (px) along which the continuing line is drawn as the page scrolls
 */
export type StairEnd = { x: number; up: number; read: number } | null;

let end: StairEnd = null;
const subs = new Set<() => void>();

export const setStairEnd = (e: NonNullable<StairEnd>) => {
  if (end && Math.abs(e.x - end.x) < 0.5 && Math.abs(e.up - end.up) < 0.5 && Math.abs(e.read - end.read) < 0.5) return;
  end = e;
  subs.forEach((f) => f());
};

export const useStairEnd = () =>
  useSyncExternalStore(
    (cb) => {
      subs.add(cb);
      return () => subs.delete(cb);
    },
    () => end
  );
