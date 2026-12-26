import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { Roll } from '@/components/primitives/Hover';
import { PageLink } from '@/components/transition/PageTransition';
import { projects, skills } from '@/content/portfolio';

/** Create, Integrate, Ship: three layers that stack over one another while scrolling. */
const surfaces = ['bg-[#1d1b1a]', 'bg-[#282522]', 'bg-ember text-ink'];

const SkillsSection = () => (
  <section id="skills" aria-labelledby="skills-title">
    <Container className="pb-[clamp(2rem,1.5rem+2vw,4rem)] pt-[clamp(4rem,3rem+4vw,8rem)]">
      <h2 id="skills-title" className="text-display">
        <MaskedWords text="From code to release" />
      </h2>
    </Container>
    {skills.map((s, i) => {
      const onEmber = i === 2;
      return (
        <article key={s.title} aria-labelledby={`skill-${i}`} className={`skill-layer rounded-t-[1.75rem] ${surfaces[i]}`}>
          <Container className="grid gap-x-12 gap-y-7 py-[clamp(2.25rem,1.5rem+3vw,3rem)] lg:min-h-[20rem] lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h3 id={`skill-${i}`} className="text-[clamp(3rem,2rem+4.5vw,6.5rem)] font-semibold leading-[0.95] tracking-[-0.055em]">
                {s.title}
              </h3>
              <p className={`mt-3 text-lead ${onEmber ? 'text-ink/80' : 'text-cream-soft'}`}>{s.text}</p>
            </div>
            <div className="flex flex-col justify-between gap-7 lg:col-span-7 lg:pt-3">
              <ul className="flex flex-wrap gap-x-[0.9em] gap-y-1 text-h2 font-medium leading-[1.3]">
                {s.tools.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
              <p className={`flex flex-wrap items-center gap-x-5 ${onEmber ? 'text-ink/80' : 'text-cream-soft'}`}>
                Used in
                {s.usedIn.map((slug) => {
                  const p = projects.find((x) => x.slug === slug);
                  return (
                    p && (
                      <PageLink
                        key={slug}
                        to={`/work/${slug}`}
                        className={`tap hover-host inline-flex items-center ${onEmber ? 'text-ink underline underline-offset-4' : 'text-foreground'}`}
                      >
                        {onEmber ? p.title : <span className="ul-draw"><Roll>{p.title}</Roll></span>}
                      </PageLink>
                    )
                  );
                })}
              </p>
            </div>
          </Container>
        </article>
      );
    })}
  </section>
);

export default SkillsSection;
