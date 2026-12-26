import HeroSection from '@/components/HeroSection';
import ScreensSection from '@/components/ScreensSection';
import WorkSection from '@/components/WorkSection';
import AboutSection from '@/components/AboutSection';
import SkillsSection from '@/components/SkillsSection';
import ExperienceSection from '@/components/ExperienceSection';
import ContactSection from '@/components/ContactSection';

const Index = () => (
  <>
    {/* The hero is sticky; the two screens rise over it */}
    <div className="relative">
      <HeroSection />
      <ScreensSection />
    </div>
    <AboutSection />
    <WorkSection />
    <SkillsSection />
    <ExperienceSection />
    <ContactSection />
  </>
);

export default Index;
