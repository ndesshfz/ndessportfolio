'use client';

import { useEffect, useRef } from 'react';

/**
 * Fixed atmospheric layer. Pointer and scroll values are published as CSS
 * custom properties on the document root so both this layer and the floating
 * typography in the content flow can share one source of motion.
 */
export default function SpatialField() {
  const field = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = field.current;
    if (!root) return;
    const style = document.documentElement.style;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pointer = !reduced && matchMedia('(pointer: fine)').matches;
    let frame = 0;
    let x = 0, y = 0, targetX = 0, targetY = 0;

    const onMove = (event: PointerEvent) => {
      targetX = (event.clientX / innerWidth - 0.5) * 2;
      targetY = (event.clientY / innerHeight - 0.5) * 2;
      style.setProperty('--pointer-x', `${targetX}`);
      style.setProperty('--pointer-y', `${targetY}`);
    };
    const onScroll = () => style.setProperty('--scroll-progress', `${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)}`);
    const animate = () => {
      x += (targetX - x) * 0.035;
      y += (targetY - y) * 0.035;
      style.setProperty('--smooth-x', `${x}`);
      style.setProperty('--smooth-y', `${y}`);
      if (!document.hidden) frame = requestAnimationFrame(animate);
    };
    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) frame = requestAnimationFrame(animate);
    };

    if (pointer) addEventListener('pointermove', onMove, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });

    // The progress readout is information, not decoration, so it keeps working
    // when motion is reduced; only the pointer parallax and its rAF loop stop.
    onScroll();
    if (reduced) {
      return () => removeEventListener('scroll', onScroll);
    }

    document.addEventListener('visibilitychange', onVisibility);
    frame = requestAnimationFrame(animate);

    return () => {
      removeEventListener('pointermove', onMove);
      removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={field} className="spatial-field" aria-hidden="true">
    <div className="ambient-grid" />
    <span className="dust dust-a" /><span className="dust dust-b" /><span className="dust dust-c" /><span className="dust dust-d" /><span className="dust dust-e" />
    <div className="orbital-system">
      <span className="orbit orbit-a" /><span className="orbit orbit-b" />
      <span className="orbital-core"><span /></span><span className="orbit-node" />
    </div>
    <div className="traveller traveller-one" /><div className="traveller traveller-two" />
  </div>;
}
