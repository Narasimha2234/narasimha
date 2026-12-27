import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useForm, ValidationError } from '@formspree/react';
import { Send } from 'lucide-react';
import { Container } from '@/components/primitives/Container';
import KeyboardSunrise, { useKeyboardOpen } from '@/components/KeyboardSunrise';
import Sunrise from '@/components/Sunrise';
import { Fly, Roll } from '@/components/primitives/Hover';
import { contact } from '@/content/portfolio';
import { rise, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * The closing half of the About section: there I introduce myself in a sentence,
 * here the visitor completes one. The blanks grow with what is typed, and each one
 * filled raises the sun a little; sending the message finishes the sunrise.
 */
const blank =
  'fill-blank min-w-0 rounded-none border-0 border-b-[0.05em] border-cream/35 bg-transparent p-0 font-[inherit] leading-[inherit] tracking-[inherit] caret-ember outline-none transition-colors duration-ui placeholder:text-cream-muted hover:border-cream focus:border-ember focus-visible:!outline-none';

const isEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v.trim());

const Blank = ({ label, value, className, ...props }: { label: string; value: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <span className="inline-flex max-w-full items-baseline">
    <label className="inline-grid min-w-0">
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className="invisible min-w-0 overflow-hidden whitespace-pre pr-[0.12em] [grid-area:1/1]">
        {value || props.placeholder}
      </span>
      <input value={value} size={1} required enterKeyHint="next" className={cn(blank, 'w-full text-ember [grid-area:1/1]', className)} {...props} />
    </label>
    .
  </span>
);

const empty = { name: '', email: '', message: '', subject: contact.topics[0] };

const ContactSection = () => {
  const safe = useMotionSafe();
  const ref = useRef<HTMLElement>(null);
  const done = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const [room, setRoom] = useState(0);
  const [state, submit, reset] = useForm(contact.formId);
  const [form, setForm] = useState(empty);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] });
  const lift = useTransform(scrollYProgress, [0, 1], ['55%', '0%']);

  const filled = [form.name.trim(), isEmail(form.email), form.message.trim()].filter(Boolean).length;
  const ready = filled === 3;

  // While a keyboard hides the horizon the big sun waits, then rises when it is back in view.
  const keyboard = useKeyboardOpen();
  const [field, setField] = useState<HTMLElement | null>(null);
  const typing = keyboard && !!field;
  const seen = useRef(0);
  if (!typing) seen.current = filled;

  const set = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  useEffect(() => {
    if (state.succeeded) done.current?.focus();
  }, [state.succeeded]);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  const sentence = 'text-[clamp(1.75rem,1.1rem+2.7vw,3.75rem)] font-semibold leading-[1.32] tracking-[-0.045em]';

  return (
    <section ref={ref} id="contact" aria-labelledby="contact-title" className="relative z-10 bg-ink text-cream">
      <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[calc(100%-1px)] h-[clamp(4rem,14vw,14rem)] w-full">
        <path d="M0 200 C 400 196 600 160 780 100 C 960 44 1200 12 1440 0 V 201 H 0 Z" fill="hsl(var(--ink))" />
      </svg>

      <div className="relative">
      <Sunrise step={state.succeeded ? 4 : seen.current} />
      <Container className="relative pb-[13.5rem] pt-4 [container-type:inline-size] lg:pb-[clamp(6rem,11vw,11rem)]">
        <h2 id="contact-title" className="overflow-hidden pb-[0.16em] text-[min(20cqi,30svh)] font-semibold leading-[0.9] tracking-[-0.06em] lg:text-[min(14cqi,27svh)]">
          <motion.span style={safe ? { y: lift } : undefined} className="-ml-[0.03em] block">
            Let’s talk<span className="text-ember">.</span>
          </motion.span>
        </h2>

        {/* keeps its height once sent, so the sun has a sky to rise into */}
        <div ref={body} style={{ minHeight: state.succeeded ? room : undefined }} className="mt-[clamp(1.5rem,1rem+2vw,3rem)]">
          <KeyboardSunrise field={typing ? field : null} step={filled} text={form.message} />
          {state.succeeded ? (
            <motion.div ref={done} tabIndex={-1} role="status" initial={safe ? 'hidden' : false} animate="show" variants={rise} className="scroll-mt-28 outline-none">
              <p className={cn(sentence, 'max-w-[22em] [overflow-wrap:anywhere]')}>
                Thanks, {form.name.trim() || 'friend'}. Your message is on its way, and I’ll reply to {form.email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(empty);
                  reset();
                }}
                className="tap mt-6 text-lead font-medium underline underline-offset-[0.35em]"
              >
                Write another
              </button>
            </motion.div>
          ) : (
            <form
              onFocus={(e) => setField((e.target as HTMLElement).matches('input:not([type=radio]), textarea') ? (e.target as HTMLElement) : null)}
              onBlur={() => setField(null)}
              onKeyDown={(e) => {
                // "Next" on a phone keyboard goes to the next blank instead of sending early.
                const next = { name: 'email', email: 'message' }[(e.target as HTMLInputElement).name];
                if (e.key !== 'Enter' || e.nativeEvent.isComposing || !next) return;
                e.preventDefault();
                (e.currentTarget.elements.namedItem(next) as HTMLElement).focus();
              }}
              onSubmit={(e) => {
                setRoom(body.current?.offsetHeight ?? 0);
                return submit(e);
              }}
            >
              <div className={cn(sentence, 'max-w-[25em]')}>
                Hi Narasimha, I’m <Blank label="Your name" name="name" placeholder="your name" autoComplete="name" value={form.name} onChange={set} /> I’d like to talk about{' '}
                <span role="radiogroup" aria-label="Topic" className="inline">
                  {contact.topics.map((t) => (
                    <label key={t} className="relative mr-[0.22em] inline-flex cursor-pointer align-[0.08em]">
                      <input type="radio" name="subject" value={t} checked={form.subject === t} onChange={set} className="peer absolute inset-0 cursor-pointer opacity-0" />
                      <span
                        className="whitespace-nowrap rounded-full border-[0.05em] border-cream/35 px-[0.6em] py-[0.28em] text-[0.62em] font-medium leading-none tracking-[-0.03em] transition-[color,background-color,border-color,transform] duration-ui hover:border-cream peer-active:scale-[0.92] peer-checked:border-cream peer-checked:bg-cream peer-checked:text-ink peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ember"
                      >
                        {t}
                      </span>
                    </label>
                  ))}
                </span>
                and you can reach me at{' '}
                <Blank label="Your email" name="email" type="email" placeholder="your email" autoComplete="email" value={form.email} onChange={set} />
              </div>

              <label className="mt-[clamp(1.25rem,0.75rem+1.5vw,2.25rem)] grid max-w-[46rem] text-[clamp(1.125rem,1rem+0.7vw,1.625rem)] leading-[1.45] tracking-[-0.02em]">
                <span className="sr-only">Your message</span>
                <span aria-hidden="true" className="invisible min-h-[2.9em] whitespace-pre-wrap break-words pb-2 [grid-area:1/1]">
                  {form.message}{' '}
                </span>
                <textarea name="message" required rows={1} value={form.message} onChange={set} placeholder="Tell me a little more about it" className={cn(blank, 'h-full w-full resize-none overflow-hidden !border-b pb-2 text-cream [grid-area:1/1]')} />
              </label>

              <div className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
                <button
                  type="submit"
                  disabled={state.submitting}
                  className={cn(
                    'hover-host group inline-flex h-14 shrink-0 items-center justify-center gap-3 rounded-full px-8 text-lead font-medium text-ink transition-[background-color,transform] duration-reveal [--roll-to:hsl(var(--ink))] active:scale-[0.97] disabled:opacity-60',
                    ready ? 'bg-ember' : 'bg-cream'
                  )}
                >
                  <Roll>{state.submitting ? 'Sending…' : 'Send it'}</Roll>
                  <Fly icon={Send} className="h-5 w-5" />
                </button>
                <div role="alert" className="text-lead">
                  {state.errors && !state.submitting && (
                    <>
                      <p className="font-medium">That didn’t send. Please try again, or email me directly.</p>
                      <ValidationError field="email" prefix="Email" errors={state.errors} />
                    </>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>

      </Container>
      </div>

      <div className="bg-gradient-to-b from-ink-raised to-ink">
        <Container className="flex flex-col gap-x-12 gap-y-3 pb-[clamp(2.5rem,2rem+2vw,4rem)] pt-[clamp(1.5rem,1rem+1.5vw,2.5rem)] lg:flex-row lg:items-center lg:justify-between">
          <button type="button" onClick={copy} className="tap flex flex-wrap items-center gap-x-3 gap-y-1 text-left text-[clamp(1.1875rem,0.8rem+1.6vw,2rem)] font-medium tracking-[-0.035em]">
            {contact.email}
            <span aria-live="polite" className="rounded-full border border-cream/35 px-3 py-1 text-small font-medium leading-none tracking-normal">
              {copied ? 'Copied' : 'Copy'}
            </span>
          </button>
          <ul className="flex flex-wrap gap-x-7">
            {contact.links.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="tap hover-host inline-flex items-center gap-1.5 text-lead font-medium "
                >
                  <Roll>{l.label}</Roll>
                  {l.href.startsWith('http') && <Fly />}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </section>
  );
};

export default ContactSection;
