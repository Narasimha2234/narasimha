import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useForm, ValidationError } from '@formspree/react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Container } from '@/components/primitives/Container';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

// Custom WhatsApp Icon Component
const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
  </svg>
);


const contactInfo = [
  { label: 'Email', value: 'narasimhaodug082@email.com', href: 'mailto:narasimhaodug082@email.com' },
  { label: 'Phone', value: '+91 96661 64055', href: 'tel:+919666164055' },
  { label: 'Location', value: 'Hyderabad, India' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Narasimha2234' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/narasimha082/' },
  { label: 'WhatsApp', href: 'https://wa.me/919666164055' },
];


/**
 * Contact: "Orange Eclipse". The content is drawn twice, from one source:
 *  - the real, interactive form in the charcoal theme, always in place; and
 *  - a non-interactive, aria-hidden copy in the orange theme, laid out identically,
 *    inside a surface clipped by the eclipse curve.
 * As the clip travels up (driven by document scroll) the orange copy covers the
 * charcoal one exactly at the curved boundary, so each element changes identity
 * along that edge. Nothing moves, remounts or hides; there is one real form.
 */

type Theme = 'dark' | 'orange';

const palette = {
  dark: {
    label: 'text-cream-muted',
    h2: 'text-foreground',
    period: 'text-ember',
    arrow: 'text-ember',
    divider: 'bg-line',
    body: 'text-cream-soft',
    muted: 'text-cream-muted',
    value: 'text-foreground',
    link: 'decoration-line',
    social: 'text-cream-soft',
    field: 'border-line text-foreground',
    error: 'text-ember',
  },
  orange: {
    label: 'text-ink/80',
    h2: 'text-cream',
    period: 'text-ink',
    arrow: 'text-cream',
    divider: 'bg-cream',
    body: 'text-ink',
    muted: 'text-ink/80',
    value: 'text-ink',
    link: 'decoration-ink/40',
    social: 'text-ink',
    field: 'border-ink/70 text-ink',
    error: 'text-ink font-medium',
  },
} as const;

const fieldBase = 'block w-full border-0 border-b bg-transparent px-0 py-2 text-base transition-colors duration-ui';
const focusLine =
  'pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-ember transition-transform duration-reveal ease-expo motion-reduce:transition-none';
const labelCls = 'mb-0.5 block text-small';

type FormModel = {
  data: { name: string; email: string; subject: string; message: string };
  focused: string | null;
  submitting: boolean;
  errors: ReturnType<typeof useForm>[0]['errors'];
};

const Caret = () => <span aria-hidden="true" className="ml-px inline-block h-[1.1em] w-[2px] translate-y-[0.15em] animate-pulse bg-current" />;

/** A form field. Real = <input>/<textarea>; ghost = same box drawn from the shared state. */
const Field = ({
  id,
  label,
  type,
  multiline,
  model,
  t,
  ghost,
  onChange,
  onFocus,
  onBlur,
  autoComplete,
  errorPrefix,
}: {
  id: keyof FormModel['data'];
  label: string;
  type?: string;
  multiline?: boolean;
  model: FormModel;
  t: (typeof palette)[Theme];
  ghost: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFocus: (id: string) => void;
  onBlur: () => void;
  autoComplete?: string;
  errorPrefix?: string;
}) => {
  const value = model.data[id];
  const cls = cn(fieldBase, t.field, multiline && 'resize-none');
  return (
    <div>
      {ghost ? (
        <span className={cn(labelCls, t.muted)}>{label}</span>
      ) : (
        <label htmlFor={id} className={cn(labelCls, t.muted)}>{label}</label>
      )}
      <div className="relative">
        {ghost ? (
          <div
            className={cn(cls, 'overflow-hidden whitespace-pre-wrap break-words')}
            style={multiline ? { height: 'calc(4.5em + 1rem + 1px)' } : undefined}
          >
            {value || '\u200b'}
            {model.focused === id && <Caret />}
          </div>
        ) : multiline ? (
          <textarea
            id={id}
            name={id}
            value={value}
            onChange={onChange}
            onFocus={() => onFocus(id)}
            onBlur={onBlur}
            required
            rows={3}
            className={cn(cls, 'peer placeholder:text-cream-muted focus:outline-none focus:ring-0')}
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            value={value}
            onChange={onChange}
            onFocus={() => onFocus(id)}
            onBlur={onBlur}
            required
            autoComplete={autoComplete}
            className={cn(cls, 'peer placeholder:text-cream-muted focus:outline-none focus:ring-0')}
          />
        )}
        <span
          aria-hidden="true"
          className={cn(focusLine, ghost ? 'bg-ink' : 'scale-x-0 peer-focus:scale-x-100', ghost && (model.focused === id ? 'scale-x-100' : 'scale-x-0'))}
        />
      </div>
      {errorPrefix && <ValidationError prefix={errorPrefix} field={id} errors={model.errors} className={cn('mt-1 block text-small', t.error)} />}
    </div>
  );
};

