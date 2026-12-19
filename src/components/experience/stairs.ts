/**
 * Career staircase geometry, derived entirely from measured sizes. Nothing here
 * knows how many roles there are or how tall they happen to be.
 *
 * World space: x grows right, y grows down. Role i stands on platform i; every
 * following platform is one `step` higher and one card-width further right.
 * A single path joins them: platform, riser, platform, riser...
 */

export type Stairs = {
  W: number;
  xs: number[];
  cardTop: number[];
  plY: number[];
  worldW: number;
  worldH: number;
  /** x where the final platform ends */
  xEnd: number;
  d: string;
  total: number;
  needH: number;
  /** camera anchor (top-left of the visible window in world space) per role */
  cx: number[];
  cy: number[];
  /** scroll timeline in px, measured from the top of the sticky wrapper */
  tl: {
    total: number;
    cam: { stops: number[]; x: number[]; y: number[]; eased: boolean[] };
    draw: { stops: number[]; vals: number[] };
    reveal: { s: number; e: number }[];
  };
};

const PAD_X = 72;
const PAD_TOP = 36;
const PAD_BOT = 44;
const PLAT = 28;

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export function computeStairs(o: { W: number; heights: number[]; sw: number; sh: number; vh: number }): Stairs {
  const { W, heights, sw, sh, vh } = o;
  const n = heights.length;
  const gapX = Math.round(clamp(W * 0.12, 56, 120));
  const avg = heights.reduce((a, b) => a + b, 0) / n;
  const step = Math.round(clamp(avg * 0.3, 100, 170));

  const xs = heights.map((_, i) => PAD_X + i * (W + gapX));
  const tops = heights.map((h, i) => -i * step - h);
  const shift = PAD_TOP - Math.min(...tops);
  const cardTop = tops.map((t) => t + shift);
  const plY = heights.map((_, i) => -i * step + shift + PLAT);
  const xr = xs.map((x) => x + W + gapX / 2);

  const worldW = xs[n - 1] + W + PAD_X;
  const worldH = plY[0] + PAD_BOT;

  // path and the length at which it reaches (and leaves) each role's platform
  let d = `M0 ${plY[0]} H${xr[0]}`;
  const Lreach = [xs[0]];
  const Lend = [xr[0]];
  let L = xr[0];
  for (let i = 1; i < n; i++) {
    d += ` V${plY[i]} H${xr[i]}`;
    L += plY[i - 1] - plY[i];
    L += xs[i] - xr[i - 1];
    Lreach.push(L);
    L += xr[i] - xs[i];
    Lend.push(L);
  }
  const total = L;

  // camera anchors
  const maxX = Math.max(0, worldW - sw);
  const cx = xs.map((x) => clamp(x + W / 2 - sw / 2, 0, maxX));
  const cy = heights.map((h, i) => {
    if (worldH <= sh) return (worldH - sh) / 2;
    return clamp((cardTop[i] + plY[i]) / 2 - sh / 2, 0, worldH - sh);
  });

  // scroll timeline
  const intro = Math.round(vh * 0.4);
  const dwell = Math.round(vh * 0.35);
  const camStops = [0, intro];
  const camX = [cx[0], cx[0]];
  const camY = [cy[0], cy[0]];
  const eased = [false];
  const reveal: { s: number; e: number }[] = [];
  const draw: { stops: number[]; vals: number[] } = { stops: [0, intro * 0.5], vals: [0, Lreach[0]] };

  let t = intro;
  reveal.push({ s: intro * 0.6, e: intro + dwell * 0.55 });
  t += dwell;
  draw.stops.push(intro + dwell * 0.5);
  draw.vals.push(Lend[0]);
  camStops.push(t);
  camX.push(cx[0]);
  camY.push(cy[0]);
  eased.push(false);

  for (let i = 0; i < n - 1; i++) {
    const dist = Math.hypot(cx[i + 1] - cx[i], cy[i + 1] - cy[i]);
    const m = Math.round(clamp(dist * 0.7, vh * 0.45, vh * 0.9));
    const ms = t;
    const me = t + m;
    draw.stops.push(ms + 0.62 * m);
    draw.vals.push(Lreach[i + 1]);
    reveal.push({ s: ms + 0.72 * m, e: me + dwell * 0.55 });
    camStops.push(me);
    camX.push(cx[i + 1]);
    camY.push(cy[i + 1]);
    eased.push(true);
    t = me + dwell;
    draw.stops.push(me + dwell * 0.5);
    draw.vals.push(Lend[i + 1]);
    camStops.push(t);
    camX.push(cx[i + 1]);
    camY.push(cy[i + 1]);
    eased.push(false);
  }

  return {
    W,
    xs,
    cardTop,
    plY,
    worldW,
    worldH,
    xEnd: xr[n - 1],
    d,
    total,
    needH: Math.max(...heights) + PAD_TOP + PAD_BOT,
    cx,
    cy,
    tl: { total: t, cam: { stops: camStops, x: camX, y: camY, eased }, draw, reveal },
  };
}

const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

/** Piecewise interpolation; segments flagged in `eased` use a smooth in-out curve. */
export function pw(stops: number[], vals: number[], v: number, eased?: boolean[]) {
  if (v <= stops[0]) return vals[0];
  const last = stops.length - 1;
  if (v >= stops[last]) return vals[last];
  let i = 0;
  while (i < last - 1 && v > stops[i + 1]) i++;
  let t = (v - stops[i]) / (stops[i + 1] - stops[i] || 1);
  if (eased?.[i]) t = inOut(t);
  return vals[i] + (vals[i + 1] - vals[i]) * t;
}
