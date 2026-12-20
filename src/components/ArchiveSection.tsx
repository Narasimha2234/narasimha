import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { ProjectLinks } from '@/components/projects/ProjectLinks';
import { archive } from '@/components/projects/projectsData';
import { duration, ease, inView, useMotionSafe } from '@/lib/motion';

/**
 * More Projects: an index. Each row is a title, a category and the stack; on hover
 * or keyboard focus (always, on touch screens) it opens to show the summary and
 * links. Rows are generated from the data, so adding a project adds a row.
 */

const mask = { paddingBlock: '0.1em', marginBlock: '-0.1em' };

const ArchiveSection = () => {
  const safe = useMotionSafe();
  return (
    <section id="archive" aria-labelledby="archive-title" className="section-y border-t border-line">
      <Container>
        <div className="mb-[clamp(1.5rem,1.2rem+1.5vw,2.75rem)]">
          <motion.p
            initial={safe ? { opacity: 0, y: 10 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: duration.reveal, ease: ease.expo }}
            className="mb-4 text-small tracking-[0.18em] text-cream-muted"
          >
            MORE PROJECTS
          </motion.p>
          <motion.h2 id="archive-title" className="overflow-hidden text-h1 leading-[1.02]" style={mask} initial={safe ? "hidden" : false} whileInView="show" viewport={inView}>
            <motion.span
              className="block"
              variants={{ hidden: { y: "115%" }, show: { y: "0%" } }}
              transition={{ duration: duration.signature, ease: ease.expo, delay: 0.08 }}
            >
              Always building<span className="text-ember">.</span>
            </motion.span>
          </motion.h2>
          <motion.p
            initial={safe ? { opacity: 0, y: 10 } : false}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={inView}
            transition={{ duration: duration.reveal, ease: ease.expo, delay: 0.25 }}
            className="mt-4 max-w-measure text-lead text-cream-soft"
          >
            Beyond the featured work.
          </motion.p>
        </div>

        <ol className="border-b border-line">
          {archive.map((p, i) => (
            <motion.li
              key={p.title}
              initial={safe ? { opacity: 0, y: 16 } : false}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={inView}
              transition={{ duration: duration.reveal, ease: ease.expo }}
              tabIndex={0}
              aria-labelledby={`more-${i}`}
              className="group relative border-t border-line outline-none transition-colors duration-ui hover:bg-ink-raised/70 focus-visible:bg-ink-raised/70 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ember"
            >
              {/* ember rule that grows across the top of the row */}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-ember transition-transform duration-[700ms] ease-expo group-hover:scale-x-100 group-focus-within:scale-x-100"
              />
              <div className="grid items-baseline gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-2 py-5 md:grid-cols-12 md:py-6">
                <p className="font-mono text-mono text-cream-muted transition-colors duration-ui group-hover:text-ember group-focus-within:text-ember md:col-span-1">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3
                  id={`more-${i}`}
                  className="text-h2 transition-transform duration-[500ms] ease-expo group-hover:translate-x-2 group-focus-within:translate-x-2 md:col-span-6"
                >
                  {p.title}
                </h3>
                <p className="text-small tracking-[0.1em] text-cream-soft md:col-span-2">{p.category.toUpperCase()}</p>
                <p className="text-small text-cream-muted [@media(hover:none)]:hidden md:col-span-3">{p.technologies.slice(0, 3).join(' · ')}</p>
              </div>

              <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[600ms] ease-expo group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr] [@media(hover:none)]:grid-rows-[1fr] motion-reduce:grid-rows-[1fr] motion-reduce:transition-none">
                <div className="overflow-hidden">
                  <div className="grid gap-x-[clamp(1.5rem,3vw,3rem)] gap-y-3 pb-6 md:grid-cols-12">
                    <div className="md:col-span-8 md:col-start-2">
                      <p className="max-w-measure text-cream-soft">{p.description}</p>
                      <p className="mt-3 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
                    </div>
                    <ProjectLinks p={p} className="flex flex-wrap items-start gap-x-7 md:col-span-3 md:justify-end" />
                  </div>
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
};

export default ArchiveSection;
