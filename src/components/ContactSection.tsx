import { useEffect, useRef, useState } from 'react';
import { Send } from 'lucide-react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { useToast } from '@/hooks/use-toast';
import { Container } from '@/components/primitives/Container';
import { useMotionSafe } from '@/lib/motion';
import { Fly, Roll } from '@/components/primitives/Hover';

const contactInfo = [
  { label: 'Email', value: 'narasimhaodugu082@gmail.com', href: 'mailto:narasimhaodugu082@gmail.com' },
  { label: 'Phone', value: '+91 96661 64055', href: 'tel:+919666164055' },
  { label: 'Location', value: 'Hyderabad, India' },
];

const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/Narasimha2234' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/narasimha082/' },
  { label: 'WhatsApp', href: 'https://wa.me/919666164055' },
];

const field =
  'peer block w-full border-0 border-b border-line bg-transparent px-0 py-2 text-base text-foreground transition-colors duration-ui focus:border-transparent focus:outline-none focus:ring-0';
const focusLine =
  'pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ember transition-transform duration-reveal ease-expo peer-focus:scale-x-100 motion-reduce:transition-none';
const label = 'mb-0.5 block text-small text-cream-muted';
const err = 'mt-1 block text-small text-ember';

/**
 * The orange eclipse: one large dark disc with a fine ember rim, rising behind the
 * content as the section scrolls into view. Same rim language as the Hero eclipse;
 * it only transforms and fades, never takes input, and sits behind everything.
 */
const Eclipse = ({ safe, target }: { safe: boolean; target: React.RefObject<HTMLElement> }) => {
  const { scrollYProgress } = useScroll({ target, offset: ['start end', 'end end'] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4, restDelta: 0.0005 });
  const y = useTransform(p, [0, 1], ['34%', '0%']);
  const glow = useTransform(p, [0, 0.6, 1], [0.25, 0.8, 1]);
  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-[18%] top-[6%] aspect-square w-[max(110vw,900px)] rounded-full"
      style={
        safe
          ? { y }
          : undefined
      }
    >
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          opacity: safe ? glow : 1,
          background:
            'radial-gradient(60% 60% at 50% 0%, hsl(var(--ember) / 0.14), transparent 70%), hsl(var(--ink-raised) / 0.7)',
          boxShadow: 'inset 0 2px 0 hsl(var(--ember)), inset 0 40px 80px -40px hsl(var(--ember) / 0.45), 0 -20px 80px -30px hsl(var(--ember) / 0.35)',
          WebkitMaskImage: 'linear-gradient(100deg, transparent 0%, #000 34%, #000 100%)',
          maskImage: 'linear-gradient(100deg, transparent 0%, #000 34%, #000 100%)',
        }}
      />
    </motion.div>
  );
};

const ContactSection = () => {
  const safe = useMotionSafe();
  const [state, handleSubmit] = useForm('mzzvvlgv');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const { toast } = useToast();
  const ref = useRef<HTMLElement>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    if (state.succeeded) {
      toast({
        title: 'Message sent successfully!',
        description: "Thank you for reaching out. I'll get back to you soon.",
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  }, [state.succeeded, toast]);

  return (
    <section
      ref={ref}
      id="contact"
      aria-labelledby="contact-title"
      className="relative overflow-hidden border-t border-line py-[clamp(4rem,3rem+4vw,7rem)]"
    >
      <Eclipse safe={safe} target={ref} />

      <Container className="relative">
        <div className="grid gap-x-[clamp(2rem,6vw,7rem)] gap-y-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <p className="mb-4 text-small tracking-[0.18em] text-cream-muted">THE NEXT CHAPTER</p>
            <h2
              id="contact-title"
              className="text-[clamp(2.25rem,1.5rem+2.6vw,3.75rem)] font-semibold leading-[1] tracking-[-0.04em]"
            >
              Let's talk<span className="text-ember">.</span>
            </h2>
            <p className="mt-5 max-w-[34ch] text-cream-soft">
              Have a project in mind or want to discuss an opportunity? I'd love to hear from you.
            </p>

            <dl className="mt-8 divide-y divide-line border-y border-line">
              {contactInfo.map((c) => (
                <div key={c.label} className="flex items-baseline justify-between gap-6 py-3">
                  <dt className="text-small text-cream-muted">{c.label}</dt>
                  <dd className="text-right">
                    {c.href ? (
                      <a
                        href={c.href}
                        className="tap hover-host inline-flex items-center transition-colors duration-ui hover:text-foreground"
                      >
                        <span className="ul-draw">
                          <Roll>{c.value}</Roll>
                        </span>
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-5 flex flex-wrap gap-x-6">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap hover-host inline-flex items-center gap-1.5 text-small text-cream-soft transition-colors duration-ui hover:text-foreground"
                  >
                    <span className="ul-draw">
                      <Roll>{s.label}</Roll>
                    </span>
                    <Fly className="h-3.5 w-3.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 rounded-2xl border border-line bg-ink-raised/70 p-[clamp(1.25rem,0.75rem+2vw,2rem)]"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>Full name</label>
                  <div className="relative"><input id="name" name="name" value={formData.name} onChange={handleInputChange} required autoComplete="name" className={field} /><span aria-hidden="true" className={focusLine} /></div>
                  <ValidationError prefix="Name" field="name" errors={state.errors} className={err} />
                </div>
                <div>
                  <label htmlFor="email" className={label}>Email address</label>
                  <div className="relative"><input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required autoComplete="email" className={field} /><span aria-hidden="true" className={focusLine} /></div>
                  <ValidationError prefix="Email" field="email" errors={state.errors} className={err} />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className={label}>Subject</label>
                <div className="relative"><input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required className={field} /><span aria-hidden="true" className={focusLine} /></div>
              </div>
              <div>
                <label htmlFor="message" className={label}>Message</label>
                <div className="relative"><textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={3} className={`${field} resize-none`} /><span aria-hidden="true" className={focusLine} /></div>
                <ValidationError prefix="Message" field="message" errors={state.errors} className={err} />
              </div>
              <div role="alert">
                {state.errors && !state.submitting && (
                  <p className="text-small text-ember">
                    Your message wasn't sent. Please try again, or email me at{' '}
                    <a href={contactInfo[0].href} className="underline underline-offset-4">
                      {contactInfo[0].value}
                    </a>
                    .
                  </p>
                )}
              </div>
              <div className="flex items-center justify-end gap-4 pt-1 lg:justify-between">
                <p className="hidden text-small text-cream-muted lg:block">Open to new opportunities and freelance projects.</p>
                <button
                  type="submit"
                  disabled={state.submitting}
                  className="tap pill hover-host inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full bg-primary px-6 text-small font-medium text-primary-foreground transition-transform duration-ui active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 max-sm:w-full max-sm:justify-center"
                >
                  <Roll>{state.submitting ? 'Sending…' : 'Send message'}</Roll>
                  <Fly icon={Send} />
                </button>
              </div>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
