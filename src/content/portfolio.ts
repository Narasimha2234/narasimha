/**
 * ALL PAGE CONTENT LIVES HERE.
 *
 * Everything below is SAMPLE data used while the design is being agreed. The
 * projects, companies, dates and numbers are invented. To go live: replace the
 * values, swap the files in src/assets/sample, and set `isSample` to false.
 */
import vitaloPhone1 from '@/assets/sample/vitalo-phone-1.webp';
import vitaloPhone2 from '@/assets/sample/vitalo-phone-2.webp';
import vitaloWeb from '@/assets/sample/vitalo-web.webp';
import tiffin1 from '@/assets/sample/tiffin-1.webp';
import tiffin2 from '@/assets/sample/tiffin-2.webp';
import tiffin3 from '@/assets/sample/tiffin-3.webp';
import framewiseWeb from '@/assets/sample/framewise-web.webp';
import skyline from '@/assets/sample/skyline.webp';
import trailnote from '@/assets/sample/trailnote.webp';
import ledgerly from '@/assets/sample/ledgerly.webp';

/** Shows the "sample content" note in the footer. */
export const isSample = true;

/** Phone screenshots: 390 x 844 ratio. Web screenshots: 3:2, or any height for a scrolling page. */
export type Shot = { src: string; alt: string };

export type Step = { title: string; text: string };

/** The project's own colours: panel, text on it, and the button. Text must stay readable on `bg`. */
export type Theme = { bg: string; fg: string };

export type Project = {
  theme: Theme;
  slug: string;
  title: string;
  /** Which scene the home page uses: phone that becomes a browser, phones only, or a scrolling browser. */
  kind: 'both' | 'mobile' | 'web';
  platform: string;
  year: string;
  role: string;
  duration: string;
  summary: string;
  url: string;
  stack: string[];
  liveUrl?: string;
  storeUrl?: string;
  githubUrl?: string;
  phones: Shot[];
  web?: Shot;
  /** One per phone screen; 'both' uses two for the phone and one for the browser; 'web' follows the page down. */
  steps: Step[];
  problem: string;
  built: string;
  decisions: Step[];
  results: { value: string; label: string }[];
};

