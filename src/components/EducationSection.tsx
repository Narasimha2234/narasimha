import { Container } from '@/components/primitives/Container';
import { Reveal } from '@/components/primitives/Reveal';
import { SectionHead } from '@/components/primitives/SectionHead';

const education = {
  degree: 'Bachelor of Technology in Electrical and Electronics Engineering',
  school: 'DNR College of Engineering and Technology',
  location: 'Bhimavaram, Andhra Pradesh',
  period: '2020 – 2023',
  score: '7.6 / 10',
};

const certifications = [
  { name: 'Java Fullstack Course', issuer: 'JSpiders', date: '2024' },
  { name: 'Web Development using VS Code', issuer: 'JSpiders', date: '2024' },
  { name: 'Microsoft Java Concepts', issuer: 'Infosys Springboard', date: '2024' },
];

const EducationSection = () => (
  <section id="education" aria-labelledby="education-title" className="section-y border-t border-line">
    <Container>
      <SectionHead id="education-title" title="Education" />

      <Reveal className="grid gap-x-[clamp(2rem,6vw,8rem)] gap-y-6 border-t border-line py-12 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-lead">{education.period}</p>
          <p className="mt-2 text-small text-cream-muted">{education.location}</p>
        </div>
        <div className="md:col-span-8">
          <h3 className="max-w-[28ch] text-h3">{education.degree}</h3>
          <p className="mt-3 text-lead text-ember">{education.school}</p>
          <p className="mt-6 text-cream-soft">GPA {education.score}</p>
        </div>
      </Reveal>

      <h3 className="mb-2 mt-[clamp(4rem,3rem+5vw,8rem)] text-h3">Certifications</h3>
      <ul>
        {certifications.map((c) => (
          <Reveal
            as="li"
            key={c.name}
            className="grid gap-x-[clamp(2rem,6vw,8rem)] gap-y-1 border-t border-line py-6 md:grid-cols-12 md:items-baseline"
          >
            <p className="text-small text-cream-muted md:col-span-4">{c.date}</p>
            <p className="text-lead md:col-span-5">{c.name}</p>
            <p className="text-cream-soft md:col-span-3">{c.issuer}</p>
          </Reveal>
        ))}
      </ul>
    </Container>
  </section>
);

export default EducationSection;
