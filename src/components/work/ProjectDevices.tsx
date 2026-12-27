import { motion, useTransform, type MotionValue } from 'framer-motion';
import { BrowserBar, Phone } from '@/components/devices/Devices';
import { useBox } from '@/hooks/use-box';
import type { Project, Shot } from '@/content/portfolio';

/**
 * The three device performances. `v` runs 0 to 1 over the project's steps. On
 * large screens the whole device fits; on small ones it is big and runs off the
 * bottom edge, the way you see a phone in your hand.
 */
type Props = { p: Project; v: MotionValue<number>; desk: boolean; onPick: (i: number) => void };

const smooth = (n: number) => {
  const t = Math.min(1, Math.max(0, n));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const phoneSize = (box: { w: number; h: number }, desk: boolean) => (desk ? (Math.min(box.h, 820) * 390) / 844 : Math.min(box.w * 0.76, 340));

/** Phone, swiped once, widens into a browser. The page waits behind it at full size, so nothing stretches. */
export const MorphDevice = ({ p, v, desk }: Props) => {
  const [stage, box] = useBox<HTMLDivElement>();
  const bar = desk ? 36 : 32;
  const phoneW = phoneSize(box, desk);
  const phoneH = (phoneW * 844) / 390;
  const webW = desk ? Math.min(box.w, (box.h - bar) * 1.5) : box.w;
  const webH = desk ? webW / 1.5 + bar : webW * 1.22;

  const m = useTransform(v, (n) => smooth((n - 0.58) / 0.27));
  const width = useTransform(m, (t) => mix(phoneW, webW, t));
  const height = useTransform(m, (t) => mix(phoneH, webH, t));
  const borderRadius = useTransform(m, (t) => mix(phoneW * 0.145, 12, t));
  const padding = useTransform(m, (t) => mix(phoneW * 0.024, 0, t));
  const inner = useTransform(m, (t) => mix(phoneW * 0.126, 12, t));
  const phoneOpacity = useTransform(m, [0.01, 0.14], [1, 0]);
  const barY = useTransform(m, [0.08, 0.5], ['-100%', '0%']);
  const x1 = useTransform(v, (n) => `${-100 * smooth((n - 0.27) / 0.14)}%`);
  const x2 = useTransform(v, (n) => `${100 - 100 * smooth((n - 0.27) / 0.14)}%`);

  return (
    <div ref={stage} className="relative h-full">
      {box.w > 0 && (
        <motion.div
          style={{ width, height, borderRadius, padding, x: '-50%', y: desk ? '-50%' : 0, top: desk ? '50%' : 0 }}
          className="work-shadow absolute left-1/2 bg-[#0a0a0a]"
        >
          <motion.div style={{ borderRadius: inner }} className="relative h-full w-full overflow-hidden bg-ink-surface">
            <img
              src={p.web!.src}
              alt={p.web!.alt}
              className="absolute left-1/2 max-w-none -translate-x-1/2 object-cover object-left-top"
              style={{ width: webW, height: `calc(100% - ${bar}px)`, top: bar }}
            />
            <motion.div style={{ y: barY }} className="absolute inset-x-0 top-0">
              <BrowserBar url={p.url} />
            </motion.div>
            <motion.div style={{ opacity: phoneOpacity }} className="absolute inset-0 overflow-hidden">
              {p.phones.slice(0, 2).map((s, i) => (
                <motion.div key={s.src} style={{ x: i ? x2 : x1 }} className="absolute inset-0">
                  <img src={s.src} alt={s.alt} className="absolute left-1/2 top-0 max-w-none -translate-x-1/2" style={{ width: phoneW }} />
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

/** Holds on each screen, then moves to the next. */
const settle = (n: number, last: number) => {
  const t = Math.min(last, Math.max(0, n * (last + 1) - 0.5));
  const i = Math.floor(t);
  return i + smooth((t - i - 0.2) / 0.6);
};

const Slide = ({ shot, i, at, w, desk, onPick }: { shot: Shot; i: number; at: MotionValue<number>; w: number; desk: boolean; onPick: (i: number) => void }) => {
  const d = useTransform(at, (n) => i - n);
  const x = useTransform(d, (n) => n * w * 1.09);
  // The next screens stand a little lower, waiting; the last one drops away.
  const y = useTransform(d, (n) => (n > 0 ? n * w * 0.16 : -n * w * 0.05));
  const scale = useTransform(d, (n) => (n < 0 ? Math.max(0.86, 1 + n * 0.14) : 1));
  const opacity = useTransform(d, (n) => (desk && n < 0 ? Math.max(0, 1 + n * 1.5) : 1));
  return (
    <motion.div style={{ x, y, scale, opacity, width: w }} onClick={() => onPick(i)} className="absolute left-0 top-0 cursor-pointer">
      <Phone shot={shot} className="work-shadow" />
    </motion.div>
  );
};

/** A strip of phones: one in focus, the next ones already in view. */
export const PhonesDevice = ({ p, v, desk, onPick }: Props) => {
  const [stage, box] = useBox<HTMLDivElement>();
  const at = useTransform(v, (n) => settle(n, p.phones.length - 1));
  const w = phoneSize(box, desk);
  const centre = (box.w - w) / 2;
  // Leaves room for the next screens, then takes the middle once none are left.
  const left = useTransform(at, (n) => (desk ? mix(box.w * 0.1, centre, smooth(n - (p.phones.length - 2))) : centre));
  return (
    <div ref={stage} className="relative h-full">
      <motion.div className="absolute left-0" style={{ width: w, x: left, top: desk ? Math.max(0, (box.h - (w * 844) / 390) / 2) : 0 }}>
        {box.w > 0 && p.phones.map((s, i) => <Slide key={s.src} shot={s} i={i} at={at} w={w} desk={desk} onPick={onPick} />)}
      </motion.div>
    </div>
  );
};

/** A browser that fills the width; its page scrolls as you do. */
export const PageDevice = ({ p, v }: Props) => {
  const [view, viewBox] = useBox<HTMLDivElement>();
  const [page, pageBox] = useBox<HTMLImageElement>();
  const y = useTransform(v, [0.08, 0.95], [0, -Math.max(0, pageBox.h - viewBox.h)]);
  return (
    <div className="work-shadow flex h-full flex-col overflow-hidden rounded-t-[12px] bg-ink-surface">
      <BrowserBar url={p.url} />
      <div ref={view} className="relative min-h-0 flex-1 overflow-hidden">
        <motion.img ref={page} style={{ y }} src={p.web!.src} alt={p.web!.alt} className="block w-full" />
      </div>
    </div>
  );
};