const ContactContent = ({
  theme,
  ghost,
  model,
  handlers,
}: {
  theme: Theme;
  ghost: boolean;
  model: FormModel;
  handlers: {
    onSubmit: React.FormEventHandler<HTMLFormElement>;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
    onFocus: (id: string) => void;
    onBlur: () => void;
  };
}) => {
  const t = palette[theme];
  const F = (p: Pick<Parameters<typeof Field>[0], 'id' | 'label' | 'type' | 'multiline' | 'autoComplete' | 'errorPrefix'>) => (
    <Field {...p} model={model} t={t} ghost={ghost} onChange={handlers.onChange} onFocus={handlers.onFocus} onBlur={handlers.onBlur} />
  );
  const Link = ({ href, children, external }: { href: string; children: React.ReactNode; external?: boolean }) =>
    ghost ? (
      <span className={cn('tap inline-flex items-center underline underline-offset-[6px]', t.link)}>{children}</span>
    ) : (
      <a
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className={cn('tap inline-flex items-center underline underline-offset-[6px] transition-colors duration-micro', t.link, theme === 'dark' ? 'hover:decoration-ember' : 'hover:decoration-ink')}
      >
        {children}
      </a>
    );

  return (
    <Container className="relative">
      <p className={cn('mb-4 text-small tracking-[0.18em]', t.label)}>THE NEXT CHAPTER</p>
      <div className="flex items-end justify-between gap-6">
        <h2
          id={ghost ? undefined : 'contact-title'}
          className={cn('text-[clamp(2.75rem,1.75rem+4.6vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.05em]', t.h2)}
        >
          Let's talk<span className={t.period}>.</span>
        </h2>
        <ArrowUpRight
          aria-hidden="true"
          strokeWidth={0.9}
          className={cn('mb-1 hidden shrink-0 sm:block', t.arrow)}
          style={{ width: 'clamp(2.75rem, 1.5rem + 4vw, 5rem)', height: 'clamp(2.75rem, 1.5rem + 4vw, 5rem)' }}
        />
      </div>
      <div aria-hidden="true" className={cn('mb-[clamp(2rem,1.5rem+2.5vw,3.25rem)] mt-[clamp(1.25rem,1rem+1.5vw,2rem)] h-px w-full', t.divider)} />

      <div className="grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className={cn('max-w-measure text-lead', t.body)}>
            Have a project in mind or want to discuss an opportunity? I'd love to hear from you.
          </p>

          <dl className="mt-8 space-y-4">
            {contactInfo.map((c) => (
              <div key={c.label}>
                <dt className={cn('text-small', t.muted)}>{c.label}</dt>
                <dd className={cn('mt-1 text-lead', t.value)}>{c.href ? <Link href={c.href}>{c.value}</Link> : c.value}</dd>
              </div>
            ))}
          </dl>

          <ul className="mt-6 flex flex-wrap gap-x-6">
            {socialLinks.map((s) => (
              <li key={s.label}>
                {ghost ? (
                  <span className={cn('tap group inline-flex items-center gap-1', t.social)}>
                    {s.label}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                ) : (
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn('tap group inline-flex items-center gap-1 transition-colors duration-micro hover:text-foreground', t.social)}
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-ui ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </a>
                )}
              </li>
            ))}
          </ul>
          <p className={cn('mt-5 text-small', t.muted)}>Open to new opportunities and freelance projects.</p>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          {ghost ? (
            <div className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {F({ id: 'name', label: 'Full name', errorPrefix: 'Name' })}
                {F({ id: 'email', label: 'Email address', errorPrefix: 'Email' })}
              </div>
              {F({ id: 'subject', label: 'Subject' })}
              {F({ id: 'message', label: 'Message', multiline: true, errorPrefix: 'Message' })}
              <div className={cn(buttonVariants({ size: 'default' }), 'gap-3 bg-ink text-cream', model.submitting && 'opacity-50')}>
                {model.submitting ? 'Sending…' : (<>Send message <Send aria-hidden="true" className="h-4 w-4" /></>)}
              </div>
            </div>
          ) : (
            <form onSubmit={handlers.onSubmit} className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                {F({ id: 'name', label: 'Full name', autoComplete: 'name', errorPrefix: 'Name' })}
                {F({ id: 'email', label: 'Email address', type: 'email', autoComplete: 'email', errorPrefix: 'Email' })}
              </div>
              {F({ id: 'subject', label: 'Subject' })}
              {F({ id: 'message', label: 'Message', multiline: true, errorPrefix: 'Message' })}
              <Button
                type="submit"
                size="default"
                disabled={model.submitting}
                className={cn('gap-3', theme === 'orange' && 'bg-ink text-cream hover:bg-ink/85 focus-visible:ring-ink focus-visible:ring-offset-ember')}
              >
                {model.submitting ? 'Sending…' : (<>Send message <Send aria-hidden="true" className="h-4 w-4" /></>)}
              </Button>
            </form>
          )}
        </div>
      </div>
    </Container>
  );
};

