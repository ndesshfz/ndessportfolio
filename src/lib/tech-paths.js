/**
 * Trajectories for the global logo layer.
 *
 * Pure functions of time, so they can be unit tested. Each logo makes "passes":
 * it starts outside the viewport, crosses it and leaves. Every pass draws new
 * lanes and control points from a hash, so the composition never visibly loops,
 * and a path only changes while the logo is off screen.
 */

/** Deterministic 0..1 noise. */
export function hash(a, b, c = 0) {
  const n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
  return n - Math.floor(n);
}

const bezier = (p0, p1, p2, p3, t) => {
  const u = 1 - t;
  return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
};

/** Distance beyond the edge, as a fraction of the viewport, where passes begin and end. */
export const MARGIN = 0.18;

/**
 * @param {{seed:number, kind:'horizontal'|'vertical'|'diagonal'|'curve', period:number, phase:number, dir:1|-1, spin:number}} spec
 * @param {number} time seconds
 * @returns {{x:number, y:number, rotate:number, pass:number}} x and y are viewport fractions
 */
export function position(spec, time) {
  const raw = time / spec.period + spec.phase;
  const pass = Math.floor(raw);
  const t = raw - pass;
  const s = spec.seed;
  const r = (i) => hash(s, pass, i);
  const from = -MARGIN;
  const to = 1 + MARGIN;
  const along = spec.dir > 0 ? t : 1 - t;
  const main = from + (to - from) * along;
  const wave = Math.sin(t * Math.PI * 2 * (1 + r(3) * 1.6) + r(4) * 6.28) * (0.025 + r(5) * 0.05);

  let x;
  let y;
  if (spec.kind === 'horizontal') {
    x = main;
    y = 0.08 + r(1) * 0.84 + wave;
  } else if (spec.kind === 'vertical') {
    x = 0.05 + r(1) * 0.9 + wave;
    y = main;
  } else if (spec.kind === 'diagonal') {
    const rising = r(2) > 0.5;
    const offset = (r(1) - 0.5) * 0.7;
    x = main;
    y = (rising ? 1 - main : main) + offset + wave;
  } else {
    x = bezier(from, 0.1 + r(1) * 0.8, 0.1 + r(2) * 0.8, to, along);
    y = bezier(r(6), r(7) * 1.6 - 0.3, r(8) * 1.6 - 0.3, r(9), along);
  }

  const rotate = (r(10) - 0.5) * 24 + Math.sin(time * spec.spin + s) * 14;
  return { x, y, rotate, pass };
}
