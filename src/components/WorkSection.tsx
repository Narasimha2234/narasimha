import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { Fly } from '@/components/primitives/Hover';
import { MorphScene } from '@/components/work/MorphScene';
import { PhonesScene } from '@/components/work/PhonesScene';
import { BrowserScene } from '@/components/work/BrowserScene';
import { moreProjects, projects } from '@/content/portfolio';

const scenes = { both: MorphScene, mobile: PhonesScene, web: BrowserScene };

const WorkSection = () => (
  <section id="work" aria-labelledby="work-title">
    <Container className="pt-[clamp(3rem,2rem+3vw,6rem)]">
      <h2 id="work-title" className="text-display">
        <MaskedWords text="Selected work" />
      </h2>
    </Container>

    {projects.map((p) => {
      const Scene = scenes[p.kind];
      return <Scene key={p.slug} p={p} />;
    })}

    <Container className="relative z-10 pb-[clamp(4rem,3rem+4vw,8rem)] pt-[clamp(5rem,4rem+4vw,9rem)]">
      <h3 className="text-h1">Smaller builds</h3>
      <ul className="mt-[clamp(1.5rem,1rem+2vw,3rem)] border-b border-line">
        {moreProjects.map((m) => (
          <li key={m.title} className="border-t border-line">
            <a
              href={m.href}
              target="_blank"
              rel="noopener noreferrer"
              className="small-build hover-host grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-6 md:grid-cols-[1fr_minmax(0,22rem)_16rem] md:gap-x-10 md:py-7"
            >
              <span>
                <span className="flex items-center gap-3 text-h2 font-medium">
                  {m.title}
                  <Fly className="h-[0.7em] w-[0.7em]" />
                </span>
                <span className="mt-1 block text-small text-cream-soft">{m.platform}</span>
              </span>
              <span className="order-3 col-span-2 text-cream-soft md:order-none md:col-span-1">
                {m.summary}
                <span className="mt-1.5 block text-small text-cream-muted">{m.stack.join(', ')}</span>
              </span>
              <span className="build-shot block h-20 w-28 overflow-hidden rounded-md bg-ink-surface md:h-40 md:w-full">
                <img
                  src={m.image.src}
                  alt={m.image.alt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${m.phone ? 'object-[50%_62%]' : 'object-top'}`}
                />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </Container>
  </section>
);

export default WorkSection;
