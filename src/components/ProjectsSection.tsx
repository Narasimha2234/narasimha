import { motion, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { useFlowActive, useFlowReveal } from '@/components/flow/FlowProvider';
import { FeaturedProject } from '@/components/projects/FeaturedProject';
import { featured } from '@/components/projects/projectsData';
import ArchiveSection from '@/components/ArchiveSection';
import { useScrub } from '@/lib/motion';

/**
 * Selected projects: an asymmetric product gallery. The master orange line from
 * About and Technologies arrives at the label first; label, headline and
 * description then follow it. Each project after that has its own scroll range.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

const Intro = () => {
  const active = useFlowActive();
  const labelR = useFlowReveal('projLabel', 70);
  const headR = useFlowReveal('projHead', 130);
  const descR = useFlowReveal('projDesc', 150);
  const headY = useTransform(useScrub(headR, 0, 1), [0, 1], ['115%', '0%']);
  const descY = useTransform(descR, [0, 1], [10, 0]);
  const on = <T extends object>(s: T) => (active ? s : undefined);

  return (
    <div className="mb-[clamp(1.95rem,1.46rem+2.44vw,3.9rem)]">
      <div className="mb-6 flex items-baseline justify-between gap-6">
        <motion.p
          data-flow="proj-label"
          style={on({ opacity: labelR })}
          className="text-small tracking-[0.18em] text-cream-muted"
        >
          SELECTED PROJECTS
        </motion.p>
        <motion.p
          style={on({ opacity: descR })}
          className="hidden text-small tracking-[0.18em] text-cream-muted md:block"
        >
          MOBILE / WEB
        </motion.p>
      </div>
      <h2 id="projects-title" className="overflow-hidden text-display leading-[0.98]" style={mask}>
        <motion.span className="block" style={on({ y: headY })}>
          Work in motion<span className="text-ember">.</span>
        </motion.span>
      </h2>
      <motion.p style={on({ opacity: descR, y: descY })} className="mt-6 max-w-measure text-lead text-cream-soft">
        Real products. Thoughtful engineering.
      </motion.p>
    </div>
  );
};

const ProjectsSection = () => {
  const [mobile, ultra, web] = featured;
  return (
    <>
      <section id="projects" aria-labelledby="projects-title" className="section-y border-t border-line">
        <Container>
          <Intro />

          <div className="grid gap-x-[clamp(0.98rem,2.44vw,2.92rem)] gap-y-[clamp(1.95rem,1.46rem+2.44vw,3.41rem)] md:grid-cols-12">
            <FeaturedProject
              p={mobile}
              n="01"
              reveal="right"
              className="md:col-span-6"
              canvasClass="aspect-[16/10]"
              infoClass="mt-5"
            />
            <FeaturedProject
              p={ultra}
              n="02"
              reveal="up"
              className="md:col-span-5 md:col-start-8 md:mt-[clamp(1.95rem,4.88vw,5.36rem)] lg:col-span-3 lg:col-start-9"
              canvasClass="aspect-[1/1]"
              position="76% 50%"
              infoClass="mt-5"
            />
            <FeaturedProject
              p={web}
              n="03"
              reveal="right"
              className="grid gap-y-5 md:col-span-12 md:mt-[clamp(0rem,1.46vw,1.46rem)] lg:grid-cols-12 lg:gap-x-[clamp(0.98rem,2.44vw,2.92rem)] lg:items-end"
              imageClass="lg:order-2 lg:col-span-7"
              canvasClass="aspect-[1897/874]"
              infoClass="lg:order-1 lg:col-span-5"
            />
          </div>
        </Container>
      </section>
      <ArchiveSection />
    </>
  );
};

export default ProjectsSection;
