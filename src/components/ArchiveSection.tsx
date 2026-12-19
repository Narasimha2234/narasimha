import { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { WallProject } from '@/components/projects/WallProject';
import { archive } from '@/components/projects/projectsData';
import { useElementProgress } from '@/components/projects/useSmoothScroll';
import { lighting, useMotionSafe, useScrub } from '@/lib/motion';

/**
 * More Projects: a floating typography wall. Two orange curves only: one that
 * draws in before the label (the entrance), and one that draws out after the
 * final project (the exit). Both sit in the negative space and are measured
 * from their own place on the page, so the number of projects never matters.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

// Entrance: arrives from the right, gliding left towards the label.
const IN = 'M1200 6 C 1000 6 930 82 700 82 S 330 24 0 72';
// Exit: leaves the last project, gliding right on towards the next section.
const OUT = 'M0 10 C 260 10 380 88 640 88 S 1000 26 1200 92';

const Curve = ({ d, progress, className }: { d: string; progress?: ReturnType<typeof useElementProgress>; className?: string }) => (
  <svg aria-hidden="true" viewBox="0 0 1200 110" preserveAspectRatio="none" className={className} fill="none">
    <motion.path
      d={d}
      stroke={lighting.emberRgb}
      strokeWidth={1.25}
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      style={progress ? { pathLength: progress } : undefined}
    />
  </svg>
);

const ArchiveSection = () => {
  const safe = useMotionSafe();
  const introRef = useRef<HTMLDivElement>(null);
  const exitRef = useRef<HTMLDivElement>(null);

  // One progress for the intro block, one for the exit; the project lines own theirs.
  const p = useElementProgress(introRef, ['start 92%', 'start 8%']);
  const curveIn = useScrub(p, 0, 0.36);
  const label = useScrub(p, 0.4, 0.5);
  const head = useScrub(p, 0.48, 0.72);
  const headY = useTransform(head, [0, 1], ['115%', '0%']);
  const desc = useScrub(p, 0.7, 0.9);
  const descY = useTransform(desc, [0, 1], [10, 0]);

  const exit = useElementProgress(exitRef, ['start 95%', 'start 50%']);
  const curveOut = useScrub(exit, 0, 1);
  const on = <T extends object>(s: T) => (safe ? s : undefined);

  return (
    <section id="archive" aria-labelledby="archive-title" className="border-t border-line pt-[clamp(1.46rem,0.98rem+1.95vw,2.92rem)]">
      <Container>
        <div ref={introRef}>
          <Curve d={IN} progress={safe ? curveIn : undefined} className="block h-[clamp(4.5rem,3rem+6vw,7rem)] w-full" />

          <motion.p
            style={on({ opacity: label })}
            className="mb-6 mt-[clamp(0.73rem,0.49rem+0.98vw,1.46rem)] text-small tracking-[0.18em] text-cream-muted"
          >
            MORE PROJECTS
          </motion.p>
          <h2 id="archive-title" className="overflow-hidden text-h1 leading-[1.02]" style={mask}>
            <motion.span className="block" style={on({ y: headY })}>
              Always building<span className="text-ember">.</span>
            </motion.span>
          </h2>
          <motion.p style={on({ opacity: desc, y: descY })} className="mt-6 max-w-measure text-lead text-cream-soft">
            Beyond the featured work.
          </motion.p>
        </div>

        <ol className="mt-[clamp(0.98rem,0.49rem+1.95vw,2.44rem)]">
          {archive.map((proj, i) => (
            <WallProject key={proj.title} p={proj} i={i} />
          ))}
        </ol>

        <div ref={exitRef} className="pb-[clamp(0.98rem,0.49rem+1.95vw,2.44rem)]">
          <Curve d={OUT} progress={safe ? curveOut : undefined} className="block h-[clamp(4.5rem,3rem+6vw,7rem)] w-full" />
        </div>
      </Container>
    </section>
  );
};

export default ArchiveSection;
