import type { CSSProperties } from 'react';

type FloatingTextProps = {
  text: string;
  className?: string;
  /** Seconds for one drift cycle. Vary it per element for layered depth. */
  duration?: number;
  /** Resting rotation in degrees. */
  rotate?: number;
  /** Pointer parallax strength in pixels. */
  depth?: number;
  /** Extra vertical travel in pixels across the scroll lifetime. */
  drift?: number;
};

/**
 * Decorative ghost typography that drifts slowly, answers the pointer and
 * travels against the page on scroll. Purely presentational: hidden from
 * assistive tech and never interactive.
 */
export default function FloatingText({ text, className = '', duration = 20, rotate = -6, depth = 8, drift }: FloatingTextProps) {
  return (
    <span
      aria-hidden="true"
      data-float
      data-parallax={Math.round(drift ?? depth * 3)}
      className={`float-text ${className}`.trim()}
      style={
        {
          '--float-dur': `${duration}s`,
          '--float-rot': `${rotate}deg`,
          '--float-depth': `${depth}px`,
        } as CSSProperties
      }
    >
      {text}
    </span>
  );
}
