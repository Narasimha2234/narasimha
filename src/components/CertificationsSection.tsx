import { memo, useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useMotionValue, useTransform } from 'framer-motion';
import '@fontsource/pinyon-script/latin-400.css';
import { Container } from '@/components/primitives/Container';
import { Fly } from '@/components/primitives/Hover';
import { MaskedWords } from '@/components/primitives/MaskedWords';
import { certifications, type Certificate } from '@/content/portfolio';
import { ease, spring, useMotionSafe } from '@/lib/motion';
import { cn } from '@/lib/utils';

/**
 * Certificates as a pile of printed sheets. The list names them all; choosing one
 * draws its sheet out of the pile, lays it on top and stamps the seal. The top
 * sheet can also be swiped away to the back.
 */
const W = 1000;
const H = 707;

/** Engraved band: interlaced waves along each edge, as on banknotes and diplomas. */
const band = (() => {
  const inset = 46;
  const amp = 15;
  const side = (len: number, waves: number, at: (t: number, off: number) => string) =>
    [0, 1, 2, 3, 4, 5]
      .map((k) => {
        const steps = waves * 12;
        return Array.from({ length: steps + 1 }, (_, i) => {
          const t = i / steps;
          return `${i ? 'L' : 'M'}${at(inset + t * (len - inset * 2), Math.sin(t * waves * Math.PI * 2 + (k * Math.PI) / 3) * amp)}`;
        }).join('');
      })
      .join('');
  const f = (n: number) => n.toFixed(1);
  return (
    side(W, 26, (t, o) => `${f(t)} ${f(inset + o)}`) +
    side(W, 26, (t, o) => `${f(t)} ${f(H - inset + o)}`) +
    side(H, 18, (t, o) => `${f(inset + o)} ${f(t)}`) +
    side(H, 18, (t, o) => `${f(W - inset + o)} ${f(t)}`)
  );
})();

/** Spirograph rosette. */
const rosette = (r: number, depth: number, petals: number, turns: number) =>
  Array.from({ length: turns }, (_, k) =>
    Array.from({ length: 181 }, (_, i) => {
      const a = (i / 180) * Math.PI * 2;
      const q = r + depth * Math.cos(petals * a + (k * Math.PI * 2) / turns);
      return `${i ? 'L' : 'M'}${(q * Math.cos(a)).toFixed(1)} ${(q * Math.sin(a)).toFixed(1)}`;
    }).join('')
  ).join('');

