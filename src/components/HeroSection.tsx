import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import profilePhoto from '@/assets/profile-photo.jpg';
import resumePdf from '@/assets/narasimha.pdf';

const HeroSection = () => {
  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Narasimha.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center gradient-subtle">
      <div className="container mx-auto px-4 py-20">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left ">
            <div className="animate-fade-in">
              <p className="text-primary font-semibold mb-4">Hello, I'm</p>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="gradient-primary bg-clip-text text-transparent">
                  Narasimha
                </span>
              </h1>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-muted-foreground mb-6">
                Full-Stack Developer
              </h2>
              <p className="text-lg text-muted-foreground mb-8 max-w-2xl text-justify">
                Passionate about creating exceptional digital experiences with modern technologies. 
                I specialize in React, Java Spring Boot, and building scalable web applications 
                that make a difference.
              </p>
            </div>

            <div className="animate-fade-in-up flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button className="hero-button" onClick={scrollToContact}>
                <Mail className="mr-2 h-5 w-5" />
                Get In Touch
              </Button>
              <Button variant="outline" className="transition-smooth hover:shadow-card" onClick={downloadResume}>
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </Button>
            </div>

            <div className="animate-scale-in flex justify-center lg:justify-start space-x-6">
              <a 
                href="https://github.com/Narasimha2234/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth hover:shadow-glow hover:scale-110"
              >
                <Github className="h-6 w-6" />
              </a>
              <a 
                href="https://www.linkedin.com/in/narasimha082/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth hover:shadow-glow hover:scale-110"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a 
                href="#contact"
                className="p-3 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-smooth hover:shadow-glow hover:scale-110"
              >
                <Mail className="h-6 w-6" />
              </a>
            </div>
          </div>

          {/* Profile Photo */}
          <div className="lg:w-1/2 flex justify-center">
            <div className="animate-float">
              <div className="relative">
                <div className="absolute inset-0 gradient-primary rounded-full blur-2xl opacity-30 animate-glow-pulse"></div>
                <img
                  src={profilePhoto}
                  alt="Alex Johnson"
                  className="relative w-80 h-80 md:w-96 md:h-96 rounded-full object-cover shadow-elegant"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <button
            onClick={scrollToAbout}
            className="p-2 rounded-full bg-background/80 backdrop-blur-sm border hover:shadow-glow transition-smooth"
          >
            <ArrowDown className="h-6 w-6 text-primary" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;