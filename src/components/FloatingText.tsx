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
};

/**
 * Decorative ghost typography that drifts slowly and answers the pointer.
 * Purely presentational: hidden from assistive tech and never interactive.
 */
export default function FloatingText({ text, className = '', duration = 20, rotate = -6, depth = 8 }: FloatingTextProps) {
  return (
    <span
      aria-hidden="true"
      data-float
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
