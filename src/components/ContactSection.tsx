import { useEffect, useState } from 'react';
import { ArrowUpRight, Send } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useForm, ValidationError } from '@formspree/react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/primitives/Container';
import { Trail } from '@/components/illustrations/Viewport';
import { Reveal } from '@/components/primitives/Reveal';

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

const field =
  'peer w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lead text-foreground placeholder:text-cream-muted transition-colors duration-ui focus:outline-none focus:ring-0';
const focusLine =
  'pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ember transition-transform duration-reveal ease-expo peer-focus:scale-x-100 motion-reduce:transition-none';
const label = 'mb-1 block text-small text-cream-muted';

const ContactSection = () => {
  const [state, handleSubmit] = useForm('mzzvvlgv');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const { toast } = useToast();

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
    <section id="contact" aria-labelledby="contact-title" className="section-y relative overflow-hidden border-t border-line">
      <Trail className="pointer-events-none absolute right-0 top-8 hidden h-16 w-[min(60vw,48rem)] md:block" />
      <Container className="relative">
        <Reveal>
          <h2
            id="contact-title"
            className="mb-[clamp(3rem,2rem+5vw,7rem)] text-[clamp(3.5rem,2rem+9vw,10rem)] font-semibold leading-[0.92] tracking-[-0.05em]"
          >
            Let's talk<span className="text-ember">.</span>
          </h2>
        </Reveal>
        <div className="grid gap-x-[clamp(2rem,6vw,8rem)] gap-y-16 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <p className="max-w-measure text-lead text-cream-soft">
              Have a project in mind or want to discuss an opportunity? I'd love to hear from you.
            </p>

            <dl className="mt-12 space-y-6">
              {contactInfo.map((c) => (
                <div key={c.label}>
                  <dt className="text-small text-cream-muted">{c.label}</dt>
                  <dd className="mt-1 text-lead">
                    {c.href ? (
                      <a href={c.href} className="tap inline-flex items-center underline decoration-line underline-offset-[6px] transition-colors duration-micro hover:decoration-ember">
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <ul className="mt-10 flex flex-wrap gap-x-8">
              {socialLinks.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tap group inline-flex items-center gap-1 text-cream-soft transition-colors duration-micro hover:text-foreground"
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4 transition-transform duration-ui ease-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-small text-cream-muted">Open to new opportunities and freelance projects.</p>
          </Reveal>

          <Reveal className="md:col-span-6 md:col-start-7" delay={0.05}>
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className={label}>Full name</label>
                  <div className="relative"><input id="name" name="name" value={formData.name} onChange={handleInputChange} required autoComplete="name" className={field} /><span aria-hidden="true" className={focusLine} /></div>
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="mt-1 block text-small text-ember" />
                </div>
                <div>
                  <label htmlFor="email" className={label}>Email address</label>
                  <div className="relative"><input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required autoComplete="email" className={field} /><span aria-hidden="true" className={focusLine} /></div>
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="mt-1 block text-small text-ember" />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className={label}>Subject</label>
                <div className="relative"><input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required className={field} /><span aria-hidden="true" className={focusLine} /></div>
              </div>
              <div>
                <label htmlFor="message" className={label}>Message</label>
                <div className="relative"><textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={5} className={`${field} resize-none`} /><span aria-hidden="true" className={focusLine} /></div>
                <ValidationError prefix="Message" field="message" errors={state.errors} className="mt-1 block text-small text-ember" />
              </div>
              <Button type="submit" size="lg" disabled={state.submitting} className="gap-3">
                {state.submitting ? 'Sending…' : (<>Send message <Send aria-hidden="true" className="h-4 w-4" /></>)}
              </Button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default ContactSection;
