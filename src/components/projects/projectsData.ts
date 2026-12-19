import indusayush from '@/assets/indusayush.png';
import ultraclips from '@/assets/ultraclips.png';
import wikipedia from '@/assets/wikipedia.png';

export type Project = {
  title: string;
  category: 'Mobile' | 'Web';
  /** Full description, kept as written on the original portfolio. */
  description: string;
  /** Short line for the gallery (condensed from the description, nothing added). */
  summary: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  /** Real screenshot, if one exists. Projects without one get a neutral placeholder. */
  image?: { src: string; width: number; height: number };
};

export const featured: Project[] = [
  {
    title: 'IndusAyush Mobile Application',
    category: 'Mobile',
    description:
      'A healthcare mobile app built with React Native CLI: health resources, appointment scheduling, doctor consultations and personalised wellness tracking in one place.',
    summary:
      'A healthcare mobile app: health resources, appointments, doctor consultations and wellness tracking in one place.',
    technologies: ['React Native CLI', 'JavaScript', 'REST APIs', 'Redux'],
  },
  {
    title: 'UltraClips',
    category: 'Web',
    description:
      'An AI platform that generates videos from text or prompts, built for marketers, educators and content creators. It covers script generation, image integration, music selection and avatar animation.',
    summary: 'An AI platform that generates videos from text or prompts, for marketers, educators and creators.',
    technologies: ['React', 'Material-UI', 'Axios', 'Shadcn/UI', 'Firebase', 'Framer Motion'],
    liveUrl: 'https://www.ultraclips.ai/',
    image: { src: ultraclips, width: 1881, height: 788 },
  },
  {
    title: 'IndusAyush Web Application',
    category: 'Web',
    description:
      'An online platform that simplifies health-record management for individuals and families, particularly Indian families and the Ayush systems of medicine. Users can digitise, store, access and share records such as prescriptions and lab reports securely.',
    summary:
      'Health-record management for individuals and families, particularly Indian families and the Ayush systems of medicine.',
    technologies: ['React', 'Spring Boot', 'MySQL', 'Redux', 'Axios', 'Material-UI', 'Razorpay', 'JWT'],
    liveUrl: 'https://indusayush.in/',
    image: { src: indusayush, width: 1897, height: 874 },
  },
];

export const archive: Project[] = [
  {
    title: 'Weather App',
    category: 'Mobile',
    description:
      'A cross-platform app built with React Native and Expo. Search any city and see live temperature and conditions from a weather API.',
    summary: 'Search any city for live temperature and conditions.',
    technologies: ['React Native', 'Expo', 'Weather API', 'JavaScript'],
  },
  {
    title: 'IndusAyush Landing Page',
    category: 'Web',
    description:
      'A responsive, animated landing page for the IndusAyush brand, with a clear layout and a smooth path into the product.',
    summary: 'A responsive, animated landing page with a smooth path into the product.',
    technologies: ['React', 'Material-UI', 'Framer Motion', 'Responsive design'],
    liveUrl: 'https://indusayush.in/auth/landing',
  },
  {
    title: 'Wikipedia Search',
    category: 'Web',
    description:
      'Search Wikipedia in real time through its API, with short summaries and direct links to the full articles.',
    summary: 'Real-time Wikipedia search with short summaries and links to full articles.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Wikipedia API'],
    liveUrl: 'https://narasimha2234.github.io/wikipedia/',
    githubUrl: 'https://github.com/narasimha2234/wikipedia',
    image: { src: wikipedia, width: 1887, height: 851 },
  },
];
