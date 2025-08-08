import { 
  Code, 
  Server, 
  Database, 
  Palette, 
  Wrench, 
  GitBranch,
  Smartphone,
  Cloud
} from 'lucide-react';
import CircularGallery from '../../ui/blocks/Components/CircularGallery/CircularGallery';

const SkillsSection = () => {
  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code,
      skills: ['React',"Material UI", 'TypeScript',  'Redux', 'Tailwind CSS', 'HTML5', 'CSS3', 'JavaScript',"React Libraries"]
    },
    {
      title: 'Backend',
      icon: Server,
      skills: ['Java', 'Spring Boot', 'REST APIs',"JDBC","Hibernates" ]
    },
    {
      title: 'Database',
      icon: Database,
      skills: [ 'MySQL', 'Firebase']
    },
    // {
    //   title: 'DevOps & Tools',
    //   icon: Wrench,
    //   skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins', 'GitHub Actions', 'Terraform']
    // },
    {
      title: 'Mobile',
      icon: Smartphone,
      skills: ['React Native',  'Expo']
    },
    {
      title: 'Other',
      icon: GitBranch,
      skills: ['Git',  'Figma']
    }
  ];

  return (
    <section id="skills" className="py-20 gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Skills & Technologies</h2>
          <div className="w-24 h-1 gradient-primary rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Here are the technologies and tools I use to bring ideas to life. 
            I'm always learning and staying up-to-date with the latest trends.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="animate-fade-in-up bg-card rounded-xl p-6 border shadow-card hover:shadow-elegant transition-smooth"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center mb-6">
                <div className="p-3 rounded-lg gradient-primary mr-4">
                  <category.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold">{category.title}</h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="skill-badge"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        

          <div className="w-full mt-16">
          <CircularGallery bend={3} textColor="#ffffff" borderRadius={0.05} scrollEase={0.02}/>
        </div>

        {/* Proficiency Bars */}
        {/* <div className="mt-16 animate-fade-in-up">
          <h3 className="text-2xl font-semibold text-center mb-8">Core Technologies</h3>
          <div className="max-w-4xl mx-auto space-y-6">
            {[
              { name: 'React & Redux', level: 95 },
              { name: 'Java & Spring Boot', level: 90 },
              { name: 'TypeScript', level: 88 },
              { name: 'Node.js', level: 85 },
              { name: 'Database Design', level: 82 },
              { name: 'Cloud Platforms', level: 78 }
            ].map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between">
                  <span className="font-medium">{skill.name}</span>
                  <span className="text-primary font-semibold">{skill.level}%</span>
                </div>
                <div className="w-full bg-secondary rounded-full h-2">
                  <div 
                    className="gradient-primary h-2 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
};

export default SkillsSection;