const N = 56;

/** Eclipse boundary as a clip polygon (px, section space). p: 0 = below the section, 1 = clear of it. */
const eclipse = (p: number, W: number, H: number) => {
  const A = Math.min(Math.max(W * 0.42, 220), H * 0.8);
  const Y = H - p * (H + A);
  const pts: string[] = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const s = Math.pow(1 - u, 1.7); // the right edge leads, the left trails
    pts.push(`${(u * W).toFixed(1)}px ${(Y + A * s).toFixed(1)}px`);
  }
  return `polygon(${pts.join(',')},${W}px ${H + 40}px,0px ${H + 40}px)`;
};

const ContactSection = () => {
  const safe = useMotionSafe();
  const [state, handleSubmit] = useForm('mzzvvlgv');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [focused, setFocused] = useState<string | null>(null);
  const { toast } = useToast();
  const secRef = useRef<HTMLElement>(null);
  const dims = useRef({ w: 0, h: 0 });

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }, []);

  useEffect(() => {
    if (state.succeeded) {
      toast({
        title: 'Message sent successfully!',
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  }, [state.succeeded, toast]);

  // Measure the real section; the eclipse is built from it.
  useLayoutEffect(() => {
    const el = secRef.current;
    if (!el) return;
    const m = () => {
      dims.current = { w: el.clientWidth, h: el.clientHeight };
    };
    m();
    const ro = new ResizeObserver(m);
    ro.observe(el);
    document.fonts?.ready.then(m);
    return () => ro.disconnect();
  }, []);

  // 0 when the section's top enters the viewport, 1 when its bottom does: done before the footer.
  const { scrollYProgress } = useScroll({ target: secRef, offset: ['start end', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4, restDelta: 0.0005 });
  const clipPath = useTransform(p, (v) => eclipse(Math.min(1, Math.max(0, v)), dims.current.w, dims.current.h));

  const model: FormModel = { data: formData, focused, submitting: state.submitting, errors: state.errors };
  const handlers = {
    onSubmit: handleSubmit,
    onChange: handleInputChange,
    onFocus: setFocused,
    onBlur: () => setFocused(null),
  };

  // Reduced motion: the finished orange theme, as the real content, with no overlay.
  if (!safe) {
    return (
      <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-ember py-[clamp(3.5rem,2.5rem+4vw,6rem)]">
        <ContactContent theme="orange" ghost={false} model={model} handlers={handlers} />
      </section>
    );
  }

  return (
    <section ref={secRef} id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line py-[clamp(3.5rem,2.5rem+4vw,6rem)]">
      <ContactContent theme="dark" ghost={false} model={model} handlers={handlers} />

      {/* The eclipse: same layout, orange theme, clipped by the curve. It never takes input. */}
      <motion.div
        aria-hidden="true"
        {...({ inert: '' } as object)}
        className="py-[clamp(3.5rem,2.5rem+4vw,6rem)] pointer-events-none absolute inset-0 select-none bg-ember"
        style={{ clipPath }}
      >
        <ContactContent theme="orange" ghost model={model} handlers={handlers} />
      </motion.div>
    </section>
  );
};

export default ContactSection;
