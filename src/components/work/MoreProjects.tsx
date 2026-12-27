import { useState } from 'react';
import { Container } from '@/components/primitives/Container';
import { Fly } from '@/components/primitives/Hover';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { Browser, Phone } from '@/components/devices/Devices';
import { moreProjects } from '@/content/portfolio';
import { cn } from '@/lib/utils';

/** Large panels in each project's colour. One is open at a time; on small screens they are cards to swipe. */
export const MoreProjects = () => {
  const [open, setOpen] = useState(0);
  return (
    <div className="relative z-10 flex min-h-screen flex-col justify-center overflow-hidden rounded-t-[1.75rem] bg-ink pb-[clamp(4rem,3rem+4vw,8rem)] pt-[clamp(3.5rem,2.5rem+4vw,7rem)] lg:rounded-t-[2.5rem]">
      <Container>
        <h3 className="text-display">
          <MaskedWords text="More projects" />
        </h3>
      </Container>
      <Container className="max-lg:px-0">
        <ul className="shelf mt-[clamp(1.75rem,1rem+3vw,3.5rem)] flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain max-lg:scroll-px-[var(--gutter)] max-lg:px-[var(--gutter)] lg:h-[clamp(32rem,74svh,42rem)] lg:overflow-visible">
          {moreProjects.map((m, i) => (
            <li key={m.title} data-open={i === open} className="shelf-panel shrink-0 snap-start max-lg:h-[30rem] max-lg:w-[min(80vw,24rem)]">
              <a
                href={m.href}
                target="_blank"
                rel="noopener noreferrer"
                onPointerEnter={(e) => e.pointerType === 'mouse' && setOpen(i)}
                onFocus={(e) => e.currentTarget.matches(':focus-visible') && setOpen(i)}
                onClick={(e) => {
                  // On a large touch screen the first tap opens the panel, the second visits.
                  if (i !== open && window.matchMedia('(min-width: 1024px)').matches) {
                    e.preventDefault();
                    setOpen(i);
                  }
                }}
                style={{ backgroundColor: m.theme.bg, color: m.theme.fg }}
                className="hover-host relative block h-full overflow-hidden rounded-[1.5rem] [--roll-to:currentColor] focus-visible:!outline-current focus-visible:-outline-offset-8"
              >
                <span className="absolute inset-x-6 top-6 block lg:inset-x-7 lg:top-7">
                  <span className="flex items-start justify-between gap-4">
                    <span className="block text-[1.75rem] font-semibold leading-none tracking-[-0.045em] lg:text-[2.25rem]">{m.title}</span>
                    <span className="shelf-more shrink-0 pt-0.5">
                      <Fly className="h-6 w-6" />
                    </span>
                  </span>
                  <span className="mt-2 block text-small opacity-85">{m.platform}</span>
                  <span className="shelf-more mt-3 block lg:absolute lg:left-0 lg:top-full lg:mt-3 lg:w-[34rem]">
                    <span className="block max-w-[40ch] leading-snug">{m.summary}</span>
                    <span className="mt-1.5 block text-small opacity-85">{m.stack.join(', ')}</span>
                  </span>
                </span>
                <span className={cn('absolute left-6 top-[13.5rem] block lg:left-7', m.phone && 'shelf-phone')}>
                  {m.phone ? (
                    <Phone shot={m.image} className="work-shadow w-[14.5rem] lg:w-[19rem]" />
                  ) : (
                    <Browser shot={m.image} url={`${m.title.toLowerCase().replace(/\s+/g, '')}.example`} className="work-shadow w-[30rem] lg:w-[clamp(36rem,49vw,46rem)]" />
                  )}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
};
