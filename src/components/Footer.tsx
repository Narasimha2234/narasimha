import { Heart, ArrowUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <div className="text-2xl font-bold gradient-primary bg-clip-text text-transparent mb-2">
              Narasimha
            </div>
            <p className="text-muted-foreground text-sm">
              Full-Stack Developer crafting digital experiences
            </p>
          </div>

          {/* Made with love */}
          <div className="text-center">
            <p className="text-muted-foreground text-sm flex items-center justify-center">
              Made with 
              <Heart className="h-4 w-4 mx-1 text-red-500 animate-pulse" />
              using React 
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              © {new Date().getFullYear()} Narasimha Odugu. All rights reserved.
            </p>
          </div>

          {/* Scroll to top */}
          <div className="text-center md:text-right">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollToTop}
              className="rounded-full hover:shadow-glow transition-smooth"
            >
              <ArrowUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;