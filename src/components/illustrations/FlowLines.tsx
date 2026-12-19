import { motion, motionValue, type MotionValue } from 'framer-motion';
import { lighting, useScrub } from '@/lib/motion';

/**
 * Five parallel flowing curves. Four are quiet neutral lines; the centre one is
 * orange and draws first, with the others following in sequence. Pure strokes:
 * no fills, no glow. Pass scroll `progress` to draw left to right; without it the
 * finished drawing is shown (reduced motion).
 */
const finished = motionValue(1);
const NEUTRAL = 'rgba(245, 235, 221, 0.22)';

const curve = (dy: number) =>
  `M0 ${190 + dy} C 140 ${70 + dy * 0.6} 250 ${320 + dy * 1.1} 400 ${190 + dy} S 560 ${96 + dy * 0.8} 600 ${126 + dy}`;

// Offsets, in drawing order: centre first, then outward.
const lines = [
  { dy: 0, from: 0, to: 0.6, orange: true },
  { dy: -30, from: 0.12, to: 0.72 },
  { dy: 30, from: 0.18, to: 0.78 },
  { dy: -60, from: 0.26, to: 0.88 },
  { dy: 60, from: 0.32, to: 0.96 },
];

const Line = ({ dy, from, to, orange, progress }: (typeof lines)[number] & { progress?: MotionValue<number> }) => {
  const t = useScrub(progress ?? finished, from, to);
  const common = {
    d: curve(dy),
    fill: 'none',
    stroke: orange ? lighting.emberRgb : NEUTRAL,
    strokeWidth: orange ? lighting.edgeWidth : 1.25,
    strokeLinecap: 'round' as const,
    vectorEffect: 'non-scaling-stroke' as const,
  };
  return progress ? <motion.path {...common} style={{ pathLength: t }} /> : <path {...common} />;
};

export const FlowLines = ({ className, progress }: { className?: string; progress?: MotionValue<number> }) => (
  <svg aria-hidden="true" viewBox="0 0 600 380" className={className} fill="none" preserveAspectRatio="xMidYMid meet">
    {lines
      .slice()
      .reverse() // neutrals first in the DOM so the orange line sits on top
      .map((l) => (
        <Line key={l.dy} {...l} progress={progress} />
      ))}
  </svg>
);
