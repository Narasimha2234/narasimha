import { ArrowRight } from 'lucide-react';
import { Fly, Roll } from '@/components/primitives/Hover';
import { PageLink } from '@/components/transition/PageTransition';
import { cn } from '@/lib/utils';
import type { Project } from '@/content/portfolio';

/** The words beside a pinned scene. Steps share one spot and swap as `active` changes. */
export const SceneText = ({ p, active, className, stacked }: { p: Project; active: number; className?: string; stacked?: boolean }) => (
  <div className={className}>
    <p className="text-small text-cream-soft">
      {p.platform}, {p.year}
    </p>
    <h3 className="mt-1 text-[clamp(2.25rem,1.4rem+3.2vw,4.75rem)] font-semibold leading-[1] tracking-[-0.05em]">{p.title}</h3>
    <div className={cn('mt-4 lg:mt-8', stacked ? 'space-y-5' : 'grid')}>
      {p.steps.map((s, i) => (
        <div
          key={s.title}
          className={cn(
            'transition-[opacity,transform] duration-ui ease-out',
            !stacked && '[grid-area:1/1]',
            !stacked && i !== active && 'pointer-events-none opacity-0',
            !stacked && i < active && '-translate-y-3',
            !stacked && i > active && 'translate-y-3',
            !stacked && i === active && 'delay-150'
          )}
        >
          <p className="text-h3 font-medium">{s.title}</p>
          <p className="mt-1.5 max-w-[36ch] text-cream-soft lg:mt-3">{s.text}</p>
        </div>
      ))}
    </div>
    <CaseLink p={p} className="mt-3 lg:mt-8" />
  </div>
);

export const CaseLink = ({ p, className }: { p: Project; className?: string }) => (
  <PageLink to={`/work/${p.slug}`} className={cn('tap hover-host inline-flex items-center gap-2 font-medium', className)}>
    <span className="ul-draw">
      <Roll>Read the case study</Roll>
    </span>
    <span className="sr-only"> for {p.title}</span>
    <Fly icon={ArrowRight} />
  </PageLink>
);
