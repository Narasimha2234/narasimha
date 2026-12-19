import { Container } from '@/components/primitives/Container';
import { ImageReveal } from '@/components/primitives/ImageReveal';
import { Reveal } from '@/components/primitives/Reveal';
import portrait from '@/assets/profile-photo.jpg';

const AboutSection = () => (
  <section
    id="about"
    aria-labelledby="about-title"
    className="section-y border-t border-line"
  >
    <Container>
      <div className="grid gap-x-[clamp(2rem,6vw,8rem)] gap-y-14 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <h2 id="about-title" className="text-h1">
            About
          </h2>
          <ImageReveal
            src={portrait}
            alt="Portrait of Narasimha Odugu"
            parallax
            className="mt-10 aspect-[4/5] max-w-[26rem]"
          />
        </Reveal>

        <div className="space-y-7 md:col-span-6 md:col-start-7 md:pt-[clamp(4rem,8vw,9rem)]">
          <Reveal>
            <p className="text-h3 font-normal">
              I build mobile and web products, and I care about the details that make them feel
              finished.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-lead text-cream-soft">
              I'm a software engineer in Hyderabad. I work with React and React Native on the
              front, and Java with Spring Boot behind it. Since April 2024 I've been at ORCHASP
              Limited, first as a frontend intern and now as an associate software engineer.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-measure text-base text-cream-muted">
              I like clean, maintainable code, reusable components and interfaces that work well on
              a phone first. When I'm not coding, I'm exploring new technologies.
            </p>
          </Reveal>
        </div>
      </div>
    </Container>
  </section>
);

export default AboutSection;
