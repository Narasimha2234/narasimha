import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Container } from '@/components/primitives/Container';
import { Fly, Roll } from '@/components/primitives/Hover';
import { LitText } from '@/components/primitives/LitText';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { Reel } from '@/components/primitives/Reel';
import { Browser, BrowserBar, Phone } from '@/components/devices/Devices';
import { PageLink } from '@/components/transition/PageTransition';
import { projects, type Project } from '@/content/portfolio';
import { useBox } from '@/hooks/use-box';
import { useEmWidth } from '@/hooks/use-em-width';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { theme } from '@/lib/project-theme';
import { cn } from '@/lib/utils';
import NotFound from './NotFound';

/** Sized to run the full width of the page, but never taller than its share of the screen. */
const BigName = ({ p, as: Tag, children }: { p: Project; as: 'h1' | 'span'; children: React.ReactNode }) => {
  const ref = useRef<HTMLHeadingElement>(null);
  const em = useEmWidth(ref, p.title);
  return (
    <Tag
      ref={ref}
      style={{ fontSize: `min(calc((min(100vw, var(--content-max)) - 2 * var(--gutter)) / ${em.toFixed(3)}), 36svh)` }}
      className="-ml-[0.02em] block w-max whitespace-nowrap font-semibold leading-[0.95] tracking-[-0.06em]"
    >
      {children}
    </Tag>
  );
};

/** Devices standing in the cover and running off its bottom edge. */
const Devices = ({ p, eager }: { p: Project; eager?: boolean }) => {
  if (p.kind === 'mobile')
    return (
      <div className="flex justify-center gap-[4%] lg:justify-end">
        {p.phones.map((s, i) => (
          <Phone key={s.src} shot={s} eager={eager} className={cn('work-shadow w-[46%] shrink-0 lg:w-[30%]', i !== 1 && 'mt-[9%]')} />
        ))}
      </div>
    );
  if (p.kind === 'web') return <Browser shot={p.web!} url={p.url} eager={eager} ratio="1 / 1" className="work-shadow" />;
  return (
    <div className="relative">
      <Browser shot={p.web!} url={p.url} eager={eager} className="work-shadow ml-auto w-[125%] max-lg:ml-[18%] lg:w-[88%]" />
      <Phone shot={p.phones[0]} eager={eager} className="work-shadow absolute left-0 top-[16%] w-[42%] lg:w-[27%]" />
    </div>
  );
};

const Out = ({ href, label, solid }: { href: string; label: string; solid?: boolean }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className={cn(
      'hover-host inline-flex h-12 items-center gap-2 rounded-full border-2 border-[var(--p-fg)] px-6 font-medium transition-transform duration-ui active:scale-[0.96]',
      solid ? 'bg-[var(--p-fg)] text-[var(--p-bg)] [--roll-to:var(--p-bg)]' : '[--roll-to:var(--p-fg)]'
    )}
  >
    <Roll>{label}</Roll>
    <Fly />
  </a>
);

const Cover = ({ p }: { p: Project }) => {
  const safe = useMotionSafe();
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 900], [0, safe ? -44 : 0]);
  const links = [
    [p.liveUrl, 'Live site'],
    [p.storeUrl, 'App stores'],
    [p.githubUrl, 'Source code'],
  ].filter((l): l is [string, string] => !!l[0]);

  return (
    <header style={theme(p)} className="on-panel mt-[4.5rem] overflow-hidden rounded-t-[1.75rem] bg-[var(--p-bg)] text-[var(--p-fg)] lg:h-[max(38rem,calc(100svh-4.5rem))] lg:rounded-t-[2.5rem]">
      <Container className="flex h-full flex-col pt-5 lg:pt-7">
        <PageLink to="/#work" className="tap hover-host inline-flex items-center gap-2 self-start font-medium [--roll-to:var(--p-fg)]">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          <Roll>All work</Roll>
        </PageLink>
        <BigName p={p} as="h1">
          <MaskedWords text={p.title} delay={0.3} />
        </BigName>

        <div className="mt-4 grid min-h-0 flex-1 gap-9 lg:mt-7 lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-12">
          <div className="lg:col-span-4 lg:flex lg:flex-col lg:justify-between lg:pb-12">
            <p className="max-w-[26ch] text-[clamp(1.375rem,1rem+1.35vw,2.125rem)] font-medium leading-[1.18] tracking-[-0.035em]">{p.summary}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map(([href, label], i) => (
                <Out key={label} href={href} label={label} solid={!i} />
              ))}
            </div>
          </div>
          <motion.div
            initial={safe ? { y: '70%' } : false}
            animate={{ y: 0 }}
            transition={{ duration: duration.signature, ease: ease.expo, delay: 0.4 }}
            className="max-lg:h-[23rem] max-lg:sm:h-[34rem] lg:col-span-8"
          >
            <motion.div style={{ y: lift }}>
              <Devices p={p} eager />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </header>
  );
};

