import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Container } from '@/components/primitives/Container';
import { Section } from '@/components/primitives/Section';
import { duration, ease } from '@/lib/motion';

/** Development-only reference for the design tokens. Not included in production builds. */

const colours = [
  { name: 'Charcoal', token: 'ink', hex: '#121212', cls: 'bg-ink', note: 'canvas, ~80%' },
  { name: 'Raised', token: 'ink-raised', hex: '#191919', cls: 'bg-ink-raised', note: 'secondary background' },
  { name: 'Surface', token: 'ink-surface', hex: '#222222', cls: 'bg-ink-surface', note: 'elevated surface' },
  { name: 'Line', token: 'line', hex: '#303030', cls: 'bg-line', note: 'borders' },
  { name: 'Cream', token: 'cream', hex: '#F5EBDD', cls: 'bg-cream', note: 'text and primary action, ~15%' },
  { name: 'Cream soft', token: 'cream-soft', hex: '#B5ADA3', cls: 'bg-cream-soft', note: 'secondary text' },
  { name: 'Cream muted', token: 'cream-muted', hex: '#918980', cls: 'bg-cream-muted', note: 'muted text' },
  { name: 'Ember', token: 'ember', hex: '#FF5A36', cls: 'bg-ember', note: 'accent, ~5%' },
  { name: 'Ember hover', token: 'ember-hover', hex: '#FF795C', cls: 'bg-ember-hover', note: 'accent hover' },
];

const Label = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-10 font-mono text-mono text-cream-muted">{children}</h2>
);

const DesignSystem = () => {
  const [run, setRun] = useState(0);
  const timings = [
    { name: 'micro', ms: duration.micro, ease: ease.out },
    { name: 'ui', ms: duration.ui, ease: ease.out },
    { name: 'reveal', ms: duration.reveal, ease: ease.expo },
    { name: 'signature', ms: duration.signature, ease: ease.inOut },
  ];

  return (
    <main id="main" className="min-h-screen bg-background">
      <Container className="pt-16">
        <p className="font-mono text-mono text-cream-muted">Design tokens · development only</p>
        <h1 className="mt-4 text-h1">Direction A: Viewport</h1>
      </Container>

      <Section className="!pb-0">
        <Container>
          <Label>Colour</Label>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 xl:grid-cols-9">
            {colours.map((c) => (
              <div key={c.token}>
                <div className={`${c.cls} h-24 rounded-md border border-line`} />
                <p className="mt-3 text-small">{c.name}</p>
                <p className="font-mono text-mono text-cream-muted">{c.hex}</p>
                <p className="text-small text-cream-muted">{c.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Label>Type: Geist and Geist Mono</Label>
          <p className="text-display">Mobile. Web.</p>
          <p className="mt-10 text-h1">Heading one sets the page</p>
          <p className="mt-8 text-h2">Heading two opens a section</p>
          <p className="mt-8 text-h3">Heading three names a project</p>
          <p className="mt-8 max-w-measure text-lead text-cream-soft">
            Lead text introduces a section in one or two plain sentences. It stays calm so the
            display type leads.
          </p>
          <p className="mt-6 max-w-measure text-cream-soft">
            Body copy is set at 16px with a comfortable measure. Secondary text uses the soft cream
            and keeps at least 7:1 contrast on charcoal.
          </p>
          <p className="mt-6 font-mono text-mono text-cream-muted">React Native · TypeScript · Firebase</p>
        </Container>
      </Section>

      <Section>
        <Container>
          <Label>Buttons: one cream primary per view, orange is rare</Label>
          <div className="flex flex-wrap items-center gap-4">
            <Button size="lg">See my work <ArrowUpRight /></Button>
            <Button size="lg" variant="outline">Download resume</Button>
            <Button size="lg" variant="accent">Start a project</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Inline link</Button>
            <Button disabled>Disabled</Button>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Label>Surfaces and lighting</Label>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-lg border border-line bg-ink-raised p-8 text-small text-cream-soft">Raised, hairline border</div>
            <div className="rounded-lg bg-ink-surface p-8 text-small text-cream-soft">Surface, no border</div>
            <div className="relative overflow-hidden rounded-lg border border-line bg-ink-raised p-8 text-small text-cream-soft">
              <div className="pointer-events-none absolute inset-x-0 top-0 h-40" style={{ background: 'var(--glow-ember)' }} />
              <span className="relative">Ember light, used at a few moments only</span>
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Label>Motion tokens</Label>
          <Button variant="outline" size="sm" onClick={() => setRun((n) => n + 1)}>Replay</Button>
          <div className="mt-8 space-y-6">
            {timings.map((t) => (
              <div key={t.name} className="grid grid-cols-[8rem_1fr] items-center gap-6">
                <p className="font-mono text-mono text-cream-soft">{t.name} · {Math.round(t.ms * 1000)}ms</p>
                <div className="h-px bg-line">
                  <motion.div
                    key={`${t.name}-${run}`}
                    className="-mt-1.5 h-3 w-3 rounded-full bg-ember"
                    initial={{ x: 0 }}
                    animate={{ x: 'min(60vw, 640px)' }}
                    transition={{ duration: t.ms * 3, ease: t.ease }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  );
};

export default DesignSystem;
