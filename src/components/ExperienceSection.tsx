import { Briefcase, Calendar, MapPin } from 'lucide-react';

const ExperienceSection = () => {
 const experiences = [
  {
    title: 'Associate Software Engineer',
    company: 'ORCHASP Limited',
    location: 'Hyderabad, India',
    period: 'Dec 2024 - Present',
    type: 'Full-time',
    description: 'Working as a full-time frontend engineer building modern web applications using React. Closely collaborate with backend developers (Spring Boot) to deliver scalable solutions.',
    achievements: [
      'Developed and maintained production-level features across multiple modules including careers and job listing pages',
      'Implemented reusable component architecture with custom hooks and Redux Toolkit',
      'Optimized UI for mobile responsiveness using MUI and Tailwind CSS',
      'Integrated authentication system with token handling using Axios interceptors',
      'Collaborated in end-to-end deployments and participated in code reviews'
    ],
    technologies: [
      'React', 'Redux Toolkit', 'Axios', 'Material-UI', 'Framer Motion', 
      'JavaScript', 'Tailwind CSS', 'Spring Boot (collaboration)', 'Git'
    ]
  },
  {
    title: 'Frontend Developer Intern',
    company: 'ORCHASP Limited',
    location: 'Hyderabad, India',
    period: 'Apr 2024 - Sep 2024',
    type: 'Internship',
    description: 'Completed a 6-month internship working on real-time React projects and collaborating with cross-functional teams.',
    achievements: [
      'Built and animated the IndusAyush landing page using Framer Motion',
      'Developed dynamic, form-driven pages with conditional logic using custom hooks and Formik/Yup',
      'Integrated REST APIs using Axios and handled error management, loading states, and token expiration',
      'Worked on Interview Simulator project hosted on GitHub',
      'Contributed to mobile-first responsive design and implemented clean UI/UX'
    ],
    technologies: [
      'React', 'JavaScript', 'Formik', 'Yup', 'Axios', 
      'Framer Motion', 'Material-UI', 'HTML5', 'CSS3', 'GitHub'
    ],
    links: [
      { label: 'IndusAyush Web', url: 'https://indusayush.com' },
      { label: 'Interview Simulator (GitHub)', url: 'https://github.com/yourusername/interview-simulator' }
    ]
  }
];


  return (
    <section id="experience" className="py-20 gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
          <div className="w-24 h-1 gradient-primary rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My professional journey and the experiences that have shaped my career 
            as a software developer.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <div 
              key={index}
              className="timeline-item group animate-fade-in-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="timeline-dot group-hover:shadow-glow"></div>
              
              <div className="bg-card rounded-xl p-6 shadow-card hover:shadow-elegant transition-smooth">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold mb-1">{exp.title}</h3>
                    <div className="flex items-center text-primary font-medium mb-2">
                      <Briefcase className="h-4 w-4 mr-2" />
                      {exp.company}
                      <span className="mx-2">•</span>
                      <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                        {exp.type}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col md:items-end text-sm text-muted-foreground">
                    <div className="flex items-center mb-1">
                      <Calendar className="h-4 w-4 mr-2" />
                      {exp.period}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {exp.location}
                    </div>
                  </div>
                </div>

                <p className="text-muted-foreground mb-4">
                  {exp.description}
                </p>

                <div className="mb-4">
                  <h4 className="font-semibold mb-2">Key Achievements:</h4>
                  <ul className="space-y-1">
                    {exp.achievements.map((achievement, achIndex) => (
                      <li key={achIndex} className="flex items-start text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 gradient-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-semibold mb-2">Technologies Used:</h4>
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1 bg-secondary text-secondary-foreground text-xs rounded-full hover:bg-primary hover:text-primary-foreground transition-smooth"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;