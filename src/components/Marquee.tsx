'use client';

import { useEffect, useRef, type ReactNode } from 'react';

type MarqueeProps = {
  children: ReactNode;
  className?: string;
  /** Base travel speed in pixels per second. */
  speed?: number;
  /** Travel left-to-right instead of right-to-left. */
  reverse?: boolean;
};

/**
 * Seamless horizontal marquee.
 *
 * The track holds the same group twice, so translating by exactly half the
 * track width lands on an identical frame and the loop has no visible seam.
 * Motion runs on requestAnimationFrame with a transform-only write, which keeps
 * it off the layout path. It stops when the band leaves the viewport, when the
 * tab is hidden, and entirely when reduced motion is requested.
 */
export default function Marquee({ children, className = '', speed = 58, reverse = false }: MarqueeProps) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const track = node.querySelector<HTMLElement>('[data-marquee-track]');
    if (!track) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let offset = 0;
    let half = 0;
    let last = 0;
    let boost = 0;
    let visible = false;
    let lastScroll = scrollY;

    const measure = () => {
      half = track.scrollWidth / 2;
    };

    // Scroll velocity briefly accelerates the loop, then decays back to the
    // base speed. Clamped so fast flicks never make the text unreadable.
    const onScroll = () => {
      const delta = Math.abs(scrollY - lastScroll);
      lastScroll = scrollY;
      if (delta > 0) boost = Math.min(1.1, boost + delta * 0.012);
    };

    const tick = (now: number) => {
      const dt = Math.min(48, now - last) / 1000;
      last = now;
      boost *= 0.92;
      offset += speed * (1 + boost) * dt;
      if (!half) measure();
      if (half > 0) {
        // Both groups are identical, so a shift of exactly one group width is
        // visually the same as no shift at all. Keeping the offset inside
        // [0, half) therefore wraps with no seam. The direction is applied to
        // the transform, not the accumulator, so reverse never jumps: the
        // default band travels right-to-left (negative), the reverse band
        // left-to-right (negative offset climbing to zero).
        const phase = offset % half;
        track.style.transform = `translate3d(${(reverse ? phase - half : -phase).toFixed(2)}px,0,0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    const start = () => {
      if (frame || reduced.matches || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { rootMargin: '140px 0px' },
    );
    observer.observe(node);

    const onVisibility = () => (document.hidden ? stop() : visible && start());
    const onMotionPreference = () => {
      if (reduced.matches) {
        stop();
        track.style.transform = '';
      } else if (visible) {
        start();
      }
    };

    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', onMotionPreference);

    const resize = new ResizeObserver(measure);
    resize.observe(track);
    measure();

    return () => {
      stop();
      observer.disconnect();
      resize.disconnect();
      removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', onMotionPreference);
    };
  }, [speed, reverse]);

  return (
    <div ref={root} className={`marquee ${className}`.trim()}>
      <div className="marquee-track" data-marquee-track>
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
