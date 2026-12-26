import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { certifications, education, experience } from '@/content/portfolio';
import { useMotionSafe } from '@/lib/motion';

/** Roles beside a line that draws as you read; education kept short beneath. */
const ExperienceSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-ink">
      <Container className="py-[clamp(4rem,3rem+4vw,8rem)]">
        <h2 id="experience-title" className="text-display">
          <MaskedWords text="Experience" />
        </h2>

        <ol ref={ref} className="relative mt-[clamp(2rem,1.5rem+2.5vw,4rem)] space-y-[clamp(3rem,2rem+3vw,5rem)] pl-7 md:pl-12">
          <li aria-hidden="true" className="absolute inset-y-2 left-0 !m-0 w-px bg-line">
            <motion.span style={safe ? { scaleY: scrollYProgress } : undefined} className="absolute inset-0 origin-top bg-ember" />
          </li>
          {experience.map((e) => (
            <li key={e.title} className="grid gap-x-12 gap-y-4 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h3 className="text-h2 font-medium">{e.title}</h3>
                <p className="mt-2 text-lead">{e.company}</p>
                <p className="mt-1 text-cream-soft">
                  {e.period}, {e.place}
                </p>
              </div>
              <ul className="space-y-3 text-lead text-cream-soft lg:col-span-6">
                {e.points.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>

        <div className="mt-[clamp(3.5rem,2.5rem+4vw,7rem)] grid gap-x-12 gap-y-10 border-t border-line pt-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h3 className="text-h3 font-medium">Education</h3>
            <p className="mt-4 text-lead">
              {education.degree}, {education.field}
            </p>
            <p className="mt-1 text-cream-soft">
              {education.school}, {education.period}
            </p>
          </div>
          <div className="lg:col-span-6">
            <h3 className="text-h3 font-medium">Certifications</h3>
            <ul className="mt-4 space-y-2">
              {certifications.map((c) => (
                <li key={c.name} className="flex flex-wrap justify-between gap-x-6">
                  <span className="text-lead">{c.name}</span>
                  <span className="text-cream-soft">{c.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
