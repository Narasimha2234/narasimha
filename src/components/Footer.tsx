import { Container } from '@/components/primitives/Container';

/** The footer continues the final orange surface of the Contact section. */
const Footer = () => (
  <footer className="bg-ember pb-6 pt-2 text-ink">
    <Container>
      <p
        aria-hidden="true"
        className="select-none whitespace-nowrap font-semibold leading-[0.9] tracking-[-0.05em] text-ember [-webkit-text-stroke:2px_hsl(var(--cream))] [paint-order:stroke_fill]"
        style={{ fontSize: 'clamp(1.75rem, 7.4vw, 8.5rem)' }}
      >
        Narasimha Odugu
      </p>
      <div className="mt-5 flex flex-col gap-4 text-small sm:flex-row sm:items-center sm:justify-between">
        <p>
          <span className="sr-only">Narasimha Odugu. </span>© {new Date().getFullYear()} Narasimha Odugu
        </p>
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="tap inline-flex items-center underline decoration-ink/40 underline-offset-[6px] transition-colors duration-micro hover:decoration-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink"
        >
          Back to top
        </a>
      </div>
    </Container>
  </footer>
);

export default Footer;
