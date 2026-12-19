import { Container } from '@/components/primitives/Container';

const Footer = () => (
  <footer className="border-t border-line py-10">
    <Container className="flex flex-col gap-4 text-small text-cream-muted sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} Narasimha Odugu</p>
      <a
        href="#home"
        onClick={(e) => {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        className="tap inline-flex items-center text-cream-soft transition-colors duration-micro hover:text-foreground"
      >
        Back to top
      </a>
    </Container>
  </footer>
);

export default Footer;
