import { motion } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { ProjectLinks } from '@/components/projects/ProjectLinks';
import { archive, type Project } from '@/components/projects/projectsData';
import { duration, ease, inView, rise, useMotionSafe } from '@/lib/motion';

/**
 * The archive: a compact editorial index. Thin neutral dividers draw in, the
 * names rise from under a mask, and the rest fades up, row by row.
 */

const Thumb = ({ p }: { p: Project }) =>
  p.image ? (
    <img
      src={p.image.src}
      width={p.image.width}
      height={p.image.height}
      alt={`${p.title} screenshot`}
      loading="lazy"
      decoding="async"
      className="aspect-[16/10] w-full rounded-[3px] bg-ink-surface object-cover object-left-top"
    />
  ) : (
    <div aria-hidden="true" className="aspect-[16/10] w-full rounded-[3px] border border-line" />
  );

const row = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};
const maskUp = {
  hidden: { y: '115%' },
  show: { y: '0%', transition: { duration: duration.reveal, ease: ease.expo } },
};

const ArchiveSection = () => {
  const safe = useMotionSafe();
  const initial = safe ? 'hidden' : false;

  return (
    <section id="archive" aria-labelledby="archive-title" className="section-y border-t border-line">
      <Container>
        <motion.p
          initial={initial}
          whileInView="show"
          viewport={inView}
          variants={rise}
          className="mb-6 text-small tracking-[0.18em] text-cream-muted"
        >
          THE ARCHIVE
        </motion.p>
        <h2 id="archive-title" className="text-h1 leading-[1.02]">
          <span className="sr-only">Always building.</span>
          <span aria-hidden="true">
            <MaskedWords text="Always building" delay={0.1} />
            <motion.span
              className="text-ember"
              initial={safe ? { opacity: 0 } : false}
              whileInView={{ opacity: 1 }}
              viewport={inView}
              transition={{ delay: 0.7, duration: duration.ui }}
            >
              .
            </motion.span>
          </span>
        </h2>
        <motion.p
          initial={initial}
          whileInView="show"
          viewport={inView}
          variants={rise}
          transition={{ delay: 0.35 }}
          className="mt-6 max-w-measure text-lead text-cream-soft"
        >
          More applications, experiments and digital experiences.
        </motion.p>

        <ol className="mt-[clamp(3rem,2rem+4vw,6rem)]">
          {archive.map((p, i) => (
            <motion.li
              key={p.title}
              initial={initial}
              whileInView="show"
              viewport={inView}
              variants={row}
              className="relative grid gap-x-[clamp(1.5rem,4vw,5rem)] gap-y-4 py-9 md:grid-cols-12 md:items-center"
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left bg-line"
                variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: duration.signature, ease: ease.inOut } } }}
              />
              <motion.div variants={rise} className="flex items-baseline gap-4 md:col-span-3 md:block">
                <p className="font-mono text-mono text-cream-muted md:mb-4">{String(i + 4).padStart(2, '0')}</p>
                <div className="w-28 md:w-full md:max-w-[11rem]">
                  <Thumb p={p} />
                </div>
              </motion.div>

              <div className="md:col-span-4">
                <h3 className="overflow-hidden text-h3" style={{ paddingBlock: '0.1em', marginBlock: '-0.1em' }}>
                  <motion.span className="block" variants={maskUp}>
                    {p.title}
                  </motion.span>
                </h3>
                <motion.p variants={rise} className="mt-2 text-cream-soft">
                  {p.summary}
                </motion.p>
              </div>

              <motion.p variants={rise} className="text-small text-cream-muted md:col-span-3">
                {p.technologies.join(' · ')}
              </motion.p>

              <motion.div variants={rise} className="md:col-span-2 md:text-right">
                <p className="text-small tracking-[0.14em] text-cream-muted">{p.category.toUpperCase()}</p>
                <ProjectLinks p={p} className="mt-1 flex flex-wrap gap-x-5 md:justify-end" />
              </motion.div>
            </motion.li>
          ))}
        </ol>
        <motion.div
          aria-hidden="true"
          className="h-px origin-left bg-line"
          initial={safe ? { scaleX: 0 } : false}
          whileInView={{ scaleX: 1 }}
          viewport={inView}
          transition={{ duration: duration.signature, ease: ease.inOut }}
        />
      </Container>
    </section>
  );
};

export default ArchiveSection;
