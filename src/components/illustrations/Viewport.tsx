import { motion, motionValue, useTransform, type MotionValue } from 'framer-motion';
import { duration, ease, inView, lighting, useMotionSafe, useScrub } from '@/lib/motion';

/**
 * Abstract viewport frames, one-colour line art. Not devices: a narrow frame
 * and a wide frame, each with a few lines of layout and an orange edge, the same
 * edge the Eclipse rim uses.
 *
 * Pass `progress` (0..1, scroll-linked) to assemble the drawing as you scroll.
 * Strokes are drawn in orange (outline, then interface lines and blocks, the
 * edge top to bottom), and once the whole drawing is complete they all ease to
 * the neutral cream, leaving the original static drawing with its orange edge.
 * Without `progress` the finished drawing is shown (reduced motion).
 */
const finished = motionValue(1);

type DrawProps = {
  d: string;
  from: number;
  to: number;
  progress?: MotionValue<number>;
  color?: string;
  width?: number;
};

const SETTLE_FROM = 0.86;
const SETTLE_TO = 1;

const Draw = ({ d, from, to, progress, color, width = 1.25 }: DrawProps) => {
  const t = useScrub(progress ?? finished, from, to);
  // Orange while it is being drawn, then eases to neutral once the drawing is complete.
  const tint = useTransform(
    progress ?? finished,
    [SETTLE_FROM, SETTLE_TO],
    [lighting.emberRgb, lighting.neutralRgb]
  );
  const common = {
    d,
    fill: 'none',
    strokeWidth: width,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    vectorEffect: 'non-scaling-stroke' as const,
  };
  if (!progress) return <path {...common} stroke={color ?? lighting.neutralRgb} />;
  return <motion.path {...common} style={{ pathLength: t, stroke: color ?? tint }} />;
};

const FRAME_N =
  'M14 2 H86 A12 12 0 0 1 98 14 V154 A12 12 0 0 1 86 166 H14 A12 12 0 0 1 2 154 V14 A12 12 0 0 1 14 2 Z';
const FRAME_W =
  'M14 2 H226 A12 12 0 0 1 238 14 V154 A12 12 0 0 1 226 166 H14 A12 12 0 0 1 2 154 V14 A12 12 0 0 1 14 2 Z';

export const ViewportNarrow = ({ className, progress }: { className?: string; progress?: MotionValue<number> }) => (
  <svg aria-hidden="true" viewBox="0 0 100 168" className={className} fill="none">
    <Draw d={FRAME_N} from={0} to={0.5} progress={progress} />
    <Draw d="M18 28 H62" from={0.35} to={0.55} progress={progress} />
    <Draw d="M18 44 H78" from={0.42} to={0.62} progress={progress} />
    <Draw d="M18 56 H70" from={0.5} to={0.7} progress={progress} />
    <Draw d="M18 84 H82 V128 H18 Z" from={0.55} to={0.85} progress={progress} />
    <Draw d="M98 16 V152" from={0.1} to={0.55} progress={progress} color={lighting.emberRgb} width={lighting.edgeWidth} />
  </svg>
);

export const ViewportWide = ({ className, progress }: { className?: string; progress?: MotionValue<number> }) => (
  <svg aria-hidden="true" viewBox="0 0 240 168" className={className} fill="none">
    <Draw d={FRAME_W} from={0} to={0.5} progress={progress} />
    <Draw d="M18 28 H96" from={0.35} to={0.55} progress={progress} />
    <Draw d="M18 44 H130" from={0.42} to={0.62} progress={progress} />
    <Draw d="M18 56 H112" from={0.5} to={0.7} progress={progress} />
    <Draw d="M148 28 H222 V128 H148 Z" from={0.55} to={0.85} progress={progress} />
    <Draw d="M18 100 H120" from={0.62} to={0.8} progress={progress} />
    <Draw d="M18 112 H100" from={0.68} to={0.86} progress={progress} />
    <Draw d="M238 16 V152" from={0.1} to={0.55} progress={progress} color={lighting.emberRgb} width={lighting.edgeWidth} />
  </svg>
);

/** A single thin orange curve, for quiet punctuation near the end of the page. */
export const Trail = ({ className }: { className?: string }) => {
  const safe = useMotionSafe();
  return (
    <svg aria-hidden="true" viewBox="0 0 600 70" preserveAspectRatio="xMaxYMid meet" className={className} fill="none">
      <motion.path
        d="M-10 64 C 160 66 300 58 400 36 S 560 6 612 4"
        fill="none"
        stroke="hsl(10.8 100% 60.6% / 0.7)"
        strokeWidth={1.25}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={safe ? { pathLength: 0 } : false}
        whileInView={{ pathLength: 1 }}
        viewport={inView}
        transition={{ duration: duration.signature + 0.4, ease: ease.inOut }}
      />
    </svg>
  );
};
