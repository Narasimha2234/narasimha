import { motion, motionValue, useTransform, type MotionValue } from 'framer-motion';
import { lighting } from '@/lib/motion';

/**
 * Five parallel flowing curves. In the live page only the four neutral lines are
 * drawn here: they follow the master orange line (which is drawn by the flow
 * overlay, so it can continue on into the next section) and then stay static.
 * `progress` is how much of this drawing the orange line has completed (0..1);
 * without it the full static drawing, orange line included, is shown.
 */
const NEUTRAL = 'rgba(245, 235, 221, 0.22)';
const done = motionValue(1);

const curve = (dy: number) =>
  `M0 ${190 + dy} C 140 ${70 + dy * 0.6} 250 ${320 + dy * 1.1} 400 ${190 + dy} S 560 ${96 + dy * 0.8} 600 ${126 + dy}`;

// `lag` is how far behind the orange line this one starts, so the orange always leads.
const neutrals = [
  { dy: -30, lag: 0.12 },
  { dy: 30, lag: 0.2 },
  { dy: -60, lag: 0.3 },
  { dy: 60, lag: 0.38 },
];

const Neutral = ({ dy, lag, progress }: { dy: number; lag: number; progress?: MotionValue<number> }) => {
  const t = useTransform(progress ?? done, (p: number) =>
    Math.min(1, Math.max(0, (p - lag) / (1 - lag)))
  );
  const common = {
    d: curve(dy),
    fill: 'none',
    stroke: NEUTRAL,
    strokeWidth: 1.25,
    strokeLinecap: 'round' as const,
    vectorEffect: 'non-scaling-stroke' as const,
  };
  return progress ? <motion.path {...common} style={{ pathLength: t }} /> : <path {...common} />;
};

export const FlowLines = ({ className, progress }: { className?: string; progress?: MotionValue<number> }) => (
  <svg
    data-flow="art"
    aria-hidden="true"
    viewBox="0 0 600 380"
    className={className}
    fill="none"
    preserveAspectRatio="xMidYMid meet"
  >
    {neutrals.map((n) => (
      <Neutral key={n.dy} {...n} progress={progress} />
    ))}
    {!progress && (
      <path
        d={curve(0)}
        fill="none"
        stroke={lighting.emberRgb}
        strokeWidth={lighting.edgeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    )}
  </svg>
);
