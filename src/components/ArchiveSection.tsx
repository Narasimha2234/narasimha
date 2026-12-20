import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { Fly } from '@/components/primitives/Hover';
import { archive } from '@/components/projects/projectsData';
import { ProjectLinks } from '@/components/projects/ProjectLinks';
import { duration, ease, inView, useMotionSafe } from '@/lib/motion';

/**
 * More Projects: plain, title-led entries. A project with a live site has its
 * title as the link; the rest is one line and the stack. Generated from the data.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

const ArchiveSection = () => {
  const safe = useMotionSafe();
  return (
    <section id="archive" aria-labelledby="archive-title" className="section-y border-t border-line">
      <Container>
        <motion.p
          initial={safe ? { opacity: 0, y: 10 } : false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={inView}
          transition={{ duration: duration.reveal, ease: ease.expo }}
          className="mb-4 text-small tracking-[0.18em] text-cream-muted"
        >
          MORE PROJECTS
        </motion.p>
        <motion.h2 id="archive-title" className="overflow-hidden text-h1 leading-[1.02]" style={mask} initial={safe ? 'hidden' : false} whileInView="show" viewport={inView}>
          <motion.span
            className="block"
            variants={{ hidden: { y: '115%' }, show: { y: '0%' } }}
            transition={{ duration: duration.signature, ease: ease.expo, delay: 0.08 }}
          >
            Always building<span className="text-ember">.</span>
          </motion.span>
        </motion.h2>

        <ol className="mt-[clamp(2rem,1.5rem+2.5vw,4rem)] space-y-[clamp(2rem,1.5rem+2.5vw,3.5rem)] md:ml-[calc(100%/12*4)]">
          {archive.map((p, i) => (
            <motion.li
              key={p.title}
              initial={safe ? { opacity: 0, y: 18 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: duration.reveal, ease: ease.expo }}
              aria-labelledby={`more-${i}`}
            >
              <h3 id={`more-${i}`} className="text-h2">
                {p.liveUrl ? (
                  <a
                    href={p.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-host inline-flex items-center gap-3 outline-none transition-colors duration-ui hover:text-ember focus-visible:text-ember"
                  >
                    <span>{p.title}</span>
                    <Fly className="h-[0.6em] w-[0.6em]" />
                    <span className="sr-only"> (opens live site)</span>
                  </a>
                ) : (
                  p.title
                )}
              </h3>
              <p className="mt-2 max-w-measure text-cream-soft">{p.summary}</p>
              <p className="mt-2 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
              {p.githubUrl && <ProjectLinks p={{ ...p, liveUrl: undefined }} className="mt-2 flex flex-wrap gap-x-7" />}
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default ArchiveSection;
