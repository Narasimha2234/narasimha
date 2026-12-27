import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Container } from '@/components/primitives/Container';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { projects, skills } from '@/content/portfolio';
import { useBox } from '@/hooks/use-box';
import { ease, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Skills as an exploded view: an app comes apart into five layers while the page
 * scrolls, and every skill is listed beside the layer it belongs to. Nothing is
 * hidden. Pointing at a layer (or scrolling past it on a phone) picks it out.
 */

/** Plate proportions before it is laid flat. */
const W = 230;
const H = 400;
const TILT = 62;
const THICK = 9;
/** Size of the tilted plate on screen, at scale 1. */
const FLAT_W = (W + H) * Math.SQRT1_2;
const FLAT_H = FLAT_W * Math.cos((TILT * Math.PI) / 180);

const cream = 'hsl(var(--cream))';
const ember = 'hsl(var(--ember))';
const ink = 'hsl(var(--ink))';

const Drawing = ({ children }: { children: ReactNode }) => (
  <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full" fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

const plates: { face: string; side: string; art: ReactNode }[] = [
  {
    face: '#F5EBDD',
    side: '#8f867b',
    art: <img src={(projects.find((p) => p.kind === 'mobile') ?? projects[0]).phones[0]?.src} alt="" className="h-full w-full object-cover object-top" />,
  },
  {
    face: '#3a3531',
    side: '#1f1c1a',
    art: (
      <Drawing>
        <g stroke={cream} strokeOpacity="0.75">
          <rect x="24" y="28" width="118" height="22" rx="8" />
          <circle cx="188" cy="39" r="14" />
          <rect x="24" y="76" width="182" height="118" rx="16" />
          <path d="M24 164l46-38 38 30 30-22 68 48" />
          <rect x="24" y="298" width="182" height="34" rx="12" />
          <rect x="24" y="346" width="182" height="34" rx="12" />
        </g>
        <rect x="24" y="214" width="84" height="64" rx="14" fill={ember} />
        <rect x="122" y="214" width="84" height="64" rx="14" stroke={cream} strokeOpacity="0.75" />
      </Drawing>
    ),
  },
  {
    face: '#F5EBDD',
    side: '#8f867b',
    art: (
      <Drawing>
        <path d="M50 50v84q0 16 16 16h98q16 0 16 16v66M180 50v52q0 16-16 16M50 232v-40q0-16 16-16M50 232v72q0 16 16 16h48M180 232v88q0 16-16 16h-50" stroke={ink} />
        {[[50, 50], [180, 50], [50, 232], [180, 232]].map(([x, y]) => (
          <circle key={`${x}${y}`} cx={x} cy={y} r="19" fill="#F5EBDD" stroke={ink} />
        ))}
        <circle cx="115" cy="328" r="33" fill={ember} />
        <circle cx="115" cy="150" r="9" fill={ink} />
      </Drawing>
    ),
  },
  {
    face: '#3a3531',
    side: '#1f1c1a',
    art: (
      <Drawing>
        <g stroke={cream} strokeOpacity="0.75">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={`M${63 + i * 26} 40v34M${63 + i * 26} 198v34M20 ${84 + i * 26}h34M176 ${84 + i * 26}h34`} />
          ))}
          <rect x="54" y="74" width="122" height="124" rx="14" fill="#2a2623" />
          {[0, 1, 2].map((i) => (
            <g key={i}>
              <rect x="24" y={258 + i * 42} width="182" height="30" rx="9" />
              <path d={`M40 ${273 + i * 42}h70`} />
            </g>
          ))}
        </g>
        <rect x="86" y="106" width="58" height="60" rx="8" fill={ember} />
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="188" cy={273 + i * 42} r="5" fill={ember} />
        ))}
      </Drawing>
    ),
  },
  {
    face: '#FF5A36',
    side: '#9c2f16',
    art: (
      <Drawing>
        <path d="M115 300V110M52 172l63-66 63 66" stroke={ink} strokeWidth="20" />
        <path d="M46 346h138" stroke={ink} strokeWidth="20" />
      </Drawing>
    ),
  },
];

