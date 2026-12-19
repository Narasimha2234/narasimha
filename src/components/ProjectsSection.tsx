import { ArrowUpRight } from 'lucide-react';
import { Container } from '@/components/primitives/Container';
import { ImageReveal } from '@/components/primitives/ImageReveal';
import { Reveal } from '@/components/primitives/Reveal';
import { SectionHead } from '@/components/primitives/SectionHead';
import { cn } from '@/lib/utils';
import indusayush from '../assets/indusayush.png';
import ultraclips from '../assets/ultraclips.png';
import wikipedia from '../assets/wikipedia.png';

type Project = {
  title: string;
  description: string;
  image: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  placeholder?: boolean;
};

// Images marked `placeholder` are stand-in stock photos until real screenshots arrive.
const projects: Project[] = [
  {
    title: 'IndusAyush',
    description:
      'An online platform that simplifies health-record management for individuals and families, particularly Indian families and the Ayush systems of medicine. Users can digitise, store, access and share records such as prescriptions and lab reports securely.',
    image: indusayush,
    technologies: ['React', 'Spring Boot', 'MySQL', 'Redux', 'Axios', 'Material-UI', 'Razorpay', 'JWT'],
    liveUrl: 'https://indusayush.in/',
    featured: true,
  },
  {
    title: 'UltraClips',
    description:
      'An AI platform that generates videos from text or prompts, built for marketers, educators and content creators. It covers script generation, image integration, music selection and avatar animation.',
    image: ultraclips,
    technologies: ['React', 'Material-UI', 'Axios', 'Shadcn/UI', 'Firebase', 'Framer Motion'],
    liveUrl: 'https://www.ultraclips.ai/',
    featured: true,
  },
  {
    title: 'IndusAyush Mobile Application',
    description:
      'A healthcare mobile app built with React Native CLI: health resources, appointment scheduling, doctor consultations and personalised wellness tracking in one place.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=900&h=640&fit=crop',
    technologies: ['React Native CLI', 'JavaScript', 'REST APIs', 'Redux'],
    placeholder: true,
  },
  {
    title: 'Weather App',
    description:
      'A cross-platform app built with React Native and Expo. Search any city and see live temperature and conditions from a weather API.',
    image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=900&h=640&fit=crop',
    technologies: ['React Native', 'Expo', 'Weather API', 'JavaScript'],
    placeholder: true,
  },
  {
    title: 'IndusAyush Landing Page',
    description:
      'A responsive, animated landing page for the IndusAyush brand, with a clear layout and a smooth path into the product.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=900&h=640&fit=crop',
    technologies: ['React', 'Material-UI', 'Framer Motion', 'Responsive design'],
    liveUrl: 'https://indusayush.in/auth/landing',
    placeholder: true,
  },
  {
    title: 'Wikipedia Search',
    description:
      'Search Wikipedia in real time through its API, with short summaries and direct links to the full articles.',
    image: wikipedia,
    technologies: ['HTML', 'CSS', 'JavaScript', 'Wikipedia API'],
    liveUrl: 'https://narasimha2234.github.io/wikipedia/',
    githubUrl: 'https://github.com/narasimha2234/wikipedia',
  },
];

const TextLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="tap group/link inline-flex items-center gap-1 text-small text-cream underline decoration-line underline-offset-[6px] transition-colors duration-micro hover:decoration-ember"
  >
    {children}
    <ArrowUpRight
      aria-hidden="true"
      className="h-4 w-4 transition-transform duration-ui ease-expo group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 motion-reduce:transition-none"
    />
  </a>
);

const Links = ({ p }: { p: Project }) =>
  p.liveUrl || p.githubUrl ? (
    <div className="mt-6 flex flex-wrap gap-x-7">
      {p.liveUrl && <TextLink href={p.liveUrl}>Live site<span className="sr-only"> of {p.title}</span></TextLink>}
      {p.githubUrl && <TextLink href={p.githubUrl}>Source code<span className="sr-only"> of {p.title}</span></TextLink>}
    </div>
  ) : null;

const Shot = ({ p, className }: { p: Project; className?: string }) => (
  <ImageReveal src={p.image} alt={p.placeholder ? '' : `${p.title} screenshot`} className={className} />
);

const ProjectsSection = () => {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y border-t border-line">
      <Container>
        <SectionHead id="projects-title" title="Selected work" />

        <div className="space-y-[clamp(5rem,3rem+8vw,10rem)]">
          {featured.map((p, i) => (
            <Reveal as="article" key={p.title} className="grid items-center gap-x-[clamp(2rem,6vw,7rem)] gap-y-8 md:grid-cols-12">
              <Shot
                p={p}
                className={cn('aspect-[16/11] md:col-span-7', i % 2 === 1 && 'md:order-2 md:col-span-7 md:col-start-6')}
              />
              <div className={cn('md:col-span-5', i % 2 === 1 && 'md:order-1 md:col-start-1 md:row-start-1')}>
                <h3 className="text-h2">{p.title}</h3>
                <p className="mt-5 text-lead text-cream-soft">{p.description}</p>
                <p className="mt-6 text-small text-cream-muted">{p.technologies.join(' · ')}</p>
                <Links p={p} />
              </div>
            </Reveal>
          ))}
        </div>

        <h3 className="mb-2 mt-[clamp(6rem,4rem+9vw,12rem)] text-h3">More projects</h3>
        <ul>
          {rest.map((p) => (
            <Reveal
              as="li"
              key={p.title}
              className="grid items-start gap-x-[clamp(2rem,5vw,6rem)] gap-y-6 border-t border-line py-10 md:grid-cols-12"
            >
              <Shot p={p} className="aspect-[16/11] md:col-span-3" />
              <div className="md:col-span-5 md:col-start-5">
                <h4 className="text-h3">{p.title}</h4>
                <p className="mt-3 text-cream-soft">{p.description}</p>
              </div>
              <div className="md:col-span-3 md:col-start-10">
                <p className="text-small text-cream-muted">{p.technologies.join(' · ')}</p>
                <Links p={p} />
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
};

export default ProjectsSection;
