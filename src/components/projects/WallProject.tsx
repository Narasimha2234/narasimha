import { useRef } from 'react';
import { motion, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useMotionSafe, useScrub } from '@/lib/motion';
import type { Project } from './projectsData';
import { useElementProgress } from './useSmoothScroll';

/**
 * One line of the typography wall. Position in the list decides everything:
 * even index = left aligned and solid, odd = right aligned and outlined, so any
 * number of projects works with no per-project layout. It owns its scroll
 * progress; it is fully readable before it reaches the middle of the viewport.
 * Sequence: number and category, title unfolds from under a mask, technologies,
 * then links (only those that exist).
 */

const Arrow = () => (
  <ArrowUpRight
    aria-hidden="true"
    className="h-4 w-4 transition-transform duration-[250ms] ease-expo group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none"
  />
);

const WallLink = ({ href, label, title }: { href: string; label: string; title: string }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="tap group/link relative inline-flex items-center gap-1 text-small text-cream outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-4 focus-visible:ring-offset-background"
  >
    <span className="relative">
      {label}
      <span className="sr-only"> of {title}</span>
      <span
        aria-hidden="true"
        className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-ember transition-transform duration-[250ms] ease-expo group-hover/link:scale-x-100 group-focus-visible/link:scale-x-100 motion-reduce:transition-none"
      />
    </span>
    <Arrow />
  </a>
);

export const WallProject = ({ p, i }: { p: Project; i: number }) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const r = useElementProgress(ref, ['start 96%', 'start 56%']);

  const meta = useScrub(r, 0, 0.3);
  const title = useScrub(r, 0.1, 0.6);
  const titleY = useTransform(title, [0, 1], ['108%', '0%']);
  const tech = useScrub(r, 0.45, 0.8);
  const techY = useTransform(tech, [0, 1], [10, 0]);
  const links = useScrub(r, 0.62, 0.95);
  const linksY = useTransform(links, [0, 1], [10, 0]);
  const on = <T extends object>(s: T) => (safe ? s : undefined);

  const right = i % 2 === 1;
  const hasLinks = !!(p.liveUrl || p.githubUrl);

  return (
    <li className="list-none">
      <article
        ref={ref}
        aria-labelledby={`wall-${i}`}
        className={cn(
          'group flex flex-col py-[clamp(2.25rem,1.25rem+4.5vw,6rem)]',
          right ? 'items-end text-right' : 'items-start text-left'
        )}
      >
        <motion.p
          style={on({ opacity: meta })}
          className={cn('flex items-baseline gap-4 text-small text-cream-muted', right && 'flex-row-reverse')}
        >
          <span className="font-mono">{String(i + 1).padStart(2, '0')}</span>
          <span className="tracking-[0.14em]">{p.category.toUpperCase()}</span>
        </motion.p>

        <h3
          id={`wall-${i}`}
          className="mt-3 max-w-[16ch] overflow-hidden sm:max-w-[20ch] md:max-w-[22ch]"
          style={{
            fontSize: 'clamp(2.5rem, 1.1rem + 6.4vw, 8.25rem)',
            lineHeight: 0.98,
            letterSpacing: '-0.035em',
            paddingBlock: '0.08em',
            marginBlock: '-0.02em',
          }}
        >
          <motion.span
            style={on({ y: titleY })}
            className={cn(
              'block font-medium transition-colors duration-300 ease-out motion-reduce:transition-none',
              right
                ? 'text-background [-webkit-text-stroke:2.6px_hsl(var(--cream))] [paint-order:stroke_fill] group-hover:text-cream group-focus-within:text-cream'
                : 'text-cream'
            )}
          >
            {p.title}
          </motion.span>
        </h3>

        <motion.p style={on({ opacity: tech, y: techY })} className="mt-5 max-w-[34rem] text-small text-cream-muted">
          {p.technologies.join(' · ')}
        </motion.p>

        {hasLinks && (
          <motion.div
            style={on({ opacity: links, y: linksY })}
            className={cn('mt-3 flex flex-wrap gap-x-7', right && 'justify-end')}
          >
            {p.liveUrl && <WallLink href={p.liveUrl} label="Live site" title={p.title} />}
            {p.githubUrl && <WallLink href={p.githubUrl} label="Source code" title={p.title} />}
          </motion.div>
        )}
      </article>
    </li>
  );
};
