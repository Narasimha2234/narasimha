import { type RefObject } from 'react';
import { useScroll, useSpring, type MotionValue } from 'framer-motion';

/**
 * Viewport-relative progress (0..1) for one element, smoothed with a light spring
 * so a notched mouse wheel still produces continuous motion. Each caller gets its
 * own independent progress, so nothing depends on a section-wide timeline.
 */
export function useElementProgress(
  ref: RefObject<HTMLElement | SVGElement | null>,
  offset: [string, string]
): MotionValue<number> {
  const { scrollYProgress } = useScroll({ target: ref as RefObject<HTMLElement>, offset: offset as never });
  return useSpring(scrollYProgress, { stiffness: 110, damping: 26, mass: 0.4, restDelta: 0.001 });
}