const cornerMark = rosette(20, 9, 8, 3);
const watermark = rosette(150, 70, 12, 6);
const sealLines = rosette(37, 9, 14, 4);
const sealEdge =
  Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const r = i % 2 ? 66 : 73;
    return `${i ? 'L' : 'M'}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }).join('') + 'Z';

const inks = ['#b83413', '#2c2825', '#7a5320'];

const Sheet = memo(({ c, tone, front, safe }: { c: Certificate; tone: string; front: boolean; safe: boolean }) =>
  c.image ? (
    <img src={c.image} alt="" draggable={false} className="h-full w-full bg-[#fffdf8] object-contain" />
  ) : (
    <span className="relative block h-full w-full bg-[#fffdf8] text-center text-ink [container-type:inline-size]">
      <svg viewBox={`0 0 ${W} ${H}`} fill="none" className="absolute inset-0 h-full w-full" style={{ color: tone }}>
        <path d={watermark} transform={`translate(${W / 2} ${H / 2})`} stroke="currentColor" strokeWidth="1" opacity="0.13" />
        <path d={band} stroke="currentColor" strokeWidth="1.3" opacity="0.8" />
        <rect x="24" y="24" width={W - 48} height={H - 48} stroke="currentColor" strokeWidth="3" />
        <rect x="70" y="70" width={W - 140} height={H - 140} stroke="currentColor" strokeWidth="1.5" />
        {[[46, 46], [W - 46, 46], [46, H - 46], [W - 46, H - 46]].map(([x, y]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
            <rect x="-33" y="-33" width="66" height="66" fill="#fffdf8" stroke="currentColor" strokeWidth="2.5" />
            <path d={cornerMark} stroke="currentColor" strokeWidth="1.4" />
          </g>
        ))}
        <path d="M150 588h210M640 588h210" stroke="#121212" strokeWidth="1.5" />
      </svg>

      <span className="absolute inset-x-[11%] top-[14.5%] block text-[4.7cqw] font-semibold leading-none tracking-[-0.03em]">Certificate of Completion</span>
      <span className="absolute inset-x-[11%] top-[25.5%] block text-[2.1cqw] leading-none">This is to certify that</span>
      <span className="absolute inset-x-[9%] top-[30.5%] block whitespace-nowrap text-[8.8cqw] leading-[1.25] tracking-normal [font-family:'Pinyon_Script',cursive]" style={{ color: tone }}>
        Narasimha Odugu
      </span>
      <span className="absolute inset-x-[11%] top-[50%] block text-[2.1cqw] leading-none">has successfully completed</span>
      <span className="absolute inset-x-[11%] top-[55.5%] block text-[3.7cqw] font-semibold leading-tight tracking-[-0.03em]">{c.name}</span>
      <span className="absolute left-[15%] top-[78%] block w-[21%] text-[2.1cqw] font-medium leading-none">{c.issuer}</span>
      <span className="absolute left-[15%] top-[84.6%] block w-[21%] text-[1.7cqw] leading-none">Issued by</span>
      <span className="absolute right-[15%] top-[78%] block w-[21%] text-[2.1cqw] font-medium leading-none">{c.year}</span>
      <span className="absolute right-[15%] top-[84.6%] block w-[21%] text-[1.7cqw] leading-none">Year</span>

      {/* seal and ribbon; stamped whenever the sheet reaches the top */}
      <motion.span
        className="absolute left-1/2 top-[66.5%] -ml-[8.5%] block w-[17%]"
        initial={false}
        animate={front ? { scale: safe ? [1.7, 1] : 1, rotate: safe ? [-24, 0] : 0, opacity: safe ? [0, 1] : 1 } : { scale: 1, rotate: 0, opacity: 1 }}
        transition={safe && front ? { duration: 0.42, delay: 0.62, ease: ease.expo } : { duration: 0 }}
      >
        <svg viewBox="-85 -78 170 192" className="block w-full">
          <path d="M-34 40L-52 108l25-9 17 14 12-62zM34 40l18 68-25-9-17 14-12-62z" fill="#8f2a10" />
          <path d={sealEdge} fill="#FF5A36" />
          <circle r="57" fill="none" stroke="#7d220b" strokeWidth="1.8" />
          <path d={sealLines} fill="none" stroke="#7d220b" strokeWidth="1.2" />
          <path d="M-14 1l10 10 19-22" fill="none" stroke="#121212" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </motion.span>
    </span>
  )
);

/** How the pile last changed: a sheet picked from the list, or the top one swiped away. */
type Moved = 'pick' | 'swipe' | null;

/** How a sheet lies, by how far down the pile it is. */
const lay = [
  { rotate: -1.5, x: '0%', y: '3%' },
  { rotate: 5, x: '3%', y: '-3%' },
  { rotate: -6.5, x: '-3%', y: '-5%' },
];

/**
 * One sheet in the pile. The top one follows a finger or the mouse; let go far or
 * fast enough and it slides off, slips under the others and the next is on top.
 */
type PageProps = { c: Certificate; tone: string; depth: number; seen: boolean; moved: Moved; onPick: () => void; onNext: () => void; swipe: React.MutableRefObject<(dir: number) => void> };

const Page = ({ c, tone, depth, seen, moved, onPick, onNext, swipe }: PageProps) => {
  const safe = useMotionSafe();
  const el = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-600, 600], [-9, 9]);
  const busy = useRef(false);
  const top = depth === 0;
  const z = certifications.length - depth;
  const rest = lay[Math.min(depth, lay.length - 1)];
  const pulled = safe && moved === 'pick' && top;

  const leave = async (dir: number) => {
    if (busy.current) return;
    busy.current = true;
    if (safe) await animate(x, dir * el.current!.offsetWidth * 0.92, { duration: 0.3, ease: ease.out });
    onNext();
    if (safe) await animate(x, 0, { duration: 0.6, ease: ease.inOut });
    else x.set(0);
    busy.current = false;
  };
  // The pile's trackpad swipes go to whichever sheet is on top.
  useEffect(() => {
    if (top) swipe.current = leave;
  });

  return (
    <motion.div
      ref={el}
      data-top={top}
      drag={top ? 'x' : false}
      dragDirectionLock
      dragMomentum={false}
      onDragEnd={(_, { offset, velocity }) => {
        const far = Math.abs(offset.x) > el.current!.offsetWidth * 0.2;
        const fast = Math.abs(velocity.x) > 350 && offset.x * velocity.x > 0;
        if (far || fast) leave(Math.sign(offset.x));
        else animate(x, 0, spring.soft);
      }}
      onClick={() => !top && onPick()}
      style={{ x, rotate }}
      initial={false}
      animate={{ zIndex: z }}
      transition={{ duration: 0, delay: safe && moved === 'pick' ? 0.36 : 0 }}
      className={cn('absolute inset-0 select-none', top ? 'cursor-grab touch-pan-y active:cursor-grabbing' : 'cursor-pointer')}
    >
      <motion.div
        initial={false}
        animate={
          safe && !seen
            ? { rotate: 0, x: '0%', y: '12%' }
            : { rotate: pulled ? [null, 7, rest.rotate] : rest.rotate, x: pulled ? [null, '46%', rest.x] : rest.x, y: rest.y }
        }
        transition={safe ? { duration: 0.75, ease: ease.inOut } : { duration: 0 }}
        className="absolute inset-0 overflow-hidden rounded-[3px] will-change-transform shadow-[0_1px_2px_rgb(60_35_15/0.3),0_18px_40px_-16px_rgb(60_35_15/0.45)]"
      >
        <Sheet c={c} tone={tone} front={seen && top} safe={safe} />
      </motion.div>
    </motion.div>
  );
};

const CertificationsSection = () => {
  const pile = useRef<HTMLDivElement>(null);
  const seen = useInView(pile, { once: true, margin: '0px 0px -25% 0px' });
  const [order, setOrder] = useState(() => certifications.map((_, i) => i));
  const [moved, setMoved] = useState<Moved>(null);
  const swipe = useRef<(dir: number) => void>(() => {});

  // Two fingers sideways on a trackpad: one sheet per swipe, however long it coasts.
  useEffect(() => {
    const node = pile.current;
    if (!node) return;
    let last = -1000;
    const wheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      const fresh = e.timeStamp - last > 180;
      last = e.timeStamp;
      if (fresh) swipe.current(e.deltaX > 0 ? -1 : 1);
    };
    node.addEventListener('wheel', wheel, { passive: false });
    return () => node.removeEventListener('wheel', wheel);
  }, []);

  const next = () => {
    setMoved('swipe');
    setOrder(([first, ...others]) => [...others, first]);
  };

  const pick = (i: number) => {
    if (order[0] === i) return;
    setMoved('pick');
    setOrder((o) => [i, ...o.filter((k) => k !== i)]);
  };

  return (
    <section id="certifications" aria-labelledby="certifications-title" className="overflow-x-clip bg-cream text-ink">
      <Container className="grid gap-x-16 gap-y-10 pb-[clamp(9rem,6rem+14vw,20rem)] pt-[clamp(4rem,3rem+4vw,8rem)] lg:grid-cols-12 lg:gap-y-6">
        <h2 id="certifications-title" className="text-display lg:col-span-12">
          <MaskedWords text="Certifications" />
        </h2>

        <div className="px-[3%] py-[5%] lg:order-last lg:col-span-7">
          <div ref={pile} aria-hidden="true" className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
            {certifications.map((c, i) => (
              <Page key={c.name} c={c} tone={inks[i % inks.length]} depth={order.indexOf(i)} seen={seen} moved={moved} onPick={() => pick(i)} onNext={next} swipe={swipe} />
            ))}
          </div>
        </div>

        <ul className="border-t border-ink/20 lg:col-span-5 lg:self-center">
          {certifications.map((c, i) => {
            const on = order[0] === i;
            return (
              <li key={c.name} className="flex items-center justify-between gap-4 border-b border-ink/20">
                <button type="button" aria-pressed={on} onClick={() => pick(i)} className="min-w-0 flex-1 py-4 text-left">
                  <span className={cn('flex items-center text-h3 font-medium leading-tight tracking-[-0.03em] transition-opacity duration-ui', !on && 'opacity-70 hover:opacity-100')}>
                    <span aria-hidden="true" className={cn('h-2.5 shrink-0 rounded-full bg-ember transition-[width,margin] duration-ui ease-out', on ? 'mr-3 w-2.5' : 'w-0')} />
                    {c.name}
                  </span>
                  <span className="mt-1 block text-small text-ink/75">
                    {c.issuer}, {c.year}
                  </span>
                </button>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="tap hover-host inline-flex shrink-0 items-center gap-1.5 text-small font-medium underline underline-offset-[0.35em]">
                    View
                    <span className="sr-only"> the {c.name} certificate</span>
                    <Fly />
                  </a>
                )}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
};

export default CertificationsSection;