const Story = ({ p }: { p: Project }) => {
  const facts = [
    ['Role', p.role],
    ['Time', `${p.duration}, ${p.year}`],
    ['Built with', p.stack.join(', ')],
  ];
  const big = 'text-[clamp(1.75rem,1.1rem+2.7vw,3.5rem)] font-medium leading-[1.16] tracking-[-0.045em]';
  return (
    <Container className="pb-[clamp(5rem,3rem+7vw,11rem)] pt-[clamp(2.5rem,2rem+2vw,4rem)]">
      <dl className="grid gap-x-12 gap-y-5 sm:grid-cols-2 lg:grid-cols-12">
        {facts.map(([k, v], i) => (
          <div key={k} className={i === 2 ? 'sm:col-span-2 lg:col-span-6' : 'lg:col-span-3'}>
            <dt className="text-cream-soft">{k}</dt>
            <dd className="mt-1 text-h3 font-medium">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-[clamp(4.5rem,3rem+7vw,10rem)] space-y-[clamp(4rem,3rem+6vw,9rem)]">
        {[
          ['The problem', p.problem],
          ['What I built', p.built],
        ].map(([title, text]) => (
          <section key={title} className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
            <h2 className="text-h3 font-medium text-ember lg:col-span-3 lg:pt-3">{title}</h2>
            <LitText text={text} className={cn(big, 'lg:col-span-9')} />
          </section>
        ))}
      </div>
    </Container>
  );
};

/** The device that keeps you company: it changes screen with each decision. */
const Screens = ({ p, active }: { p: Project; active: number }) => {
  const safe = useMotionSafe();
  const [view, viewBox] = useBox<HTMLDivElement>();
  const [page, pageBox] = useBox<HTMLImageElement>();
  const move = safe ? { duration: 0.9, ease: ease.expo } : { duration: 0 };
  if (!p.phones.length) {
    const travel = Math.max(0, pageBox.h - viewBox.h);
    return (
      <div className="work-shadow absolute inset-x-[7%] bottom-0 top-[12%] flex flex-col overflow-hidden rounded-t-[12px] bg-ink-surface lg:left-[9%] lg:right-0 lg:rounded-tr-none">
        <BrowserBar url={p.url} />
        <div ref={view} className="relative min-h-0 flex-1 overflow-hidden">
          <motion.img ref={page} src={p.web!.src} alt={p.web!.alt} initial={false} animate={{ y: -travel * (active / Math.max(1, p.decisions.length - 1)) * 0.8 }} transition={move} className="block w-full" />
        </div>
      </div>
    );
  }
  const shown = Math.min(active, p.phones.length - 1);
  return (
    <Phone className="work-shadow absolute left-1/2 top-[9%] w-[min(62%,19rem)] -translate-x-1/2 lg:top-1/2 lg:h-[min(84%,50rem)] lg:w-auto lg:-translate-y-1/2">
      {p.phones.map((s, i) => (
        <motion.img key={s.src} src={s.src} alt={s.alt} aria-hidden={i !== shown} initial={false} animate={{ x: `${(i - shown) * 100}%` }} transition={move} className="absolute inset-0 h-full w-full object-cover" />
      ))}
    </Phone>
  );
};

const Decisions = ({ p }: { p: Project }) => {
  const safe = useMotionSafe();
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * (window.innerWidth < 1024 ? 0.76 : 0.6);
      let at = 0;
      rows.current.forEach((r, i) => {
        if (r && r.getBoundingClientRect().top <= line) at = i;
      });
      setActive(at);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <section aria-labelledby="decisions-title" className="rounded-t-[1.75rem] bg-cream text-ink lg:rounded-t-[2.5rem]">
      <Container className="pb-[clamp(5rem,3rem+6vw,9rem)] pt-[clamp(3.5rem,2.5rem+4vw,7rem)]">
        <h2 id="decisions-title" className="max-w-[12ch] text-display">
          <MaskedWords text="Decisions that mattered" />
        </h2>
        <div className="mt-[clamp(1.5rem,1rem+3vw,4rem)] lg:grid lg:grid-cols-12 lg:gap-x-16">
          <div className="case-stage z-10 -mx-[var(--gutter)] bg-cream px-[var(--gutter)] pb-3 pt-3 lg:col-span-6 lg:mx-0 lg:h-svh lg:bg-transparent lg:px-0 lg:py-6">
            <div style={theme(p)} className="relative h-[40svh] min-h-[15rem] overflow-hidden rounded-[1.5rem] bg-[var(--p-bg)] lg:h-full lg:rounded-[2rem]">
              <Screens p={p} active={active} />
            </div>
          </div>
          <ol className="lg:col-span-6">
            {p.decisions.map((d, i) => (
              <li
                key={d.title}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                className={cn(
                  'flex min-h-[34svh] flex-col justify-center py-8 transition-opacity duration-reveal lg:min-h-[70svh] lg:py-0 lg:first:min-h-svh lg:last:min-h-svh',
                  safe && i !== active && 'lg:opacity-30'
                )}
              >
                <h3 className="text-h1 leading-[1.02]">{d.title}</h3>
                <p className="mt-4 max-w-[36ch] text-[clamp(1.125rem,1rem+0.7vw,1.5rem)] leading-[1.4] tracking-[-0.015em] text-ink/80">{d.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

/** Digits roll up from zero; anything else in the value ("k", ".", "s") just stands there. */
const Rolling = ({ value, on, safe }: { value: string; on: boolean; safe: boolean }) => (
  <span className="flex">
    <span className="sr-only">{value}</span>
    <span aria-hidden="true" className="-ml-[0.05em] flex">
      {value.split('').map((c, i) =>
        /\d/.test(c) ? (
          <Reel key={i} value={on || !safe ? Number(c) : 0} delay={0.1 + i * 0.09} safe={safe} />
        ) : (
          <span key={i} className="flex h-[1.04em] items-center leading-none">
            {c}
          </span>
        )
      )}
    </span>
  </span>
);

const Results = ({ p }: { p: Project }) => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLDListElement>(null);
  const seen = useInView(ref, { once: true, margin: '0px 0px -25% 0px' });
  return (
    <section aria-labelledby="results-title" style={theme(p)} className="relative z-10 -mt-8 rounded-t-[1.75rem] bg-[var(--p-bg)] text-[var(--p-fg)] lg:-mt-10 lg:rounded-t-[2.5rem]">
      <Container className="pb-[clamp(6rem,5rem+5vw,11rem)] pt-[clamp(3.5rem,2.5rem+4vw,7rem)]">
        <h2 id="results-title" className="text-h1">
          The result
        </h2>
        <dl ref={ref} className="mt-[clamp(1.5rem,1rem+3vw,4rem)] grid lg:grid-cols-3 lg:gap-10">
          {p.results.map((r) => (
            <div
              key={r.label}
              className="flex flex-row-reverse items-center justify-between gap-5 border-t-2 border-[color-mix(in_srgb,var(--p-fg)_30%,transparent)] py-4 lg:flex-col-reverse lg:items-start lg:justify-end lg:gap-2 lg:pt-7"
            >
              <dt className="text-right text-lead leading-snug max-lg:max-w-[8rem] lg:text-left lg:text-h3">{r.label}</dt>
              <dd className="text-[clamp(4.25rem,20vw,7rem)] font-semibold tracking-[-0.04em] lg:text-[min(10vw,10rem)]">
                <Rolling value={r.value} on={seen} safe={safe} />
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
};

const Next = ({ p }: { p: Project }) => (
  <PageLink
    to={`/work/${p.slug}`}
    style={theme(p)}
    className="on-panel hover-host group relative z-10 -mt-8 block overflow-hidden rounded-t-[1.75rem] bg-[var(--p-bg)] text-[var(--p-fg)] shadow-[0_-24px_60px_-30px_rgb(0_0_0/0.5)] focus-visible:-outline-offset-8 lg:-mt-10 lg:rounded-t-[2.5rem]"
  >
    <Container className="pt-8 lg:pt-12">
      <span className="flex items-center justify-between text-h3 font-medium">
        Next project
        <Fly icon={ArrowRight} className="h-7 w-7" />
      </span>
      <BigName p={p} as="span">
        {p.title}
      </BigName>
      <span aria-hidden="true" className="mt-5 block h-[clamp(11rem,34svh,20rem)] transition-transform duration-reveal ease-expo group-hover:-translate-y-6 motion-reduce:transition-none lg:ml-auto lg:w-[66%]">
        <Devices p={p} />
      </span>
    </Container>
  </PageLink>
);

const CaseStudy = () => {
  const { slug } = useParams();
  const i = projects.findIndex((x) => x.slug === slug);
  const p = projects[i];

  useEffect(() => {
    if (!p) return;
    const before = document.title;
    document.title = `${p.title} | Narasimha Odugu`;
    return () => {
      document.title = before;
    };
  }, [p]);

  if (!p) return <NotFound />;
  return (
    <article key={p.slug}>
      <Cover p={p} />
      <Story p={p} />
      <Decisions p={p} />
      <Results p={p} />
      <Next p={projects[(i + 1) % projects.length]} />
    </article>
  );
};

export default CaseStudy;
