import { motion, motionValue, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useScrub } from '@/lib/motion';
import type { Experience } from './experienceData';

/**
 * The content of one role. `r` (0..1) is its reveal progress: the number, dates,
 * title (from under a mask), company, contributions and technologies follow one
 * another. With no `r` everything is simply shown (reduced motion, swipe, stack).
 */
const done = motionValue(1);
const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

export const ExperienceCard = ({
  e,
  i,
  r,
  wide,
}: {
  e: Experience;
  i: number;
  r?: MotionValue<number>;
  wide: boolean;
}) => {
  const live = !!r;
  const p = r ?? done;
  const num = useScrub(p, 0, 0.22);
  const dates = useScrub(p, 0.12, 0.34);
  const title = useScrub(p, 0.22, 0.5);
  const company = useScrub(p, 0.36, 0.62);
  const body = useScrub(p, 0.46, 0.8);
  const tech = useScrub(p, 0.66, 1);
  const titleY = useTransform(title, [0, 1], ['112%', '0%']);
  const bodyY = useTransform(body, [0, 1], [12, 0]);
  const techY = useTransform(tech, [0, 1], [12, 0]);

  return (
    <div className={cn(wide ? 'grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] gap-x-8' : 'space-y-6')}>
      <div>
        <motion.p
          aria-hidden="true"
          style={live ? { opacity: num } : undefined}
          className="font-medium leading-none text-background [-webkit-text-stroke:2px_hsl(var(--cream))] [paint-order:stroke_fill]"
        >
          <span style={{ fontSize: 'clamp(2.5rem, 1.6rem + 2.6vw, 4rem)', letterSpacing: '-0.04em' }}>
            {String(i + 1).padStart(2, '0')}
          </span>
        </motion.p>
        <motion.p style={live ? { opacity: dates } : undefined} className="mt-4 font-mono text-mono text-cream">
          {e.period}
        </motion.p>
        <h3 className="mt-4 overflow-hidden text-h3" style={mask}>
          <motion.span className="block" style={live ? { y: titleY } : undefined}>
            {e.title}
          </motion.span>
        </h3>
        <motion.div style={live ? { opacity: company } : undefined}>
          <p className="mt-2 text-lead text-ember">{e.company}</p>
          <p className="mt-1 text-small text-cream-muted">
            {e.type} · {e.location}
          </p>
        </motion.div>
      </div>

      <div>
        <motion.div style={live ? { opacity: body, y: bodyY } : undefined}>
          <p className="max-w-measure text-small text-cream-soft">{e.description}</p>
          <ul className="mt-4 max-w-measure space-y-2 text-small text-cream-soft">
            {e.achievements.map((a) => (
              <li key={a} className="relative pl-5 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-ember">
                {a}
              </li>
            ))}
          </ul>
        </motion.div>
        <motion.div style={live ? { opacity: tech, y: techY } : undefined}>
          <p className="mt-5 max-w-measure text-small text-cream-muted">{e.technologies.join(' · ')}</p>
          {e.links?.map((l) => (
            <a
              key={l.url}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
              className="tap group/link relative mt-2 inline-flex items-center gap-1 text-small text-cream outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <span className="relative">
                {l.label}
                <span aria-hidden="true" className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-[250ms] ease-expo group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 motion-reduce:transition-none" />
              </span>
              <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-[250ms] ease-expo group-hover/link:-translate-y-1 group-hover/link:translate-x-1 motion-reduce:transition-none" />
            </a>
          ))}
        </motion.div>
      </div>
    </div>
  );
};
