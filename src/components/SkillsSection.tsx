import { Container } from '@/components/primitives/Container';
import { Reveal } from '@/components/primitives/Reveal';
import { SectionHead } from '@/components/primitives/SectionHead';

const groups = [
  { title: 'Mobile', skills: ['React Native', 'Expo', 'React Native CLI'] },
  {
    title: 'Frontend',
    skills: ['React', 'TypeScript', 'JavaScript', 'Redux', 'Material UI', 'Tailwind CSS', 'HTML5', 'CSS3', 'React libraries'],
  },
  { title: 'Backend', skills: ['Java', 'Spring Boot', 'REST APIs', 'JDBC', 'Hibernate'] },
  { title: 'Data', skills: ['MySQL', 'Firebase'] },
  { title: 'Tools', skills: ['Git', 'Figma'] },
];

const SkillsSection = () => (
  <section id="skills" aria-labelledby="skills-title" className="section-y border-t border-line">
    <Container>
      <SectionHead id="skills-title" title="Tools I work with" />
      <ul>
        {groups.map((g) => (
          <Reveal
            as="li"
            key={g.title}
            className="grid gap-3 border-t border-line py-9 md:grid-cols-12 md:gap-x-[clamp(2rem,6vw,8rem)]"
          >
            <h3 className="text-h2 md:col-span-5">{g.title}</h3>
            <p className="text-h3 font-normal leading-snug text-cream-soft md:col-span-7">{g.skills.join(', ')}</p>
          </Reveal>
        ))}
      </ul>
    </Container>
  </section>
);

export default SkillsSection;
