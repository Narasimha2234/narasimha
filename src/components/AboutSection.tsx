import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { about } from '@/content/portfolio';
import { useMotionSafe } from '@/lib/motion';
import photo from '@/assets/profile-photo.jpg';

/** The statement lights up word by word at reading pace, beside the portrait. */
const Word = ({ children, i, n, p }: { children: string; i: number; n: number; p: ReturnType<typeof useScroll>['scrollYProgress'] }) => {
  const opacity = useTransform(p, [i / n, (i + 1.5) / n], [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

const AboutSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLHeadingElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const { scrollYProgress: drift } = useScroll({ target: photoRef, offset: ['start end', 'end start'] });
  const y = useTransform(drift, [0, 1], ['-6%', '6%']);
  const words = about.statement.split(' ');

  return (
    <section id="about" aria-labelledby="about-title" className="bg-cream text-ink">
      <Container className="grid gap-x-12 gap-y-10 py-[clamp(4rem,3rem+5vw,9rem)] lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <h2 id="about-title" ref={ref} className="max-w-[13ch] text-[clamp(2.5rem,1.3rem+5vw,6rem)] font-semibold leading-[0.98] tracking-[-0.05em]">
            {safe ? words.map((w, i) => <Word key={i} i={i} n={words.length} p={scrollYProgress}>{w}</Word>) : about.statement}
          </h2>
          <div className="mt-[clamp(1.75rem,1rem+3vw,4rem)] max-w-measure space-y-4 text-lead text-ink/75">
            {about.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
        <div ref={photoRef} className="aspect-[4/5] overflow-hidden rounded-md bg-ink/10 lg:col-span-5">
          <motion.img
            src={photo}
            alt="Narasimha smiling while working at a laptop"
            width={960}
            height={1280}
            loading="lazy"
            style={safe ? { y, scale: 1.14 } : undefined}
            className="h-full w-full object-cover object-[60%_30%]"
          />
        </div>
      </Container>
    </section>
  );
};

export default AboutSection;
