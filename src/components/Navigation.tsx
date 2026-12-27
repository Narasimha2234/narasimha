import { Roll } from '@/components/primitives/Hover';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ease, duration } from '@/lib/motion';
import { Container } from '@/components/primitives/Container';
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useLocation } from 'react-router-dom';
import { useSectionGo } from '@/components/transition/PageTransition';
import { contact } from '@/content/portfolio';
import resumePdf from '@/assets/narasimha.pdf';

const links = [
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'Contact', id: 'contact' },
];

/** Every section in page order, and the nav item it lights up. */
const owners: Record<string, string> = { about: 'about', work: 'work', skills: 'work', experience: 'experience', certifications: 'experience', contact: 'contact' };

const logo = `${import.meta.env.BASE_URL}logo.png`;

/** Returns the link that owns the section currently under the top third of the screen. */
function useActiveLink() {
  const [active, setActive] = useState<string | null>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const id in owners) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = owners[id];
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  return active;
}

/** The text links and résumé action, shared by the hero nav and the floating nav. */
const NavLinks = ({ active, label, go }: { active: string | null; label: string; go: (id: string) => (e: React.MouseEvent) => void }) => (
  <nav aria-label={label} className="hidden items-center gap-10 md:flex">
    <ul className="flex items-center gap-8">
      {links.map((l) => {
        const isActive = active === l.id;
        return (
          <li key={l.id} className="relative">
            <a
              href={`#${l.id}`}
              onClick={go(l.id)}
              aria-current={isActive ? 'true' : undefined}
              className={cn(
                'tap hover-host relative flex items-center text-small transition-colors duration-ui ease-out hover:text-foreground',
                isActive ? 'text-foreground' : 'text-cream-soft'
              )}
            >
              <Roll>{l.label}</Roll>
            </a>
            {isActive && (
              <motion.span
                layoutId={`nav-indicator-${label}`}
                transition={{ duration: duration.ui, ease: ease.out }}
                className="absolute inset-x-0 bottom-2 h-px bg-ember"
              />
            )}
          </li>
        );
      })}
    </ul>
    <a
      href={resumePdf}
      download="Narasimha-Odugu-Resume.pdf"
      className="tap pill hover-host flex h-10 !min-h-10 items-center rounded-full bg-primary px-5 text-small font-medium text-primary-foreground"
    >
      <Roll>Résumé</Roll>
    </a>
  </nav>
);

const Navigation = () => {
  const active = useActiveLink();
  const [open, setOpen] = useState(false);
  const [floating, setFloating] = useState(false);

  /* Floating nav: only after the hero, and only while scrolling up. */
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const pastHero = y > window.innerHeight * 1.1;
      if (!pastHero) setFloating(false);
      else if (y < last - 4) setFloating(true);
      else if (y > last + 4) setFloating(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toSection = useSectionGo();
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    toSection(id);
  };

  // Close the sheet first so its scroll lock is released, then scroll.
  const goFromMenu = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    window.setTimeout(() => toSection(id), 60);
  };

  const menuTrigger = 'tap -mr-2 px-2 text-small text-cream-soft transition-colors duration-micro hover:text-foreground md:hidden';

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      {/* In the hero composition: no background, scrolls away with the page */}
      <header className="absolute inset-x-0 top-0 z-30">
        <Container className="flex h-[4.5rem] items-center justify-between">
          <a
            href="#"
            aria-label="Narasimha Odugu, home"
            onClick={(e) => {
              e.preventDefault();
              toSection('home');
            }}
            className="tap -ml-1 flex items-center outline-none focus-visible:ring-1 focus-visible:ring-ember"
          >
            <img src={logo} alt="" width={51} height={32} className="h-8 w-auto" />
          </a>
          <NavLinks active={active} label="Primary" go={go} />
          <SheetTrigger className={menuTrigger}>Menu</SheetTrigger>
        </Container>
      </header>

      {/* Elsewhere on the page: the same links, text only, shown when scrolling up */}
      <div
        aria-hidden={!floating}
        className={cn(
          'pointer-events-none fixed inset-x-0 top-0 z-40 transition-[transform,opacity,visibility] duration-ui ease-expo motion-reduce:transition-none',
          floating ? 'translate-y-0 opacity-100 visible' : '-translate-y-3 opacity-0 invisible'
        )}
        style={{ background: 'linear-gradient(180deg, hsl(var(--ink)) 0%, hsl(var(--ink) / 0.85) 55%, transparent 100%)' }}
      >
        <Container className="pointer-events-auto flex h-[4.5rem] items-center justify-between">
          <a
            tabIndex={floating ? 0 : -1}
            href="#"
            aria-label="Narasimha Odugu, home"
            onClick={(e) => {
              e.preventDefault();
              toSection('home');
            }}
            className="tap -ml-1 flex items-center outline-none focus-visible:ring-1 focus-visible:ring-ember"
          >
            <img src={logo} alt="" width={51} height={32} className="h-8 w-auto" />
          </a>
          <NavLinks active={active} label="Floating" go={go} />
          <SheetTrigger className={menuTrigger} tabIndex={floating ? 0 : -1}>
            Menu
          </SheetTrigger>
        </Container>
      </div>

      <SheetContent side="top" className="flex h-[100svh] flex-col justify-between border-0 p-0">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <nav aria-label="Mobile" className="px-[var(--gutter)] pt-28">
          <ul className="flex flex-col gap-2">
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={goFromMenu(l.id)}
                  aria-current={active === l.id ? 'true' : undefined}
                  className={cn(
                    'block py-1 text-[clamp(2.75rem,13vw,4.5rem)] font-semibold leading-[1.05] tracking-[-0.05em] transition-[color,transform] duration-ui ease-expo hover:translate-x-2',
                    active === l.id ? 'text-ember' : 'text-foreground'
                  )}
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-between gap-4 px-[var(--gutter)] pb-10">
          <a href={`mailto:${contact.email}`} className="tap inline-flex items-center text-cream-soft">
            Email me
          </a>
          <a
            href={resumePdf}
            download="Narasimha-Odugu-Resume.pdf"
            className="tap hover-host inline-flex items-center text-lead text-cream-soft transition-colors duration-ui hover:text-foreground"
          >
            <span className="ul-draw">
              <Roll>Résumé</Roll>
            </span>
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default Navigation;