const Plate = ({
  i,
  open,
  stage,
  scale,
  active,
  safe,
}: {
  i: number;
  open: MotionValue<number>;
  stage: { w: number; h: number };
  scale: number;
  active: number | null;
  safe: boolean;
}) => {
  const n = plates.length;
  const centre = stage.h / 2;
  // On large screens each plate lines up with its row; on small ones the stack fills the stage.
  const spread = scale < 0.8 ? (stage.h - FLAT_H * scale - 44) / (n - 1) : stage.h / n;
  const packed = (i - (n - 1) / 2) * (THICK + 3) * scale;
  const y = useTransform(open, (v) => centre + packed + ((i - (n - 1) / 2) * spread - packed) * v);
  const { face, side, art } = plates[i];
  const dim = active !== null && active !== i;
  const lie = `translate(-50%, -50%) scale(${scale}) rotateX(${TILT}deg) rotateZ(-45deg)`;

  return (
    <motion.div style={{ y, zIndex: n - i }} className="absolute left-1/2 top-0">
      <motion.div
        initial={false}
        animate={{ x: active === i ? 46 * scale : 0, filter: dim ? 'brightness(0.42)' : 'brightness(1)' }}
        transition={{ duration: safe ? 0.5 : 0, ease: ease.expo }}
      >
        {/* thickness: the same outline repeated just below the face */}
        {Array.from({ length: THICK }, (_, k) => (
          <span
            key={k}
            className="absolute rounded-[30px]"
            style={{ width: W, height: H, top: (THICK - k) * scale, transform: lie, background: side }}
          />
        ))}
        <span className="absolute overflow-hidden rounded-[30px]" style={{ width: W, height: H, transform: lie, background: face }}>
          {art}
        </span>
      </motion.div>
    </motion.div>
  );
};

const SkillsSection = () => {
  const safe = useMotionSafe();
  const body = useRef<HTMLDivElement>(null);
  const rows = useRef<(HTMLLIElement | null)[]>([]);
  const [stageRef, stage] = useBox<HTMLDivElement>();
  const [hovered, setHovered] = useState<number | null>(null);
  const [passing, setPassing] = useState<number | null>(null);
  const { scrollYProgress } = useScroll({ target: body, offset: ['start 88%', 'start 22%'] });
  const open = useTransform(scrollYProgress, (v) => (safe ? v * v * (3 - 2 * v) : 1));
  const lines = useTransform(open, [0.7, 1], [0, 1]);

  // Small screens: the row crossing the middle of the space under the stack is the active one.
  useEffect(() => {
    const small = window.matchMedia('(max-width: 1023px) and (min-height: 560px)');
    const update = () => {
      if (!small.matches) return setPassing(null);
      const line = window.innerHeight * 0.68;
      const at = rows.current.findIndex((r) => {
        const b = r?.getBoundingClientRect();
        return b && b.top <= line && b.bottom > line;
      });
      setPassing(at < 0 ? null : at);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const active = hovered ?? passing;
  const scale = Math.min(1, (stage.w * 0.94) / FLAT_W, stage.h < 480 ? stage.h / 520 : 1);

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line bg-ink-raised">
      <Container className="py-[clamp(4rem,3rem+4vw,7.5rem)]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <h2 id="skills-title" className="text-display">
            <MaskedWords text="What I work with" />
          </h2>
          <p className="max-w-[34ch] text-lead text-cream-soft lg:pb-2">Every layer of an app, from the screen you touch to the store it ships from.</p>
        </div>

        <div ref={body} className="mt-6 lg:mt-[clamp(3.5rem,2rem+4vw,6rem)] lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div
            ref={stageRef}
            aria-hidden="true"
            className="stack-stage z-10 -mx-[var(--gutter)] h-[min(46svh,24rem)] bg-ink-raised lg:z-auto lg:mx-0 lg:h-full lg:bg-transparent"
          >
            {stage.w > 0 && plates.map((_, i) => <Plate key={i} i={i} open={open} stage={stage} scale={scale} active={active} safe={safe} />)}
          </div>

          <ol onPointerLeave={() => setHovered(null)}>
            {skills.map((g, i) => (
              <li
                key={g.title}
                ref={(el) => {
                  rows.current[i] = el;
                }}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(i)}
                className="relative flex flex-col justify-center gap-2 border-b border-line py-7 last:border-0 lg:grid lg:min-h-[8.75rem] lg:grid-cols-[9.5rem_1fr] lg:items-center lg:gap-6 lg:border-0 lg:py-4 lg:pl-8"
              >
                {/* leader line from the plate's corner to its row */}
                <motion.span
                  aria-hidden="true"
                  style={{ scaleX: lines, width: `calc(${Math.max(0, stage.w / 2 - (FLAT_W * scale) / 2 + 4)}px + 1.25rem)` }}
                  className={cn('absolute right-[calc(100%-1.25rem)] top-1/2 hidden h-px origin-left transition-colors duration-ui lg:block', active === i ? 'z-0 bg-ember' : 'bg-cream/35')}
                />
                <h3 className={cn('text-h3 font-medium transition-colors duration-ui', active === i ? 'text-ember' : 'text-cream-soft')}>{g.title}</h3>
                <ul className="flex flex-wrap gap-x-[0.85em] gap-y-0.5 text-[clamp(1.375rem,1rem+1.15vw,2rem)] font-medium leading-[1.3] tracking-[-0.035em]">
                  {g.tools.map((t) => (
                    <li key={t} className="whitespace-nowrap">
                      {t}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
};

export default SkillsSection;
