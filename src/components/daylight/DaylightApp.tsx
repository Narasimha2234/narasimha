import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionTemplate, useMotionValueEvent, useTransform, type MotionValue } from 'framer-motion';
import { Phone } from '@/components/devices/Devices';
import { ease, useMotionSafe } from '@/lib/motion';
import { clock, greeting, type Day, type Look } from './daylight';

/**
 * A sky that follows the hour. It shows the visitor's own time until they drag the
 * timeline; touching or scrolling past anything else leaves it alone. Everything is
 * driven by one motion value, so nothing re-renders while it moves. Units are cqw: the phone's screen is 100 wide.
 */
const HOURS = [0, 4.5, 6, 8, 12.5, 16, 18, 19.2, 20.5, 24];
const TOP = ['#050914', '#0a1130', '#2a3a78', '#3577c4', '#1f6fd0', '#2f74c8', '#2b2f6e', '#151a45', '#080d24', '#050914'];
const MID = ['#0b1430', '#232a5c', '#b0648a', '#8fc0ea', '#5fa8ec', '#88b6e2', '#d3525f', '#6b2f63', '#18204a', '#0b1430'];
const LOW = ['#1a2550', '#59406f', '#ffab73', '#ffe3bd', '#cfe8fb', '#ffe0b0', '#ff8a3d', '#e0563f', '#3a2c5c', '#1a2550'];
const SUN = ['#ff5a36', '#ff5a36', '#ff7a4a', '#ffe9b8', '#fffaf0', '#ffe9b8', '#ff6a3a', '#ff5a36', '#ff5a36', '#ff5a36'];

const HILL_HOURS = [0, 4.5, 6.2, 9, 15.5, 18.2, 20.5, 24];
const HILLS = [
  { d: 'M0 24 C 14 8 24 6 36 18 C 46 27 54 10 68 6 C 82 2 90 14 100 10 V 100 H 0 Z', top: 113, c: ['#1d2650', '#34305e', '#a0607c', '#8db4cf', '#8db4cf', '#a4435a', '#2a2750', '#1d2650'] },
  { d: 'M0 14 C 16 20 26 4 42 8 C 58 12 64 26 80 20 C 90 16 95 10 100 12 V 100 H 0 Z', top: 122, c: ['#161d42', '#262450', '#74486d', '#5f91a8', '#5f91a8', '#742f4c', '#1f1d42', '#161d42'] },
  { d: 'M0 22 C 12 12 24 14 36 20 C 52 28 66 8 82 6 C 92 5 96 10 100 14 V 100 H 0 Z', top: 131, c: ['#0f1530', '#1a1a3c', '#4a3253', '#3a6c7c', '#3a6c7c', '#4a213c', '#151530', '#0f1530'] },
  { d: 'M0 22 C 34 22 58 4 100 0 V 110 H 0 Z', top: 140, c: ['#080b18', '#100f22', '#231a2e', '#173a44', '#173a44', '#201322', '#0c0c1c', '#080b18'] },
];

/** Fixed scatter, so the sky is the same one every night. */
const STARS = Array.from({ length: 160 }, (_, i) => {
  const r = (n: number) => {
    const s = Math.sin((i + 1) * n) * 43758.5453;
    return s - Math.floor(s);
  };
  return { x: r(12.9898) * 100, y: r(78.233) * 125, r: 0.18 + r(37.719) ** 4 * 0.75 };
});

/** Where a body stands on its arc: up on the left, down on the right. */
const useArc = (hour: MotionValue<number>, rise: number, length: number) => {
  const f = useTransform(hour, (h) => Math.min(1.15, ((h - rise + 24 + 1.5) % 24) / length - 1.5 / length));
  const x = useTransform(f, (n) => `${14 + n * 72}cqw`);
  const y = useTransform(f, (n) => `${132 - Math.sin(Math.PI * n) * 45}cqw`);
  return { x, y };
};

const Hill = ({ i, hour, shown, delay, safe }: { i: number; hour: MotionValue<number>; shown: boolean; delay: number; safe: boolean }) => {
  const { d, top, c } = HILLS[i];
  const fill = useTransform(hour, HILL_HOURS, c);
  return (
    <motion.svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      initial={safe ? { y: '70cqw' } : false}
      animate={{ y: shown ? 0 : '40cqw' }}
      transition={{ duration: safe ? 1.1 : 0, ease: ease.expo, delay }}
      className="absolute -left-0.5 h-[104cqw] w-[calc(100%+4px)]"
      style={{ top: `${top}cqw` }}
    >
      <motion.path d={d} style={{ fill }} />
    </motion.svg>
  );
};

