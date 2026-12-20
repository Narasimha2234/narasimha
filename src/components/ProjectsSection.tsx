import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { ProjectPanel } from '@/components/projects/ProjectPanel';
import { featured } from '@/components/projects/projectsData';
import ArchiveSection from '@/components/ArchiveSection';
import { duration, ease, inView, useMotionSafe } from '@/lib/motion';

/**
 * Selected projects as stacking case-study panels: each one slides up over the
 * previous as you scroll (large screens), and simply stacks on tablets and phones.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };
const reveals = ['right', 'up', 'left'] as const;

const ProjectsSection = () => {
  const safe = useMotionSafe();
  return (
    <>
      <section id="projects" aria-labelledby="projects-title" className="section-y border-t border-line">
        <Container>
          <div className="mb-[clamp(1.5rem,1.2rem+1.5vw,2.75rem)]">
            <motion.div
              initial={safe ? { opacity: 0, y: 10 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: duration.reveal, ease: ease.expo }}
              className="mb-4 flex items-baseline justify-between gap-6 text-small tracking-[0.18em] text-cream-muted"
            >
              <p>SELECTED PROJECTS</p>
              <p className="hidden md:block">MOBILE / WEB</p>
            </motion.div>
            <motion.h2 id="projects-title" className="overflow-hidden text-h1 leading-[1.02]" style={mask} initial={safe ? "hidden" : false} whileInView="show" viewport={inView}>
              <motion.span
                className="block"
                variants={{ hidden: { y: "115%" }, show: { y: "0%" } }}
                transition={{ duration: duration.signature, ease: ease.expo, delay: 0.08 }}
              >
                Work in motion<span className="text-ember">.</span>
              </motion.span>
            </motion.h2>
            <motion.p
              initial={safe ? { opacity: 0, y: 10 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: duration.reveal, ease: ease.expo, delay: 0.25 }}
              className="mt-4 max-w-measure text-lead text-cream-soft"
            >
              Real products. Thoughtful engineering.
            </motion.p>
          </div>

          <ol className="space-y-6">
            {featured.map((p, i) => (
              <ProjectPanel key={p.title} p={p} i={i} reveal={reveals[i % reveals.length]} flip={i % 2 === 1} position={p.title === 'UltraClips' ? '70% 50%' : undefined} />
            ))}
          </ol>
        </Container>
      </section>
      <ArchiveSection />
    </>
  );
};

export default ProjectsSection;
