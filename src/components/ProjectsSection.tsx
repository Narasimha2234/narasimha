import { ExternalLink, Github, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import indusayush from '../assets/indusayush.png';
import ultraclips from '../assets/ultraclips.png';
import wikipedia from '../assets/wikipedia.png';
import indusMobile from "../assets/indus_mobile.jpg"

const ProjectsSection = () => {
  const projects = [
    {
      title: 'indusayush',
      description: 'IndusAyush is an online platform that aims to simplify the management of health records for individuals and families, particularly within the context of Indian families and the Ayush systems of medicine. It allows users to digitize, store, access, and share medical records like prescriptions and lab reports securely',
      image: indusayush,
      technologies: ['React', 'Spring Boot', 'MySQL', 'Redux', 'Axios',"Material-UI",'Razorpay',"JWT"],
      liveUrl: 'https://indusayush.in/',
      githubUrl: '#',
      featured: true
    },
    {
      title: 'UltraClips',
      description: 'Ultraclips AI is an online platform that utilizes artificial intelligence to generate videos from text or prompts. It aims to simplify video creation for marketers, educators, and content creators, offering features like AI-powered script generation, image integration, music selection, and avatar animation.',
      image: ultraclips,
      technologies: ['React', 'Material-UI',"Axios","Shadcn/UI","Firebase","Framer Motion"],
      liveUrl: 'https://www.ultraclips.ai/',
      githubUrl: '#',
      featured: true
    },
    
    {
      title: 'Wikipedia Search',
      description: 'A web application that allows users to search Wikipedia articles in real-time using the Wikipedia API, displaying concise summaries and direct links to full articles.',
      image: wikipedia,
      technologies: ['HTML', 'CSS', 'JavaScript', 'Wikipedia API'],
      liveUrl: 'https://narasimha2234.github.io/wikipedia/',
      githubUrl: 'https://github.com/narasimha2234/wikipedia',
      featured: false
    },
    {
      title: 'Weather App (React Native Expo)',
      description: 'A cross-platform mobile application built with React Native and Expo that lets users search for any city worldwide and view real-time weather data, including temperature and weather conditions, using a reliable weather API.',
      image: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500&h=300&fit=crop',
      technologies: ['React Native', 'Expo', 'Weather API', 'JavaScript'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    {
      title: 'Indusayush Landing Page',
      description: 'Designed and developed a responsive, visually engaging landing page for the Indusayush brand using React. Features branding, optimized layout, and seamless user experience for maximum impact.',
      image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=500&h=300&fit=crop',
      technologies: ['React', 'Responsive Design',"Material-UI","Framer Motion",],
      liveUrl: 'https://indusayush.in/auth/landing',      // If deployed, add the URL; otherwise, keep as '#'
      githubUrl: '#',    // Add your repository if available
      featured: false
    },
    {
      title: 'Indusayush Mobile Application',
      description: 'A comprehensive healthcare mobile app developed with React Native CLI, offering users easy access to health resources, appointment scheduling, doctor consultations, and personalized wellness tracking—all in one intuitive platform.',
      image: indusMobile,
      technologies: ['React Native CLI', 'JavaScript', 'REST APIs', 'Redux'],
      liveUrl: '#',
      githubUrl: '#',
      featured: false
    },
    // {
    //   title: 'Interview Simulator',
    //   description: 'Developed an AI-powered web application that generates technology-specific interview questions, evaluates user responses using NLP and machine learning, and simulates real interview scoring to help users prepare for technical interviews effectively.',
    //   image: 'https://images.unsplash.com/photo-1515168833906-d2a3b82b302b?w=500&h=300&fit=crop',
    //   technologies: ['React', "Axios", "Shadcn/UI",'REST APIs'],
    //   liveUrl: '#',
    //   githubUrl: '#',
    //   featured: false
    // },
    
    
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
          <div className="w-24 h-1 gradient-primary rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Here are some of my recent projects that showcase my skills and passion for 
            creating innovative solutions.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {featuredProjects.map((project, index) => (
            <Card key={index} className="project-card overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4 flex gap-2">
                    <Button size="sm" variant="secondary" className="backdrop-blur-sm">
                      <Play className="h-4 w-4 mr-2" />
                      Demo
                    </Button>
                    <Button size="sm" variant="outline" className="backdrop-blur-sm">
                      <Github className="h-4 w-4 mr-2" />
                      Code
                    </Button>
                  </div>
                </div>
              </div>
              
              <CardHeader>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold">{project.title}</h3>
                  <Badge variant="secondary" className="bg-primary text-primary-foreground">
                    Featured
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <p className="text-muted-foreground mb-4 text-justify">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-2">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge key={techIndex} variant="outline" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <Button 
                    size="sm" 
                    className="flex-1"
                    onClick={() => window.open(project.liveUrl, '_blank')}
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Live Demo
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className={`flex-1 ${project.githubUrl === '#' ? 'disabled-button' : ''}`}
                    disabled={project.githubUrl === '#'}
                    onClick={() => window.open(project.githubUrl, '_blank')}
                    style={project.githubUrl === '#' ? { cursor: 'not-allowed' } : {}}
                  >
                    <Github className="h-4 w-4 mr-2" />
                    Source
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="animate-fade-in-up">
          <h3 className="text-2xl font-semibold text-center mb-8">Other Notable Projects</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <Card key={index} className="project-card group">
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-32 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 flex gap-1">
                    <button 
                      className="p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:text-primary-foreground"
                      disabled={project.liveUrl === '#'}
                      style={project.liveUrl === '#' ? { cursor: 'not-allowed' } : {}}
                      onClick={() => window.open(project.liveUrl, '_blank')}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </button>
                                         <button 
                       className={`p-2 bg-background/80 backdrop-blur-sm rounded-full opacity-0 group-hover:opacity-100 transition-opacity hover:bg-primary hover:text-primary-foreground ${project.githubUrl === '#' ? 'disabled-button' : ''}`}
                       disabled={project.githubUrl === '#'}
                       onClick={() => window.open(project.githubUrl, '_blank')}
                       style={project.githubUrl === '#' ? { cursor: 'not-allowed' } : {}}
                     >
                      <Github className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                
                <CardContent className="p-2">
                  <h4 className="font-semibold mb-2">{project.title}</h4>
                  <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {project.technologies.slice(0, 4).map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