const DaylightApp = ({ look, day, at }: { look: Look; day: Day; at: (line: number) => number }) => {
  const safe = useMotionSafe();
  const { hour } = day;
  const [hello, setHello] = useState(() => greeting(hour.get()));
  const [touched, setTouched] = useState(false);
  const [built, setBuilt] = useState(!safe);
  const slider = useRef<HTMLInputElement>(null);
  const drag = useRef<{ x: number; y: number; hour: number; on: boolean } | null>(null);

  const top = useTransform(hour, HOURS, TOP);
  const mid = useTransform(hour, HOURS, MID);
  const low = useTransform(hour, HOURS, LOW);
  const sky = useMotionTemplate`linear-gradient(180deg, ${top} 0%, ${mid} 36%, ${low} 62%)`;
  const spill = useMotionTemplate`radial-gradient(closest-side, ${low}, transparent)`;
  const sunColor = useTransform(hour, HOURS, SUN);
  const halo = useMotionTemplate`radial-gradient(closest-side, ${sunColor}, transparent)`;
  const stars = useTransform(hour, [0, 4.4, 5.8, 18.6, 20.4, 24], [1, 1, 0, 0, 1, 1]);
  const sunlight = useTransform(hour, [0, 4.2, 5, 19.4, 20.4, 24], [0, 0, 1, 1, 0, 0]);
  const sun = useArc(hour, 5.4, 13.6);
  const moon = useArc(hour, 19.3, 10);
  const time = useTransform(hour, clock);
  const knob = useTransform(hour, (h) => `${(h / 24) * 100}%`);

  useMotionValueEvent(hour, 'change', (h) => {
    setHello(greeting(h));
    if (slider.current) {
      slider.current.value = String(h);
      slider.current.setAttribute('aria-valuetext', clock(h));
    }
  });

  const [first, second] = hello.split(' ');
  const appear = (line: number, duration = 0.8) => ({ duration: safe ? duration : 0, ease: ease.expo, delay: safe && !built ? at(line) : 0 });

  return (
    <div className="relative">
      {/* light from the sky, falling on the page behind the phone */}
      <motion.div initial={safe ? { opacity: 0 } : false} animate={{ opacity: 0.42 }} transition={appear(4, 1.8)} aria-hidden="true" className="pointer-events-none absolute -inset-x-[55%] -inset-y-[12%]">
        <motion.div style={{ background: spill }} className="h-full w-full" />
      </motion.div>

      <Phone>
        <div role="group" aria-label="Daylight, the app this code makes" className="absolute inset-0 select-none overflow-hidden bg-[#0b0d16] text-white [container-type:inline-size]">
          <motion.div initial={safe ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={appear(4, 1.2)} className="absolute inset-0">
            <motion.div style={{ background: sky }} className="absolute inset-0" />
            <motion.svg aria-hidden="true" viewBox="0 0 100 130" style={{ opacity: stars }} className="absolute inset-x-0 top-0 h-[130cqw] w-full" fill="#fff">
              {STARS.map((s, i) => (
                <circle key={i} cx={s.x} cy={s.y} r={s.r} className="transition-opacity duration-reveal" opacity={i < look.stars ? 0.45 + (i % 5) * 0.13 : 0} />
              ))}
            </motion.svg>
          </motion.div>

          <motion.div aria-hidden="true" initial={safe ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={appear(6)} className="absolute inset-0">
            <motion.div style={moon} className="absolute left-0 top-0">
              <span className="absolute -left-[26cqw] -top-[26cqw] h-[52cqw] w-[52cqw] rounded-full bg-[radial-gradient(closest-side,rgb(214_224_255/0.28),transparent)]" />
              <span className="absolute -left-[8cqw] -top-[8cqw] h-[16cqw] w-[16cqw] rounded-full bg-[radial-gradient(circle_at_35%_35%,#fdfcff_30%,#c9d2ee)]" />
            </motion.div>
            <motion.div style={{ ...sun, opacity: sunlight }} className="absolute left-0 top-0">
              <motion.span
                initial={false}
                animate={{ scale: look.glow === 'wide' ? 1.75 : 1, opacity: look.glow === 'wide' ? 0.8 : 0.6 }}
                transition={{ duration: safe ? 0.9 : 0, ease: ease.expo }}
                style={{ background: halo }}
                className="absolute -left-[36cqw] -top-[36cqw] h-[72cqw] w-[72cqw] rounded-full"
              />
              <motion.span style={{ backgroundColor: sunColor }} className="absolute -left-[12cqw] -top-[12cqw] h-[24cqw] w-[24cqw] rounded-full" />
            </motion.div>
          </motion.div>

          <div aria-hidden="true">
            {HILLS.map((_, i) => (
              // The front hill always stands: it carries the slider.
              <Hill key={i} i={i} hour={hour} shown={i >= HILLS.length - look.layers} delay={safe && !built ? at(7) + i * 0.08 : 0} safe={safe} />
            ))}
          </div>

          <motion.div
            initial={safe ? { opacity: 0, y: '6cqw' } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={appear(5)}
            onAnimationComplete={() => setBuilt(true)}
            className="pointer-events-none absolute inset-x-[8cqw] top-[21cqw]"
          >
            <motion.p className="text-[6.4cqw] font-medium tabular-nums leading-none tracking-[-0.02em]">{time}</motion.p>
            <p className="mt-[3.5cqw] text-[17cqw] font-semibold leading-[0.95] tracking-[-0.06em]">
              <span className="relative block h-[2.1em]">
                <AnimatePresence initial={false}>
                  <motion.span
                    key={hello}
                    initial={safe ? { opacity: 0, y: '0.35em', filter: 'blur(6px)' } : false}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: '-0.35em', filter: 'blur(6px)' }}
                    transition={{ duration: safe ? 0.45 : 0, ease: ease.out }}
                    className="absolute left-0 top-0"
                  >
                    {first}
                    <br />
                    {second}
                  </motion.span>
                </AnimatePresence>
              </span>
            </p>
          </motion.div>

          <motion.div initial={safe ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={appear(8)} className="absolute inset-x-[8cqw] top-[162cqw]">
            <p aria-hidden="true" className={`text-center text-[max(11px,4.6cqw)] font-medium leading-none transition-opacity duration-reveal ${touched ? 'opacity-0' : 'opacity-90'}`}>
              Drag the timeline
            </p>
            <div className="relative mt-[4cqw] h-[14cqw]">
              <input
                ref={slider}
                type="range"
                min={0}
                max={23.99}
                step={0.25}
                defaultValue={hour.get()}
                aria-valuetext={clock(hour.get())}
                aria-label="Hour of the day"
                onChange={(e) => {
                  setTouched(true);
                  day.set(Number(e.target.value));
                }}
                className="peer pointer-events-none absolute inset-0 m-0 w-full opacity-0"
              />
              {/* Moves only on a clear sideways drag, so a thumb scrolling the page over it changes nothing. */}
              <div
                aria-hidden="true"
                data-timeline=""
                onPointerDown={(e) => {
                  drag.current = { x: e.clientX, y: e.clientY, hour: hour.get(), on: false };
                  e.currentTarget.setPointerCapture(e.pointerId);
                }}
                onPointerMove={(e) => {
                  const d = drag.current;
                  if (!d) return;
                  const dx = e.clientX - d.x;
                  if (!d.on) {
                    if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(e.clientY - d.y) * 1.5) return;
                    d.on = true;
                    d.x = e.clientX;
                    setTouched(true);
                    return;
                  }
                  day.set(d.hour + (dx / slider.current!.offsetWidth) * 24);
                }}
                onPointerUp={() => (drag.current = null)}
                onPointerCancel={() => (drag.current = null)}
                className="absolute -inset-x-[8cqw] -bottom-[5cqw] -top-[9cqw] z-10 cursor-ew-resize touch-pan-y"
              />
              <div aria-hidden="true" className="absolute inset-0 flex items-center justify-between rounded-[2cqw] peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-ember">
                {Array.from({ length: 25 }, (_, i) => (
                  <span key={i} className={`w-px bg-white ${i % 6 ? 'h-[4cqw] opacity-35' : 'h-[7cqw] opacity-80'}`} />
                ))}
                <motion.span style={{ left: knob }} className="absolute top-0 -ml-[0.9cqw] h-full w-[1.8cqw] rounded-full bg-ember" />
              </div>
            </div>
          </motion.div>

          <div aria-hidden="true" className="absolute left-1/2 top-[3.2cqw] h-[8cqw] w-[28cqw] -translate-x-1/2 rounded-full bg-black" />
        </div>
      </Phone>
    </div>
  );
};

export default DaylightApp;
