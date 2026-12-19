import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import { duration, ease, lighting } from '@/lib/motion';

/**
 * Five parallel flowing curves. Four are quiet neutral lines; the centre one is
 * orange and draws first, then the others follow in sequence, all left to right.
 * Pure strokes: no fills, no glow. `play` starts the draw (time-based, triggered
 * when the drawing scrolls into view); `play` undefined shows the finished
 * drawing (reduced motion).
 */
const NEUTRAL = 'rgba(245, 235, 221, 0.22)';

const curve = (dy: number) =>
  `M0 ${190 + dy} C 140 ${70 + dy * 0.6} 250 ${320 + dy * 1.1} 400 ${190 + dy} S 560 ${96 + dy * 0.8} 600 ${126 + dy}`;

// In drawing order: centre first, then outward. `delay` in seconds.
const lines = [
  { dy: 0, delay: 0, orange: true },
  { dy: -30, delay: 0.25 },
  { dy: 30, delay: 0.4 },
  { dy: -60, delay: 0.6 },
  { dy: 60, delay: 0.75 },
];

export const FlowLines = forwardRef<SVGSVGElement, { className?: string; play?: boolean }>(({ className, play }, ref) => {
  const animated = play !== undefined;
  return (
    <svg ref={ref} aria-hidden="true" viewBox="0 0 600 380" className={className} fill="none" preserveAspectRatio="xMidYMid meet">
      {lines
        .slice()
        .reverse() // neutrals first in the DOM so the orange line sits on top
        .map(({ dy, delay, orange }) => (
          <motion.path
            key={dy}
            d={curve(dy)}
            fill="none"
            stroke={orange ? lighting.emberRgb : NEUTRAL}
            strokeWidth={orange ? lighting.edgeWidth : 1.25}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            initial={animated ? { pathLength: 0 } : false}
            animate={animated ? { pathLength: play ? 1 : 0 } : undefined}
            transition={{ duration: duration.signature + 0.9, delay, ease: ease.inOut }}
          />
        ))}
    </svg>
  );
});
FlowLines.displayName = 'FlowLines';
