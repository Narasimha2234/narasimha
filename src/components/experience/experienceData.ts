export type Experience = {
  title: string;
  company: string;
  location: string;
  period: string;
  type: string;
  description: string;
  achievements: string[];
  technologies: string[];
  links?: { label: string; url: string }[];
};

/** Chronological: earliest role first. The staircase rises with each entry. */
export const experiences: Experience[] = [
  {
    title: 'Frontend Developer Intern',
    company: 'ORCHASP Limited',
    location: 'Hyderabad, India',
    period: 'Apr 2024 – Sep 2024',
    type: 'Internship',
    description: 'A six-month internship on real-time React projects, working with cross-functional teams.',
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
  {
    title: 'Associate Software Engineer',
    company: 'ORCHASP Limited',
    location: 'Hyderabad, India',
    period: 'Dec 2024 – Present',
    type: 'Full-time',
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
];
