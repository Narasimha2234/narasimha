import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  motion,
  motionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { cubicBezier } from 'framer-motion';
import { ease, lighting, useMotionSafe } from '@/lib/motion';

/**
 * One continuous orange stroke runs from the About drawing down into the
 * Technologies section. That stroke is the master timeline:
 *
 *  - Its real length is measured with getTotalLength().
 *  - Scroll position maps to a drawn length (a monotonic table, so fast scrolling
 *    and reversing always agree with the line).
 *  - Every reveal on the page is derived from a path milestone (the length at
 *    which the line reaches that element), never from its own viewport trigger
 *    or delay. Content stays at zero until the line gets there, and retracts to
 *    zero exactly as the line retracts back past the milestone.
 *
 * Geometry is rebuilt from the DOM (`data-flow` markers) on resize, so milestones
 * adapt to desktop, tablet and phone. Reduced motion: the finished line and all
 * content are shown statically.
 */

type Flow = {
  active: boolean;
  drawn: MotionValue<number>;
  version: MotionValue<number>;
  ms: React.MutableRefObject<Record<string, number>>;
};

const FlowCtx = createContext<Flow | null>(null);
const still = motionValue(1);
const reveal = cubicBezier(...ease.out);

/** 0..1 reveal that starts when the line reaches `key`'s milestone and spans `span` px of line. */
export function useFlowReveal(key: string, span = 140, offset = 0): MotionValue<number> {
  const flow = useContext(FlowCtx);
  const raw = useTransform(
    flow ? [flow.drawn, flow.version] : [still, still],
    ([d]: number[]) => {
      if (!flow || !flow.active) return 1;
      const m = flow.ms.current[key];
      if (m === undefined) return 0;
      return Math.min(1, Math.max(0, (d - m - offset) / span));
    }
  );
  return useTransform(raw, [0, 1], [0, 1], { clamp: true, ease: reveal });
}

/** Neutral-line progress: how much of the About drawing the orange line has completed (0..1). */
export function useArtProgress(): MotionValue<number> {
  const flow = useContext(FlowCtx);
  return useTransform(
    flow ? [flow.drawn, flow.version] : [still, still],
    ([d]: number[]) => {
      if (!flow || !flow.active) return 1;
      const L1 = flow.ms.current.art;
      if (!L1) return 0;
      return Math.min(1, Math.max(0, d / L1));
    }
  );
}

export const useFlowActive = () => !!useContext(FlowCtx)?.active;

type V = [number, number];
const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1]];
const mul = (a: V, k: number): V => [a[0] * k, a[1] * k];
const f = (n: number) => n.toFixed(2);
const pt = (p: V) => `${f(p[0])} ${f(p[1])}`;

/** Cubic from p0 (leaving along d0) to p1 (arriving along d1): a smooth, flowing turn. */
const bez = (p0: V, d0: V, p1: V, d1: V) => {
  const k = 0.5 * Math.hypot(p1[0] - p0[0], p1[1] - p0[1]);
  return `C ${pt(add(p0, mul(d0, k)))} ${pt(add(p1, mul(d1, -k)))} ${pt(p1)}`;
};
/** Gentle S through two points on a vertical run. */
const sbend = (p0: V, p1: V, amp: number) => {
  // vertical tangents at both ends, so joints are seamless; amp shifts p1 sideways
  const q1: V = [p1[0] + amp, p1[1]];
  const k = (q1[1] - p0[1]) * 0.5;
  return `C ${pt([p0[0], p0[1] + k])} ${pt([q1[0], q1[1] - k])} ${pt(q1)}`;
};

const STEP = 3;

