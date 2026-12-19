/**
 * Motion tokens for framer-motion. The CSS twins live in index.css
 * (--dur-*, --ease-*) so CSS and JS animations share one language.
 *
 * Guidance: micro 150-250ms, UI 250-450ms, reveals 500-800ms, signature
 * moments only as long as they need to be. Animate transform and opacity.
 * Always respect reduced motion (see useMotionSafe).
 */
import { cubicBezier, useReducedMotion, useTransform, type MotionValue, type Transition, type Variants } from 'framer-motion';

type Bezier = [number, number, number, number];

export const duration = {
  micro: 0.18,
  ui: 0.32,
  reveal: 0.7,
  signature: 1.1,
} as const;

export const ease: Record<'out' | 'expo' | 'standard' | 'inOut', Bezier> = {
  out: [0.22, 1, 0.36, 1],
  expo: [0.16, 1, 0.3, 1],
  standard: [0.2, 0, 0, 1],
  inOut: [0.65, 0, 0.35, 1],
};

export const spring: Record<'press' | 'magnetic' | 'soft', Transition> = {
  press: { type: 'spring', stiffness: 500, damping: 34 },
  magnetic: { type: 'spring', stiffness: 220, damping: 18, mass: 0.4 },
  soft: { type: 'spring', stiffness: 140, damping: 22 },
};

export const stagger = { tight: 0.04, base: 0.08, loose: 0.14 } as const;

/** Fade and rise, for blocks of content. */
export const rise: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: duration.reveal, ease: ease.expo },
  },
};

/** For a line of type revealed from under a mask (wrap the line in overflow:hidden). */
export const maskLine: Variants = {
  hidden: { y: '110%' },
  show: {
    y: '0%',
    transition: { duration: duration.reveal, ease: ease.expo },
  },
};

/** Parent that staggers its children. */
export const staggerChildren = (gap: number = stagger.base, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

/** Scroll-triggered reveals fire once, slightly before the element is centred. */
export const inView = { once: true, margin: '0px 0px -10% 0px' } as const;

/** True when the visitor wants motion. Components should skip choreography when false. */
export function useMotionSafe(): boolean {
  return !useReducedMotion();
}

/**
 * Shared lighting for the Eclipse rim and the interface wireframes, so the
 * two read as one light source: same edge weight, same glow strength.
 */
export const lighting = {
  edgeWidth: 2,
  ember: 'hsl(10.8 100% 60.6%)',
  emberSoft: 'hsl(10.7 100% 68%)',
  /** rgb forms, so framer can interpolate stroke colour smoothly */
  emberRgb: 'rgb(255, 90, 54)',
  neutralRgb: 'rgba(245, 235, 221, 0.38)',
} as const;

const scrubEase = cubicBezier(...ease.out);

/** Maps part of a 0..1 scroll progress onto 0..1, with the shared easing. */
export function useScrub(progress: MotionValue<number>, from: number, to: number): MotionValue<number> {
  return useTransform(progress, [from, to], [0, 1], { clamp: true, ease: scrubEase });
}
