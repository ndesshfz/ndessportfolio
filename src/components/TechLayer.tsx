'use client';

import { useEffect, useRef, useState } from 'react';
import { techLogos } from '@/data/tech-logos';
import { position } from '@/lib/tech-paths.js';

type Kind = 'horizontal' | 'vertical' | 'diagonal' | 'curve';

/** logo, kind, seconds per pass, phase, direction, depth (0 far .. 2 in front), size px */
const flights: [string, Kind, number, number, 1 | -1, 0 | 1 | 2, number][] = [
  ['typescript', 'diagonal', 46, 0.34, 1, 1, 66],
  ['react', 'curve', 58, 0.62, 1, 2, 52],
  ['nextjs', 'horizontal', 71, 0.48, -1, 0, 58],
  ['javascript', 'vertical', 53, 0.27, -1, 1, 56],
  ['css', 'curve', 64, 0.41, -1, 1, 50],
  ['github', 'diagonal', 79, 0.71, -1, 0, 70],
  ['nodejs', 'horizontal', 43, 0.19, 1, 2, 44],
  ['html5', 'vertical', 67, 0.55, 1, 0, 48],
  ['git', 'curve', 49, 0.83, 1, 1, 46],
  ['react', 'diagonal', 88, 0.12, -1, 0, 40],
  ['typescript', 'vertical', 74, 0.77, 1, 0, 36],
  ['javascript', 'horizontal', 61, 0.66, -1, 2, 38],
];

/**
 * One fixed layer for the whole page, so logos cross section boundaries.
 * Every logo stays behind the editorial content, so no logo ever covers a card or text; depth only changes size, opacity and drift.
 * A single rAF loop writes transforms only.
 */
export default function TechLayer() {
  const back = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const clock = useRef(0);

  useEffect(() => {
    const nodes = Array.from(back.current?.querySelectorAll<HTMLElement>('[data-flight]') ?? []);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const narrow = matchMedia('(max-width: 900px)');
    let frame = 0;
    let last = 0;

    const draw = () => {
      // Reduced motion shows one fixed, scattered composition.
      const time = reduce.matches ? 0 : clock.current;
      const slow = narrow.matches ? 0.7 : 1;
      for (const node of nodes) {
        const index = Number(node.dataset.flight);
        const [, kind, period, phase, dir, depth] = flights[index];
        const p = position({ seed: index + 1, kind, period, phase, dir, spin: 0.12 + depth * 0.09 }, time * slow);
        // Scroll nudges each depth by a different, continuous amount.
        const drift = reduce.matches ? 0 : Math.sin(scrollY / (520 + index * 47) + index) * (14 + depth * 30);
        node.style.transform = `translate3d(${(p.x * innerWidth).toFixed(1)}px,${(p.y * innerHeight + drift).toFixed(1)}px,0) rotate(${p.rotate.toFixed(2)}deg)`;
      }
    };

    const tick = (now: number) => {
      clock.current += Math.min(50, now - last) / 1000;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    };
    const stop = () => { cancelAnimationFrame(frame); frame = 0; };
    const sync = () => {
      stop();
      draw();
      if (paused || reduce.matches || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    sync();
    addEventListener('resize', sync);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', sync);
    return () => {
      stop();
      removeEventListener('resize', sync);
      document.removeEventListener('visibilitychange', sync);
      reduce.removeEventListener('change', sync);
    };
  }, [paused]);

  const render = () => flights.map(([id, , , , , depth, size], index) => {
    const logo = techLogos.find((item) => item.id === id);
    if (!logo) return null;
    return <span key={index} data-flight={index} data-depth={depth} className="flight" style={{ width: size, height: size }}>
      <svg viewBox="0 0 24 24" role="presentation"><path d={logo.path} /></svg>
    </span>;
  });

  return <>
    <div ref={back} className="tech-layer tech-back" aria-hidden="true">{render()}</div>
    <button type="button" className="motion-toggle" aria-label={paused ? 'Play logo animation' : 'Pause logo animation'} aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? 'PLAY' : 'PAUSE'} LOGOS</button>
  </>;
}
