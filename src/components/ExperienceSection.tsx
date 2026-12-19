import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/primitives/Container';
import { Reveal } from '@/components/primitives/Reveal';
import { duration, ease, useMotionSafe } from '@/lib/motion';
import { SectionHead } from '@/components/primitives/SectionHead';

const experiences = [
  {
    title: 'Associate Software Engineer',
    company: 'ORCHASP Limited',
    location: 'Hyderabad, India',
    period: 'Dec 2024 – Present',
    type: 'Full-time',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&h=1500&fit=crop',
    description:
      'Full-time frontend engineer building modern web applications with React, working closely with the Spring Boot backend developers to deliver scalable solutions.',
    achievements: [
      'Developed and maintained production features across multiple modules, including the careers and job listing pages',
      'Built a reusable component architecture with custom hooks and Redux Toolkit',
      'Optimised the UI for mobile responsiveness with MUI and Tailwind CSS',
      'Integrated authentication with token handling through Axios interceptors',
      'Took part in end-to-end deployments and code reviews',
    ],
    technologies: ['React', 'Redux Toolkit', 'Axios', 'Material-UI', 'Framer Motion', 'JavaScript', 'Tailwind CSS', 'Spring Boot (collaboration)', 'Git'],
  },
  {
    title: 'Frontend Developer Intern',
    company: 'ORCHASP Limited',
    location: 'Hyderabad, India',
    period: 'Apr 2024 – Sep 2024',
    type: 'Internship',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=1500&fit=crop',
    description:
      'A six-month internship on real-time React projects, working with cross-functional teams.',
    achievements: [
      'Built and animated the IndusAyush landing page with Framer Motion',
      'Developed dynamic, form-driven pages with conditional logic using custom hooks, Formik and Yup',
      'Integrated REST APIs with Axios, including error handling, loading states and token expiry',
      'Worked on the Interview Simulator project, hosted on GitHub',
      'Contributed to mobile-first responsive design and clean UI/UX',
    ],
    technologies: ['React', 'JavaScript', 'Formik', 'Yup', 'Axios', 'Framer Motion', 'Material-UI', 'HTML5', 'CSS3', 'GitHub'],
    links: [{ label: 'IndusAyush website', url: 'https://indusayush.com' }],
  },
];

const ExperienceSection = () => {
  const safe = useMotionSafe();
  const [active, setActive] = useState(0);
  const rows = useRef<(HTMLLIElement | null)[]>([]);

  /* The image follows whichever role is crossing the middle of the screen. */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' }
    );
    rows.current.forEach((r) => r && io.observe(r));
    return () => io.disconnect();
  }, []);

  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y border-t border-line">
      <Container>
        <SectionHead id="experience-title" title="Experience" />
        <div className="grid gap-x-[clamp(2rem,6vw,8rem)] md:grid-cols-12">
          <div className="hidden md:block md:col-span-5">
            <div className="sticky top-24">
              <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-ink-surface">
                {experiences.map((e, i) => (
                  <motion.img
                    key={e.period}
                    src={e.image}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 h-full w-full object-cover"
                    initial={false}
                    animate={{ opacity: active === i ? 1 : 0, scale: active === i || !safe ? 1 : 1.06 }}
                    transition={{ duration: safe ? duration.signature : 0, ease: ease.expo }}
                  />
                ))}
              </div>
              <p className="mt-4 text-small text-cream-muted" aria-hidden="true">
                {experiences[active].company} · {experiences[active].period}
              </p>
            </div>
          </div>

          <ol className="md:col-span-7">
            {experiences.map((e, i) => (
              <li
                key={e.period}
                data-i={i}
                ref={(el) => (rows.current[i] = el)}
                className="border-t border-line py-12 first:pt-0 first:border-t-0 md:min-h-[70svh]"
              >
                <Reveal>
                  <p className="text-lead text-foreground">{e.period}</p>
                  <p className="mt-2 text-small text-cream-muted">
                    {e.type} · {e.location}
                  </p>
                  <h3 className="mt-8 text-h3">{e.title}</h3>
                  <p className="mt-2 text-lead text-ember">{e.company}</p>
                  <p className="mt-6 max-w-measure text-lead text-cream-soft">{e.description}</p>
                  <ul className="mt-8 max-w-measure space-y-3 text-cream-soft">
                    {e.achievements.map((a) => (
                      <li key={a} className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-3 before:bg-ember">
                        {a}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-8 max-w-measure text-small text-cream-muted">{e.technologies.join(' · ')}</p>
                  {e.links?.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tap mt-4 inline-flex items-center gap-1 text-small underline decoration-line underline-offset-[6px] hover:decoration-ember"
                    >
                      {l.label}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                    </a>
                  ))}
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

export default ExperienceSection;
