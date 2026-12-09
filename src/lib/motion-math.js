/**
 * Change detection for the spatial-motion loop.
 *
 * Written as a named helper because the loop parks itself when nothing has
 * moved, and the obvious `Math.abs(next - previous) > epsilon` gate is wrong:
 * the first value of every counter is `NaN`, and any comparison against `NaN`
 * is false, so a page whose progress starts at exactly 0 would never publish
 * its first value and every later write would be skipped too.
 */
export function hasChanged(previous, next, epsilon) {
  if (Number.isNaN(previous)) return true;
  return Math.abs(next - previous) > epsilon;
}
