import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { Fly, Roll } from '@/components/primitives/Hover';
import { Browser, Phone } from '@/components/devices/Devices';
import { PageLink } from '@/components/transition/PageTransition';
import { projects, type Project } from '@/content/portfolio';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import NotFound from './NotFound';

const Cover = ({ p }: { p: Project }) => {
  if (p.kind === 'mobile')
    return (
      <div className="mx-auto grid max-w-[60rem] grid-cols-3 items-start gap-[4%]">
        {p.phones.map((s, i) => (
          <Phone key={s.src} shot={s} eager className={i === 1 ? '' : 'mt-[18%]'} />
        ))}
      </div>
    );
  if (p.kind === 'web') return <Browser shot={p.web!} url={p.url} eager ratio="16 / 9" />;
  return (
    <div className="relative mx-auto max-w-[72rem] pb-[8%]">
      <Browser shot={p.web!} url={p.url} eager className="ml-auto w-[88%]" />
      <Phone shot={p.phones[0]} eager className="absolute bottom-0 left-0 w-[24%]" />
    </div>
  );
};

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
    <h2 className="text-h2 font-medium lg:col-span-4">{title}</h2>
    <div className="lg:col-span-8">{children}</div>
  </section>
);

const Out = ({ href, label }: { href: string; label: string }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="tap hover-host inline-flex items-center gap-1.5 font-medium">
    <span className="ul-draw">
      <Roll>{label}</Roll>
    </span>
    <Fly />
  </a>
);

const CaseStudy = () => {
  const { slug } = useParams();
  const safe = useMotionSafe();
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
  const next = projects[(i + 1) % projects.length];
  const facts = [
    ['Role', p.role],
    ['Platform', p.platform],
    ['Time', `${p.duration}, ${p.year}`],
    ['Built with', p.stack.join(', ')],
  ];

  return (
    <article key={p.slug}>
      <header>
        <Container className="pt-[clamp(7rem,6rem+5vw,11rem)]">
          <h1 className="text-[clamp(3.75rem,2rem+10vw,13rem)] font-semibold leading-[0.88] tracking-[-0.06em]">
            <MaskedWords text={p.title} delay={0.3} />
          </h1>
          <div className="mt-8 grid gap-x-12 gap-y-8 lg:mt-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="max-w-[30ch] text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] font-medium leading-[1.2] tracking-[-0.03em]">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-x-7">
                {p.liveUrl && <Out href={p.liveUrl} label="Live site" />}
                {p.storeUrl && <Out href={p.storeUrl} label="App stores" />}
                {p.githubUrl && <Out href={p.githubUrl} label="Source code" />}
              </div>
            </div>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:col-span-6">
              {facts.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-small text-cream-muted">{k}</dt>
                  <dd className="mt-0.5">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </header>

      <div className="relative mt-[clamp(3rem,2rem+4vw,6rem)]">
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[34%] bg-ink-raised" />
        <Container className="relative pb-[clamp(3rem,2rem+4vw,6rem)]">
          <motion.div
            initial={safe ? { opacity: 0, y: 90 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: duration.signature, ease: ease.expo, delay: 0.45 }}
          >
            <Cover p={p} />
          </motion.div>
        </Container>
      </div>

      <Container className="space-y-[clamp(4rem,3rem+4vw,8rem)] py-[clamp(4rem,3rem+4vw,8rem)]">
        <Block title="The problem">
          <p className="max-w-[46ch] text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] leading-[1.3] tracking-[-0.025em]">{p.problem}</p>
        </Block>
        <Block title="What I built">
          <p className="max-w-[46ch] text-[clamp(1.375rem,1.1rem+1.2vw,2.125rem)] leading-[1.3] tracking-[-0.025em]">{p.built}</p>
        </Block>

        {p.kind === 'both' && (
          <div className="grid grid-cols-2 gap-[6%] rounded-lg bg-ink-raised px-[8%] pt-[8%] md:px-[20%]">
            {p.phones.map((s, n) => (
              <div key={s.src} className={`overflow-hidden ${n ? 'mt-[16%]' : ''}`}>
                <Phone shot={s} className="-mb-[30%]" />
              </div>
            ))}
          </div>
        )}
        {p.kind === 'web' && (
          <div className="overflow-hidden rounded-lg bg-ink-surface">
            <img src={p.web!.src} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover object-[50%_38%]" />
          </div>
        )}

        <Block title="Decisions that mattered">
          <ul>
            {p.decisions.map((d) => (
              <li key={d.title} className="grid gap-x-10 gap-y-2 border-t border-line py-6 md:grid-cols-2">
                <h3 className="text-h3 font-medium">{d.title}</h3>
                <p className="text-cream-soft">{d.text}</p>
              </li>
            ))}
          </ul>
        </Block>
        <Block title="The result">
          <dl className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {p.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-2 text-cream-soft">{r.label}</dt>
                <dd className="text-[clamp(3rem,2rem+3.5vw,5.5rem)] font-semibold leading-none tracking-[-0.055em]">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Block>
      </Container>

      <PageLink to={`/work/${next.slug}`} className="next-case group relative block overflow-hidden border-t border-line bg-ink-raised">
        <Container className="flex items-center justify-between gap-6">
          <span className="block py-[clamp(3rem,2rem+5vw,8rem)]">
            <span className="block text-lead text-cream-soft">Next project</span>
            <span className="mt-2 block text-[clamp(2.75rem,1.5rem+7vw,9rem)] font-semibold leading-[0.95] tracking-[-0.06em] transition-colors duration-ui group-hover:text-ember">
              {next.title}
            </span>
          </span>
          <span aria-hidden="true" className="w-[24%] max-w-[17rem] shrink-0 self-start pt-[clamp(2rem,1rem+3vw,5rem)] transition-transform duration-reveal ease-expo group-hover:-translate-y-4 motion-reduce:transition-none">
            {next.phones[0] ? (
              <Phone shot={{ ...next.phones[0], alt: '' }} className="-mb-[80%]" />
            ) : (
              <Browser shot={{ ...next.web!, alt: '' }} url={next.url} ratio="3 / 4" className="-mb-[40%]" />
            )}
          </span>
        </Container>
      </PageLink>
    </article>
  );
};

export default CaseStudy;
