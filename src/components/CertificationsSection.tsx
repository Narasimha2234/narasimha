import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { Fly } from '@/components/primitives/Hover';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { certifications } from '@/content/portfolio';
import { useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Certificates as passes in a phone wallet. Every name, issuer and year is always
 * on show; tapping a pass slides the ones in front of it down to uncover it.
 */
const EDGE = 88;
const FULL = 292;
const looks = ['bg-ink text-cream', 'bg-ember text-ink', 'bg-[#3a3531] text-cream'];

const CertificationsSection = () => {
  const safe = useMotionSafe();
  const wallet = useRef<HTMLOListElement>(null);
  const seen = useInView(wallet, { once: true, margin: '0px 0px -25% 0px' });
  const [open, setOpen] = useState(0);
  const n = certifications.length;

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="bg-cream text-ink">
      <Container className="grid gap-x-12 gap-y-10 pb-[clamp(11rem,8rem+13vw,20rem)] pt-[clamp(4rem,3rem+4vw,8rem)] lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <h2 id="certifications-title" className="text-display">
            <MaskedWords text="Certifications" />
          </h2>
          <p className="mt-4 max-w-[28ch] text-lead text-ink/75 lg:mt-6">Kept in one wallet. Tap a pass to pull it out.</p>
        </div>

        <ol ref={wallet} className="relative lg:col-span-6 lg:ml-auto lg:w-full lg:max-w-[35rem]" style={{ height: EDGE * (n - 1) + FULL, clipPath: 'inset(-48px 0 0 0 round 0 0 24px 24px)' }}>
          {certifications.map((c, i) => {
            const isOpen = i === open;
            const y = i * EDGE + (i > open ? FULL - EDGE : 0);
            return (
              <motion.li
                key={c.name}
                initial={false}
                animate={{ y: safe && !seen ? 120 + i * 22 : y }}
                transition={safe ? { type: 'spring', stiffness: 170, damping: 24, delay: seen ? i * 0.03 : 0 } : { duration: 0 }}
                style={{ height: FULL, zIndex: i }}
                className={cn('absolute inset-x-0 top-0 overflow-hidden rounded-[24px] shadow-[0_-10px_30px_-12px_rgb(0_0_0/0.35)]', looks[i % looks.length])}
              >
                {/* the hero curve, engraved */}
                <svg aria-hidden="true" viewBox="0 0 560 292" preserveAspectRatio="xMaxYMax slice" fill="none" className="absolute inset-0 h-full w-full opacity-30">
                  {Array.from({ length: 11 }, (_, k) => (
                    <motion.path
                      key={k}
                      d={`M-20 ${292 + k * 13} C 170 ${286 + k * 13} 260 ${232 + k * 11} 350 ${186 + k * 10} C 440 ${146 + k * 9} 520 ${130 + k * 8} 590 ${122 + k * 8}`}
                      stroke="currentColor"
                      strokeWidth="1.4"
                      initial={false}
                      animate={{ pathLength: isOpen || !safe ? 1 : 0 }}
                      transition={{ duration: safe ? 0.9 : 0, delay: isOpen && safe ? k * 0.025 : 0, ease: [0.16, 1, 0.3, 1] }}
                    />
                  ))}
                </svg>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(i)}
                    className="group/pass relative flex w-full items-center justify-between gap-5 px-6 text-left md:px-7"
                    style={{ height: EDGE }}
                  >
                    <span className="transition-transform duration-ui ease-out group-hover/pass:-translate-y-0.5">
                      <span className="block text-h3 font-medium leading-tight tracking-[-0.03em]">{c.name}</span>
                      <span className="block text-small font-normal tracking-normal opacity-80">{c.issuer}</span>
                    </span>
                    <span className="text-h3 font-medium tabular-nums">{c.year}</span>
                  </button>
                </h3>
                <div className={cn('absolute inset-x-6 bottom-5 md:inset-x-7', !isOpen && 'invisible')}>
                  {c.url && (
                    <a href={c.url} target="_blank" rel="noopener noreferrer" className="tap hover-host inline-flex items-center gap-2 text-lead font-medium underline underline-offset-[0.35em] [--roll-to:currentColor]">
                      View certificate
                      <span className="sr-only"> for {c.name}</span>
                      <Fly />
                    </a>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
};

export default CertificationsSection;
