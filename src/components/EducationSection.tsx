import { GraduationCap, Calendar, MapPin, Award, Book } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const EducationSection = () => {
  const education = [
    // {
    //   degree: 'Master of Science in Computer Science',
    //   school: 'Stanford University',
    //   location: 'Stanford, CA',
    //   period: '2016 - 2018',
    //   gpa: '3.8/4.0',
    //   description: 'Specialized in Software Engineering and Artificial Intelligence. Thesis on distributed systems and microservices architecture.',
    //   courses: [
    //     'Advanced Algorithms',
    //     'Distributed Systems',
    //     'Machine Learning',
    //     'Software Architecture',
    //     'Database Systems',
    //     'Human-Computer Interaction'
    //   ],
    //   achievements: [
    //     'Dean\'s List (4 semesters)',
    //     'Graduate Research Assistant',
    //     'Published 2 research papers',
    //     'TA for Data Structures course'
    //   ]
    // },
    {
      degree: 'Bachelor of Technology in Electrical and Electronics Engineering',
      school: 'DNR College of Engineering and Technology',
      location: 'Bhimavaram, Andhra Pradesh',
      period: '2020 - 2023',
      gpa: '7.6/10',
      // description: 'Strong foundation in computer science fundamentals with a focus on software development and mathematics.',
      description:"",
      courses: [
        // 'Data Structures & Algorithms',
        // 'Object-Oriented Programming',
        // 'Computer Networks',
        // 'Operating Systems',
        // 'Database Design',
        // 'Software Engineering'
      ],
      achievements: [
        // 'Magna Cum Laude',
        // 'ACM Programming Contest Finalist',
        // 'Computer Science Society President',
        // 'Hackathon Winner (2015)',
        // "Carroms Champion (2023) - DNRCET -Sports",
      ]
    }
  ];

  const certifications = [
  {
    name: 'Java Fullstack Course',
    issuer: 'JSpiders',
    date: '2024',
    // credentialId: 'JSP-FULLSTACK-2024-001'
    credentialId: ""
  },
  {
    name: 'Web Development using VS Code',
    issuer: 'JSpiders',
    date: '2024',
    // credentialId: 'JSP-WEBDEV-VSCODE-2024-002'
    credentialId: ""
  },
  {
    name: 'Microsoft Java Concepts',
    issuer: 'Infosys Springboard',
    date: '2024',
    // credentialId: 'INF-JAVA-MS-2024-003'
    credentialId: ""
  }
];


  return (
    <section id="education" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & Certifications</h2>
          <div className="w-24 h-1 gradient-primary rounded-full mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            My academic background and continuous learning journey that laid the foundation 
            for my career in software development.
          </p>
        </div>

        {/* Education */}
        <div className="mb-16">
          <h3 className="text-2xl font-semibold mb-8 flex items-center">
            <GraduationCap className="h-6 w-6 mr-3 text-primary" />
            Education
          </h3>
          
          <div className="space-y-8">
            {education.map((edu, index) => (
              <Card key={index} className="project-card animate-fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-4">
                    <div className="mb-4 lg:mb-0">
                      <h4 className="text-xl font-semibold mb-2">{edu.degree}</h4>
                      <div className="flex items-center text-primary font-medium mb-2">
                        <GraduationCap className="h-4 w-4 mr-2" />
                        {edu.school}
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <Calendar className="h-4 w-4 mr-2" />
                          {edu.period}
                        </div>
                        <span className="hidden sm:inline">•</span>
                        <div className="flex items-center">
                          <MapPin className="h-4 w-4 mr-2" />
                          {edu.location}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <Badge variant="secondary" className="bg-primary/10 text-primary">
                        GPA: {edu.gpa}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    {edu.description}
                  </p>

                 {/*
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold mb-3 flex items-center">
                        <Book className="h-4 w-4 mr-2 text-primary" />
                        Relevant Coursework
                      </h5>
                      <div className="flex flex-wrap gap-2">
                        {edu.courses.map((course, courseIndex) => (
                          <Badge key={courseIndex} variant="outline" className="text-xs">
                            {course}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h5 className="font-semibold mb-3 flex items-center">
                        <Award className="h-4 w-4 mr-2 text-primary" />
                        Achievements
                      </h5>
                      <ul className="space-y-1">
                        {edu.achievements.map((achievement, achIndex) => (
                          <li key={achIndex} className="flex items-start text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 gradient-primary rounded-full mt-2 mr-3 flex-shrink-0"></div>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                   */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div className="animate-fade-in-up">
          <h3 className="text-2xl font-semibold mb-8 flex items-center">
            <Award className="h-6 w-6 mr-3 text-primary" />
            Professional Certifications
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <Card key={index} className="project-card group text-center">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center mx-auto mb-3 group-hover:animate-bounce">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <h4 className="font-semibold mb-2 text-sm">{cert.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{cert.issuer}</p>
                    <Badge variant="outline" className="text-xs">
                      {cert.date}
                    </Badge>
                  </div>
                  {/* <div className="text-xs text-muted-foreground border-t pt-3">
                    ID: {cert.credentialId}
                  </div> */}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;