export const projects: Project[] = [
  {
    slug: 'vitalo',
    title: 'Vitalo',
    theme: { bg: '#0d4a38', fg: '#f5ebdd' },
    kind: 'both',
    platform: 'Mobile and web',
    year: '2025',
    role: 'Mobile and frontend developer',
    duration: '8 months',
    summary: 'Family health records that follow you from the phone in the clinic to the browser at home.',
    url: 'vitalo.example',
    stack: ['React Native', 'React', 'TypeScript', 'Redux Toolkit', 'Spring Boot', 'MySQL'],
    liveUrl: 'https://example.com',
    storeUrl: 'https://example.com',
    phones: [
      { src: vitaloPhone1, alt: 'Vitalo mobile home screen with today’s appointment and vital signs' },
      { src: vitaloPhone2, alt: 'Vitalo mobile records screen listing prescriptions and lab reports' },
    ],
    web: { src: vitaloWeb, alt: 'Vitalo web dashboard with family members, vitals chart and recent records' },
    steps: [
      { title: 'Ready in the waiting room', text: 'Today’s appointment, vitals and medicines on one screen, even when the signal drops.' },
      { title: 'Every report in your pocket', text: 'Take a photo of a prescription and it is filed under the right person and date.' },
      { title: 'The same record, with room to think', text: 'On a bigger screen the app opens out into a dashboard for the whole family.' },
    ],
    problem:
      'Families kept prescriptions in folders and lab reports in chat threads. When a doctor asked for last year’s results, nobody could find them in time.',
    built:
      'I built the React Native app and the React dashboard on one shared API layer, so a record added on the phone is ready in the browser seconds later.',
    decisions: [
      { title: 'Offline first', text: 'Clinics often have poor signal. Records are cached on the device and synced once the connection returns.' },
      { title: 'One set of components', text: 'Mobile and web share colours, spacing and form rules, so both feel like the same product.' },
      { title: 'Two taps to a report', text: 'Search, date and person filters sit within thumb reach on the records screen.' },
    ],
    results: [
      { value: '12k', label: 'records stored' },
      { value: '4.7', label: 'store rating' },
      { value: '1.8s', label: 'app start time' },
    ],
  },
  {
    slug: 'tiffin',
    title: 'Tiffin',
    theme: { bg: '#f4b63a', fg: '#1c120a' },
    kind: 'mobile',
    platform: 'Mobile',
    year: '2025',
    role: 'React Native developer',
    duration: '5 months',
    summary: 'Home-cooked lunches from nearby kitchens, ordered in under a minute and tracked to the door.',
    url: 'tiffin.example',
    stack: ['React Native', 'Expo', 'TypeScript', 'Firebase', 'Razorpay', 'Google Maps'],
    storeUrl: 'https://example.com',
    phones: [
      { src: tiffin1, alt: 'Tiffin home screen with today’s menus from nearby kitchens' },
      { src: tiffin2, alt: 'Tiffin dish screen with a large photo, price and add button' },
      { src: tiffin3, alt: 'Tiffin order tracking screen with a map and delivery time' },
    ],
    steps: [
      { title: 'Browse what is cooking', text: 'Menus change every morning, so the first screen only shows what is available now.' },
      { title: 'Choose with your eyes', text: 'Large photos load as blurred previews first, so scrolling never waits for the network.' },
      { title: 'Watch it arrive', text: 'Live location updates every few seconds without draining the battery.' },
    ],
    problem:
      'Home cooks were taking orders through calls and messages. Lunch was often late, and customers had no way to know where it was.',
    built:
      'I built the customer app from the first screen to both stores: menus, checkout, payments, notifications and live tracking.',
    decisions: [
      { title: 'Checkout in one sheet', text: 'Address, time and payment live in a single bottom sheet rather than three separate screens.' },
      { title: 'Smooth on older phones', text: 'Lists are recycled and images are resized on the server, which keeps scrolling smooth on low-cost devices.' },
      { title: 'Automated releases', text: 'Fastlane builds, signs and uploads each release to both stores.' },
    ],
    results: [
      { value: '48s', label: 'average order time' },
      { value: '60fps', label: 'menu scrolling' },
      { value: '2', label: 'app stores' },
    ],
  },
  {
    slug: 'framewise',
    title: 'Framewise',
    theme: { bg: '#1f52e0', fg: '#ffffff' },
    kind: 'web',
    platform: 'Web',
    year: '2024',
    role: 'Frontend developer',
    duration: '6 months',
    summary: 'A browser studio that turns a written idea into a finished video, with no editing timeline to learn.',
    url: 'framewise.example',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Firebase', 'REST APIs'],
    liveUrl: 'https://example.com',
    githubUrl: 'https://example.com',
    phones: [],
    web: { src: framewiseWeb, alt: 'Framewise website, from its headline through its feature sections to the footer' },
    steps: [
      { title: 'Start with a sentence', text: 'The editor is on the first screen, so people try it before they sign up.' },
      { title: 'Edit words, not timelines', text: 'Change the script and the scene updates beside it, with a voice to match.' },
      { title: 'Finish with something to share', text: 'A gallery loaded only as you reach it keeps a page full of video fast.' },
    ],
    problem:
      'Small teams wanted video for every launch, but editing software took weeks to learn and agencies took weeks to reply.',
    built:
      'I built the marketing site and the browser editor: script, scenes, voice and music, with a preview that updates as you type.',
    decisions: [
      { title: 'Text is the timeline', text: 'Editing a sentence edits the scene. There is nothing to drag, trim or line up.' },
      { title: 'Previews before renders', text: 'A light preview plays immediately while the full-quality video renders in the background.' },
      { title: 'Fast first load', text: 'The editor is split from the marketing pages, so visitors download only what they see.' },
    ],
    results: [
      { value: '96', label: 'performance score' },
      { value: '3x', label: 'faster first video' },
      { value: '40+', label: 'shared components' },
    ],
  },
];

export type SmallProject = {
  theme: Theme;
  title: string;
  platform: string;
  summary: string;
  stack: string[];
  href: string;
  image: Shot;
  phone?: boolean;
};

export const moreProjects: SmallProject[] = [
  {
    title: 'Trailnote',
    theme: { bg: '#d9e4cf', fg: '#14241a' },
    platform: 'Web',
    summary: 'A travel journal that turns photos and map pins into a story you can share.',
    stack: ['React', 'Mapbox', 'Firebase'],
    href: 'https://example.com',
    image: { src: trailnote, alt: 'Trailnote journal page with a large mountain photo' },
  },
  {
    title: 'Skyline Weather',
    theme: { bg: '#1c2b4d', fg: '#f3f1ff' },
    platform: 'Mobile',
    summary: 'Search any city and see the next twelve hours at a glance.',
    stack: ['React Native', 'Expo', 'Weather API'],
    href: 'https://example.com',
    image: { src: skyline, alt: 'Skyline Weather app showing the current temperature over a city photo' },
    phone: true,
  },
  {
    title: 'Ledgerly',
    theme: { bg: '#cfc3ff', fg: '#1a1138' },
    platform: 'Web',
    summary: 'Invoices and expenses for freelancers, without the spreadsheet.',
    stack: ['React', 'Spring Boot', 'MySQL'],
    href: 'https://example.com',
    image: { src: ledgerly, alt: 'Ledgerly dashboard with income chart and invoices' },
  },
];

