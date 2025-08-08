import { Code, Coffee, Users, Award } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import Stack from '../../ui/blocks/Components/Stack/Stack';

const AboutSection = () => {
  const stats = [
    { icon: Code, label: 'Projects Completed', value: '5+' },
    { icon: Coffee, label: 'Cups of Coffee', value: '100+' },
    { icon: Users, label: 'Happy Clients', value: '3+' },
    { icon: Award, label: 'Years Experience', value: '1+' },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4 text-justify">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
          <div className="w-24 h-1 gradient-primary rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            I'm a passionate full-stack developer with a love for creating innovative solutions 
            that bridge the gap between design and functionality.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center ">
          {/* About Text */}
          <div className="animate-fade-in-up ">
            <h3 className="text-2xl font-semibold mb-6">My Journey</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                With over 1.1 years of experience in software development, I've had the privilege 
                of working on diverse projects ranging from small business websites to large-scale 
                enterprise applications.
              </p>
              <p>
                My expertise lies in modern web technologies, particularly React for frontend 
                development and Java Spring Boot for robust backend solutions. I believe in 
                writing clean, maintainable code and following best practices.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies
              </p>
            </div>

            <div className="mt-8">
              <h4 className="text-xl font-semibold mb-4">What I Bring to the Table</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <div className="w-2 h-2 gradient-primary rounded-full mr-3"></div>
                  Strong problem-solving skills and attention to detail
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 gradient-primary rounded-full mr-3"></div>
                  Experience with agile development methodologies
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 gradient-primary rounded-full mr-3"></div>
                  Excellent communication and team collaboration
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 gradient-primary rounded-full mr-3"></div>
                  Continuous learning mindset and adaptability
                </li>
              </ul>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="animate-scale-in flex justify-center ">
            <div className="grid grid-cols-1 gap-6">
              <Stack stats={stats} cardDimensions={{ width: 300, height: 300 }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;