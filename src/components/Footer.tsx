import { Roll } from '@/components/primitives/Hover';
import { Container } from '@/components/primitives/Container';
import { isSample } from '@/content/portfolio';

const Footer = () => (
  <footer className="border-t border-line py-6">
    <Container className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <p
        aria-hidden="true"
        className="select-none text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] font-semibold leading-none tracking-[-0.04em] text-background [-webkit-text-stroke:1px_hsl(var(--cream)/0.85)] [paint-order:stroke_fill]"
      >
        Narasimha Odugu
      </p>
      <div className="flex items-center justify-between gap-8 text-small text-cream-muted sm:justify-end">
        <p>
          <span className="sr-only">Narasimha Odugu. </span>© {new Date().getFullYear()}
          {isSample && '. Projects and experience are sample content.'}
        </p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="tap hover-host inline-flex shrink-0 items-center whitespace-nowrap text-cream-soft transition-colors duration-ui hover:text-foreground"
        >
          <span className="ul-draw">
            <Roll>Back to top</Roll>
          </span>
        </a>
      </div>
    </Container>
  </footer>
);

export default Footer;