/** {clock}, {frame}, {switch} and {press} are the working controls; "~" keeps one beside the word before it. */
export const about = {
  text: 'I’m Narasimha, a mobile and web developer in Hyderabad, where it’s {clock} right now. I build things that work in your hand and on your desk~{frame}. I trained as an electrical engineer, so I still care about a good switch~{switch} and a button that answers~{press}',
  timeZone: 'Asia/Kolkata',
  pressLabels: ['Press me', 'Hello!', 'Again?', 'Let’s talk'],
  does: [
    { title: 'Mobile', text: 'React Native apps for Android and iOS, taken all the way through release on both stores.' },
    { title: 'Web', text: 'React applications in TypeScript, down to the API they talk to.' },
  ],
};

/** Every skill, top layer to bottom. The section draws one plate per group and expects these five. */
export const skills: { title: string; tools: string[] }[] = [
  { title: 'Design', tools: ['Figma', 'Tailwind CSS', 'Material UI', 'Shadcn/UI', 'Framer Motion'] },
  { title: 'Apps', tools: ['React Native', 'Expo', 'React', 'TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Connections', tools: ['REST APIs', 'Axios', 'Redux Toolkit', 'Formik', 'Yup', 'JWT', 'Razorpay'] },
  { title: 'Backend', tools: ['Java', 'Spring Boot', 'Hibernate', 'JDBC', 'MySQL', 'Firebase'] },
  { title: 'Release', tools: ['Git', 'GitHub', 'Fastlane', 'EAS', 'TestFlight', 'App Store', 'Google Play', 'Vercel'] },
];

/** Newest first. Work and education share one timeline; `from` drives the big rolling year. */
export type Chapter = {
  kind: 'Work' | 'Education';
  from: number;
  /** Leave out for the current role. */
  to?: number;
  title: string;
  place: string;
  points: string[];
};

export const timeline: Chapter[] = [
  {
    kind: 'Work',
    from: 2024,
    title: 'Associate Software Engineer',
    place: 'Northwind Labs, Hyderabad',
    points: [
      'Lead the React Native app, from first prototype to both app stores.',
      'Cut the web dashboard’s load time by 40% by splitting code and caching requests.',
      'Built the shared component library used by three product teams.',
    ],
  },
  {
    kind: 'Work',
    from: 2023,
    to: 2024,
    title: 'Frontend Developer Intern',
    place: 'Bluebird Studio, Hyderabad',
    points: [
      'Shipped an animated landing page that raised sign-ups by 18%.',
      'Built form flows with validation, error handling and saved progress.',
    ],
  },
  {
    kind: 'Education',
    from: 2020,
    to: 2023,
    title: 'Bachelor of Technology',
    place: 'Sample College of Engineering',
    points: ['Electrical and Electronics Engineering.', 'Where I wrote my first program, and kept going.'],
  },
];

/** Set `image` to a landscape scan of the real certificate and it replaces the drawn sheet. */
export type Certificate = { name: string; issuer: string; year: number; url?: string; image?: string };

export const certifications: Certificate[] = [
  { name: 'React Native, Advanced', issuer: 'Sample Academy', year: 2025, url: 'https://example.com' },
  { name: 'Java Full Stack', issuer: 'Sample Institute', year: 2024, url: 'https://example.com' },
  { name: 'Web Development', issuer: 'Sample Academy', year: 2023, url: 'https://example.com' },
];

/** Real contact details. */
export const contact = {
  email: 'narasimhaodugu082@gmail.com',
  formId: 'mzzvvlgv',
  topics: ['a mobile app', 'a website', 'a job', 'something else'],
  links: [
    { label: '+91 96661 64055', href: 'tel:+919666164055' },
    { label: 'WhatsApp', href: 'https://wa.me/919666164055' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/narasimha082/' },
    { label: 'GitHub', href: 'https://github.com/Narasimha2234' },
  ],
};