export const FlowProvider = ({ children }: { children: React.ReactNode }) => {
  const safe = useMotionSafe();
  const wrap = useRef<HTMLDivElement>(null);
  const meas = useRef<SVGPathElement>(null);
  const [d, setD] = useState('');
  const [total, setTotal] = useState(0);
  const [staticD, setStaticD] = useState('');

  const ms = useRef<Record<string, number>>({});
  const tab = useRef<{ L: Float32Array; ty: Float32Array; ys: Float32Array } | null>(null);
  const version = useMemo(() => motionValue(0), []);

  const q = <T extends Element = HTMLElement>(sel: string) => wrap.current!.querySelector<T>(`[data-flow="${sel}"]`);

  /* ---- 1. Build the path from the DOM ---- */
  const build = useCallback(() => {
    const w = wrap.current;
    if (!w) return null;
    const wr = w.getBoundingClientRect();
    const rel = (el: Element) => {
      const r = el.getBoundingClientRect();
      return { left: r.left - wr.left, right: r.right - wr.left, top: r.top - wr.top, bottom: r.bottom - wr.top, w: r.width, h: r.height };
    };
    const artEl = q('art');
    const descEl = q('desc');
    const aboutRuleEl = q('about-rule');
    const ecoHeadEl = q('eco-head');
    const ecoRowsEl = q('eco-rows');
    const ecoRuleEl = q('eco-rule');
    const cats = [0, 1, 2, 3, 4, 5].map((i) => q(`cat-${i}`));
    if (!artEl || !descEl || !aboutRuleEl || !ecoHeadEl || !ecoRowsEl || !ecoRuleEl || cats.some((c) => !c)) return null;

    const art = rel(artEl);
    const s = Math.min(art.w / 600, art.h / 380);
    const ox = art.left + (art.w - 600 * s) / 2;
    const oy = art.top + (art.h - 380 * s) / 2;
    const P = (x: number, y: number): V => [ox + x * s, oy + y * s];

    const seg1 = `M ${pt(P(0, 190))} C ${pt(P(140, 70))} ${pt(P(250, 320))} ${pt(P(400, 190))} S ${pt(P(560, 96))} ${pt(P(600, 126))}`;
    const E = P(600, 126);
    const t0: V = [0.8, 0.6];

    const desc = rel(descEl);
    const rule = rel(aboutRuleEl);
    const head = rel(ecoHeadEl);
    const rows = rel(ecoRowsEl);
    const eco = rel(ecoRuleEl);
    const pad = parseFloat(getComputedStyle(w.querySelector('.container-page')!).paddingLeft) || 20;
    const XR = wr.width - Math.min(Math.max(pad / 2, 6), 16);
    const two = window.matchMedia('(min-width: 768px)').matches;

    const segs: string[] = [seg1];
    const marks: Record<string, number> = {}; // cumulative segment index for named points
    const mark = (name: string) => (marks[name] = segs.length);
    mark('afterArt');

    if (two) {
      const gx = (E[0] + desc.left) / 2;
      const bandY = rule.top - 34;
      const yc = (head.bottom + rows.top) / 2;
      const rr = Math.max(14, Math.min(56, rows.top - yc));
      const cx = (rows.left + rows.right) / 2;
      const T1: V = [gx, Math.max(bandY - 70, E[1] + 40)];
      const T2: V = [gx + 70, bandY];
      const T2b: V = [XR - 70, bandY];
      const T3: V = [XR, bandY + 70];
      const T4: V = [XR, yc - rr];
      const T5: V = [XR - rr, yc];
      const T5b: V = [cx + rr, yc];
      const T6: V = [cx, yc + rr];
      segs.push(bez(E, t0, T1, [0, 1]));
      segs.push(bez(T1, [0, 1], T2, [1, 0]));
      mark('band');
      segs.push(bez(T2, [1, 0], T2b, [1, 0]));
      mark('turnDown');
      segs.push(bez(T2b, [1, 0], T3, [0, 1]));
      segs.push(bez(T3, [0, 1], T4, [0, 1]));
      segs.push(bez(T4, [0, 1], T5, [-1, 0]));
      segs.push(bez(T5, [-1, 0], T5b, [-1, 0]));
      segs.push(bez(T5b, [-1, 0], T6, [0, 1]));
      const cs = cats as HTMLElement[];
      const rowCenters = [0, 1, 2].map((i) => {
        const a = rel(cs[i * 2]);
        const b = rel(cs[i * 2 + 1]);
        return (Math.min(a.top, b.top) + Math.max(a.bottom, b.bottom)) / 2;
      });
      let prev: V = T6;
      let off = 0;
      for (const y of rowCenters) {
        const next: V = [cx + off, Math.max(y, prev[1] + 24)];
        const target = off === 0 ? 8 : -off;
        segs.push(sbend(prev, next, 0));
        off = target;
        prev = next;
      }
      segs.push(sbend(prev, [cx, eco.top], 0));
    } else {
      const T3: V = [XR, E[1] + 90];
      segs.push(bez(E, t0, T3, [0, 1]));
      mark('band');
      mark('turnDown');
      const cs = cats as HTMLElement[];
      let prev: V = T3;
      let off = 0;
      for (const c of cs) {
        const r = rel(c);
        const y = (r.top + r.bottom) / 2;
        if (y > prev[1] + 24) {
          const next: V = [XR + off, y];
          segs.push(sbend(prev, next, 0));
          prev = next;
          off = off === 0 ? -6 : 0;
        }
      }
      segs.push(sbend(prev, [XR, eco.top], 0));
    }

    // Continue the same stroke into the Projects introduction and let it settle at the label.
    const pl = q('proj-label');
    if (pl) {
      const lab = rel(pl);
      const ex = two ? (rows.left + rows.right) / 2 : XR;
      const rad = 56;
      const yT = lab.top - 26;
      const A: V = [ex, Math.max(yT - rad, eco.top + 40)];
      const B: V = [ex - rad, yT];
      const End: V = [lab.left, yT];
      segs.push(sbend([ex, eco.top], A, 0));
      segs.push(bez(A, [0, 1], B, [-1, 0]));
      segs.push(bez(B, [-1, 0], End, [-1, 0]));
    }

    return { segs, marks, art, E, two, rel, eco, head, rule, wr, cats: cats as HTMLElement[], descEl, aboutRuleEl, ecoHeadEl, ecoRuleEl };
  }, []);

  /* ---- 2. Measure it and derive milestones ---- */
  const geo = useRef<ReturnType<typeof build>>(null);
  const measure = useCallback(() => {
    const g = build();
    if (!g) return;
    geo.current = g;
    setD(g.segs.join(' '));
    setStaticD(g.segs.join(' '));
  }, [build]);

  useLayoutEffect(() => {
    if (!d || !meas.current || !geo.current) return;
    const g = geo.current;
    const path = meas.current;
    const len = path.getTotalLength();
    setTotal(len);

    // cumulative length at the end of the first n segments
    const prefix = (n: number) => {
      path.setAttribute('d', g.segs.slice(0, n).join(' '));
      return path.getTotalLength();
    };
    const L1 = prefix(1);
    const Lband = prefix(g.marks.band);
    const LturnDown = prefix(g.marks.turnDown);
    path.setAttribute('d', d);

    const TAIL = 360; // extra "virtual" length so the Projects intro can reveal after the line settles
    const n = Math.ceil((len + TAIL) / STEP) + 1;
    const L = new Float32Array(n);
    const ys = new Float32Array(n);
    const ty = new Float32Array(n);
    const artSpan = g.art.h * 0.9;
    const artStart = g.E[1] - artSpan * 0.8;
    for (let i = 0; i < n; i++) {
      L[i] = i * STEP;
      ys[i] = path.getPointAtLength(Math.min(len, L[i])).y;
      if (L[i] <= L1) ty[i] = artStart + (L[i] / L1) * artSpan;
      else if (L[i] <= len) ty[i] = ty[i - 1] + Math.max(ys[i] - ys[i - 1], 0.12 * STEP);
      else ty[i] = ty[i - 1] + STEP * 0.4;
    }
    tab.current = { L, ty, ys };

    const at = (y: number, from: number) => {
      for (let i = Math.floor(from / STEP); i < n; i++) if (ys[i] >= y) return L[i];
      return len;
    };

    const m: Record<string, number> = { art: L1, desc: L1 };
    const rel = g.rel;
    m.aboutRule = g.two ? Lband : at(rel(g.aboutRuleEl).top - 40, L1);
    let from = g.two ? LturnDown : L1;
    ['pr-0', 'pr-1', 'pr-2'].forEach((k, i) => {
      const el = wrap.current!.querySelector<HTMLElement>(`[data-flow="${k}"]`);
      if (!el) return;
      m[`p${i}`] = at(rel(el).top + 24, from) + (g.two ? i * 45 : 0);
      if (!g.two) from = m[`p${i}`];
    });
    const ecoHead = at(rel(g.ecoHeadEl).top + 12, from);
    m.ecoHead = ecoHead;
    from = ecoHead;
    g.cats.forEach((c, i) => {
      const r = rel(c);
      if (g.two) {
        const rowTop = Math.min(rel(g.cats[i - (i % 2)]).top, rel(g.cats[i - (i % 2) + 1]).top);
        m[`cat${i}`] = at(rowTop + 28, from) + (i % 2) * 45;
      } else {
        m[`cat${i}`] = at(r.top + 24, from);
        from = m[`cat${i}`];
      }
    });
    m.ecoRule = at(rel(g.ecoRuleEl).top - 30, from);
    m.projLabel = len - 50;
    m.projHead = len + 10;
    m.projDesc = len + 120;
    ms.current = m;
    version.set(version.get() + 1);
  }, [d, version]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (wrap.current) ro.observe(wrap.current);
    document.fonts?.ready.then(measure);
    window.addEventListener('load', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('load', measure);
    };
  }, [measure]);

  /* ---- 3. Master progress: scroll (smoothed) -> drawn length ---- */
  const { scrollY } = useScroll();
  const sy = useSpring(scrollY, { stiffness: 160, damping: 30, mass: 0.5, restDelta: 0.4 });
  const drawn = useTransform([sy, version], ([y]: number[]) => {
    const t = tab.current;
    if (!t || !wrap.current) return 0;
    const pageTop = wrap.current.getBoundingClientRect().top + window.scrollY;
    const reading = y + window.innerHeight * 0.8 - pageTop;
    const { ty, L } = t;
    if (reading <= ty[0]) return 0;
    let lo = 0;
    let hi = ty.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (ty[mid] <= reading) lo = mid;
      else hi = mid - 1;
    }
    return L[lo];
  });

  const dashOffset = useTransform(drawn, (v) => Math.max(0, total - v));
  const tip = useTransform(drawn, (v) => (v > 0.5 ? 1 : 0));

  const flow = useMemo<Flow>(() => ({ active: safe, drawn, version, ms }), [safe, drawn, version]);

  return (
    <FlowCtx.Provider value={flow}>
      <div ref={wrap} className="relative">
        {children}
        <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none">
          <path ref={meas} d={d} fill="none" stroke="none" />
          {d &&
            (safe ? (
              <motion.path
                d={d}
                fill="none"
                stroke={lighting.emberRgb}
                strokeWidth={lighting.edgeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={`${total} ${total + 2}`}
                style={{ strokeDashoffset: dashOffset, opacity: tip }}
              />
            ) : (
              <path d={staticD} fill="none" stroke={lighting.emberRgb} strokeWidth={lighting.edgeWidth} strokeLinecap="round" />
            ))}
        </svg>
      </div>
    </FlowCtx.Provider>
  );
};
