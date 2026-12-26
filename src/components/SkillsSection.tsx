import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { Roll } from '@/components/primitives/Hover';
import { PageLink } from '@/components/transition/PageTransition';
import { projects, skills } from '@/content/portfolio';
import { ease, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Skills as a circuit. Projects are the supply, tools are the lamps, and the
 * wires are real relationships from the content file. Choosing a project lights
 * the tools it uses; choosing a tool lights the projects that used it.
 */
type Pick = { project: string } | { tool: string };
type Point = [number, number];
type Layout = {
  w: number;
  h: number;
  /** Where the horizontal rail runs, above the tool columns. */
  railY: number;
  sources: Record<string, Point[]>;
  /** x of each column's vertical rail. */
  rails: number[];
  lamps: Record<string, Point>;
};

const usersOf = (tool: string) => skills.flatMap((g) => g.tools).find(([n]) => n === tool)?.[1] ?? [];
const toolsOf = (slug: string) => skills.flatMap((g) => g.tools.filter(([, u]) => u.includes(slug)).map(([n]) => n));

/** Right-angled wire with softened corners. */
const wire = (pts: Point[], r = 12) => {
  let d = `M${pts[0][0]} ${pts[0][1]}`;
  for (let i = 1; i < pts.length; i++) {
    const [x, y] = pts[i];
    const next = pts[i + 1];
    if (!next) return `${d}L${x} ${y}`;
    const [px, py] = pts[i - 1];
    const before = Math.hypot(x - px, y - py);
    const after = Math.hypot(next[0] - x, next[1] - y);
    if (!before || !after) continue;
    const c = Math.min(r, before / 2, after / 2);
    d += `L${x - ((x - px) / before) * c} ${y - ((y - py) / before) * c}Q${x} ${y} ${x + ((next[0] - x) / after) * c} ${y + ((next[1] - y) / after) * c}`;
  }
  return d;
};

const SkillsSection = () => {
  const safe = useMotionSafe();
  const board = useRef<HTMLDivElement>(null);
  const powered = useInView(board, { once: true, margin: '0px 0px -30% 0px' });
  const [picked, setPicked] = useState<Pick>({ project: projects[0].slug });
  const [hovered, setHovered] = useState<Pick | null>(null);
  const [layout, setLayout] = useState<Layout | null>(null);

  const measure = useCallback(() => {
    const el = board.current;
    if (!el) return;
    const o = el.getBoundingClientRect();
    const box = (q: string) => [...el.querySelectorAll<HTMLElement>(q)].map((n) => ({ id: n.dataset.id!, r: n.getBoundingClientRect() }));
    const groups = box('[data-group]');
    const sources = box('[data-source]');
    const railY = groups[0].r.top - o.top;
    const beside = groups[0].r.left >= sources[0].r.right;
    const busX = beside ? (sources[0].r.right + groups[0].r.left) / 2 - o.left : 0;
    const mid = (a: number, b: number) => (a + b) / 2;
    setLayout({
      w: o.width,
      h: o.height,
      railY,
      rails: groups.map((g) => g.r.left - o.left + 5),
      sources: Object.fromEntries(
        sources.map(({ id, r }): [string, Point[]] => {
          const y = mid(r.top, r.bottom) - o.top;
          const x = mid(r.left, r.right) - o.left;
          return [id, beside ? [[r.right - o.left, y], [busX, y], [busX, railY]] : [[x, r.bottom - o.top], [x, railY]]];
        })
      ),
      lamps: Object.fromEntries(box('[data-lamp]').map(({ id, r }): [string, Point] => [id, [mid(r.left, r.right) - o.left, mid(r.top, r.bottom) - o.top]])),
    });
  }, []);

  useLayoutEffect(measure, [measure]);
  useEffect(() => {
    if (!board.current) return;
    const ro = new ResizeObserver(measure);
    ro.observe(board.current);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [measure]);

  const pick = hovered ?? picked;
  const litTools = !powered ? [] : 'tool' in pick ? [pick.tool] : toolsOf(pick.project);
  const litProjects = !powered ? [] : 'tool' in pick ? usersOf(pick.tool) : [pick.project];

  const lines = (slugs: string[], tools: string[]) =>
    !layout
      ? []
      : slugs.flatMap((slug) =>
          skills.flatMap((g, i) => {
            const ys = g.tools.filter(([n]) => tools.includes(n)).map(([n]) => layout.lamps[n]?.[1] ?? 0);
            if (!ys.length) return [];
            const x = layout.rails[i];
            return [{ id: `${slug}-${i}`, d: wire([...layout.sources[slug], [x, layout.railY], [x, Math.max(...ys)]]) }];
          })
        );

  // Hover previews on a mouse; touch and keyboard simply choose.
  const handlers = (p: Pick) => ({
    onClick: () => setPicked(p),
    onPointerEnter: (e: React.PointerEvent) => e.pointerType === 'mouse' && setHovered(p),
    onPointerLeave: () => setHovered(null),
  });
  const isPicked = (p: Pick) => JSON.stringify(p) === JSON.stringify(picked);
  const named = litProjects.map((s) => projects.find((p) => p.slug === s)!);
  const everyTool = skills.flatMap((g) => g.tools.map(([n]) => n));

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line bg-ink-raised">
      <Container className="py-[clamp(4rem,3rem+4vw,7.5rem)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 id="skills-title" className="text-display">
            <MaskedWords text="How it’s wired" />
          </h2>
          <p className="max-w-[34ch] text-lead text-cream-soft lg:pb-2">Pick a project to see what it runs on, or a tool to see where I used it.</p>
        </div>

        <div
          ref={board}
          className="relative mt-[clamp(2rem,1rem+3vw,4.5rem)] grid grid-cols-2 gap-x-4 lg:grid-cols-[minmax(15rem,1.35fr)_1fr_1fr_1fr] lg:gap-x-[clamp(1.5rem,3.4vw,4rem)]"
        >
          {layout && (
            <svg aria-hidden="true" width={layout.w} height={layout.h} fill="none" className="pointer-events-none absolute left-0 top-0 overflow-visible">
              {lines(projects.map((p) => p.slug), everyTool).map((l) => (
                <path key={l.id} d={l.d} stroke="hsl(var(--line))" strokeWidth="1.5" />
              ))}
              {lines(litProjects, litTools).map((l) => (
                <motion.path
                  key={`${JSON.stringify(pick)}-${l.id}`}
                  d={l.d}
                  stroke="hsl(var(--ember))"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={safe ? { pathLength: 0 } : false}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.85, ease: ease.inOut }}
                />
              ))}
            </svg>
          )}

          <ul className="col-span-2 mb-12 grid grid-cols-3 gap-2.5 lg:col-span-1 lg:mb-0 lg:grid-cols-1 lg:content-start lg:gap-4">
            {projects.map((p) => {
              const on = litProjects.includes(p.slug);
              const shot = p.phones[0] ?? p.web!;
              return (
                <li key={p.slug}>
                  <button
                    type="button"
                    data-source=""
                    data-id={p.slug}
                    aria-pressed={isPicked({ project: p.slug })}
                    {...handlers({ project: p.slug })}
                    className={cn(
                      'relative flex w-full flex-col gap-2.5 overflow-hidden rounded-lg border p-2 text-left transition-[border-color,background-color] duration-ui lg:flex-row lg:items-center lg:gap-4 lg:p-2.5 xl:gap-5',
                      on ? 'border-ember bg-ink-surface' : 'border-line bg-ink hover:border-cream/40'
                    )}
                  >
                    <img
                      src={shot.src}
                      alt=""
                      loading="lazy"
                      className={cn('h-20 w-full rounded object-cover object-top transition-[filter,opacity] duration-reveal lg:h-[5.25rem] lg:w-[5.25rem] xl:w-[7rem]', !on && 'opacity-55 grayscale')}
                    />
                    <span className="min-w-0 px-0.5 pb-0.5 lg:p-0">
                      <span className="block text-[clamp(0.875rem,4.1vw,1rem)] font-medium lg:text-h3">{p.title}</span>
                      <span className="hidden text-small text-cream-soft lg:block">{p.platform}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {skills.map((g, gi) => (
            <div key={g.title} data-group="" data-id={g.title} className={cn('pl-6 pt-6 lg:row-span-2 lg:pl-8', gi === 2 && 'max-lg:pt-9')}>
              <h3 className="text-[clamp(1.5rem,1rem+1.7vw,2.5rem)] font-semibold leading-none tracking-[-0.045em]">{g.title}</h3>
              <p className="mt-2 text-small text-cream-soft">{g.text}</p>
              <ul className="mt-4 lg:mt-6">
                {g.tools.map(([name], i) => {
                  const on = litTools.includes(name);
                  // Lamps come on as the current reaches them.
                  const delay = on && safe && 'project' in pick ? 0.5 + gi * 0.06 + i * 0.045 : 0;
                  return (
                    <li key={name} className="relative">
                      <span
                        aria-hidden="true"
                        data-lamp=""
                        data-id={name}
                        style={{ transitionDelay: `${delay}s` }}
                        className={cn(
                          'absolute -left-6 top-1/2 h-[11px] w-[11px] -translate-y-1/2 rounded-full border-[1.5px] transition-colors duration-ui lg:-left-8',
                          on ? 'border-ember bg-ember' : 'border-cream/30 bg-ink-raised'
                        )}
                      />
                      <button
                        type="button"
                        aria-pressed={isPicked({ tool: name })}
                        {...handlers({ tool: name })}
                        style={{ transitionDelay: `${delay}s` }}
                        className={cn(
                          'block min-h-11 w-full py-1.5 text-left text-[clamp(1.0625rem,0.85rem+0.7vw,1.4375rem)] font-medium leading-tight tracking-[-0.025em] transition-colors duration-ui',
                          on ? 'text-foreground' : 'text-cream-muted hover:text-foreground'
                        )}
                      >
                        {name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          <div className="self-end pb-2 pl-6 lg:col-start-1 lg:flex lg:flex-wrap lg:items-center lg:gap-x-[0.4em] lg:text-h3 lg:row-start-2 lg:self-start lg:pl-0 lg:pt-8">
            <p aria-live="polite" className="text-lead lg:text-[1em]">
              {'tool' in pick ? `I used ${pick.tool} in` : `${litTools.length || toolsOf(pick.project).length} tools behind`}
            </p>
            <div className="flex flex-wrap gap-x-5">
              {(named.length ? named : [projects[0]]).map((p) => (
                <PageLink key={p.slug} to={`/work/${p.slug}`} className="tap hover-host inline-flex items-center text-lead font-medium lg:text-[1em]">
                  <span className="ul-draw">
                    <Roll>{p.title}</Roll>
                  </span>
                </PageLink>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default SkillsSection;
