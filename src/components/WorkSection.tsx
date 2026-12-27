import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { MoreProjects } from '@/components/work/MoreProjects';
import { ProjectScene } from '@/components/work/ProjectScene';
import { projects } from '@/content/portfolio';

/** Each project slides over the one before it, and the shelf slides over the last. */
const WorkSection = () => (
  <section id="work" aria-labelledby="work-title">
    <Container className="pb-[clamp(2rem,1rem+3vw,4rem)] pt-[clamp(3rem,2rem+3vw,6rem)]">
      <h2 id="work-title" className="text-display">
        <MaskedWords text="Selected work" />
      </h2>
    </Container>
    {projects.map((p) => (
      <ProjectScene key={p.slug} p={p} />
    ))}
    <MoreProjects />
  </section>
);

export default WorkSection;
