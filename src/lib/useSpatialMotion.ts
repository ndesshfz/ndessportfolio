'use client';

import { useEffect } from 'react';
import { hasChanged } from './motion-math.js';

const clamp01 = (value: number) => (value < 0 ? 0 : value > 1 ? 1 : value);

type Layer = {
  node: HTMLElement;
  /** Vertical travel in px across the element's scroll lifetime. */
  speed: number;
  /** Horizontal travel in px across the same lifetime, for opposing layers. */
  speedX: number;
  /** Total rotation in degrees across the same lifetime. */
  rotate: number;
  /** Scale delta across the same lifetime (0.08 reads as 0.92 → 1.08). */
  scale: number;
  top: number;
  span: number;
  shift: number;
  shiftX: number;
  /** Last published 0..1 travel, so progress writes are gated like the rest. */
  progress: number;
  /** `data-pin`: travel is measured across the sticky range, not the element. */
  pin: boolean;
  pinTop: number;
  pinSpan: number;
};

/** Distance from the top of the document, deliberately ignoring transforms. */
function documentTop(node: HTMLElement) {
  let top = 0;
  let current: HTMLElement | null = node;
  while (current) {
    top += current.offsetTop;
    current = current.offsetParent as HTMLElement | null;
  }
  return top;
}

/**
 * The page's single spatial-motion loop.
 *
 * Two jobs share one requestAnimationFrame budget:
 *
 *   1. Publish `--scroll-progress` and `--hero-exit` on the root, and write
 *      per-element offsets for every `[data-parallax]` node.
 *   2. Ease the pointer towards its target so the ambient layers drift rather
 *      than snap.
 *
 * Readings are cached — element offsets are measured on load, on resize and
 * once the document settles, never inside the frame loop — and every write is
 * gated behind a sub-pixel threshold. An idle page therefore runs no style
 * work at all: the loop parks itself as soon as the pointer eases in.
 *
 * Under `prefers-reduced-motion` the loop only maintains the scroll progress
 * readout, which is information rather than decoration.
 */
export function useSpatialMotion() {
  useEffect(() => {
    const root = document.documentElement;
    const style = root.style;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const fine = matchMedia('(pointer: fine)');

    let frame = 0;
    let disposed = false;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let wroteX = Number.NaN;
    let wroteY = Number.NaN;
    let heroTop = 0;
    let heroSpan = 1;
    let maxScroll = 1;
    let layers: Layer[] = [];
    let wroteProgress = Number.NaN;
    let wroteExit = Number.NaN;

    const measure = () => {
      maxScroll = Math.max(1, document.body.scrollHeight - (innerHeight || 1));
      const hero = document.querySelector<HTMLElement>('[data-hero]');
      if (hero) {
        heroTop = documentTop(hero);
        // Finish the exit before the hero's last screenful, so the next
        // section never inherits a half-faded object.
        heroSpan = Math.max(1, hero.offsetHeight * 0.85);
      }
      layers = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax], [data-parallax-x], [data-pin]')).map((node) => {
        const top = documentTop(node);
        const span = Math.max(1, node.offsetHeight);
        // A pinned scene travels only while it is stuck: the row scrolls, the
        // preview does not. Measuring progress over the element's own height
        // would dilute the scrub to a couple of percent.
        const pin = node.hasAttribute('data-pin');
        const row = pin ? (node.parentElement as HTMLElement | null) : null;
        const pinSpan = row ? Math.max(1, row.offsetHeight - span) : 1;
        return {
          node,
          speed: Number(node.dataset.parallax) || 0,
          speedX: Number(node.dataset.parallaxX) || 0,
          rotate: Number(node.dataset.parallaxRot) || 0,
          scale: Number(node.dataset.parallaxScale) || 0,
          top,
          span,
          shift: Number.NaN,
          shiftX: Number.NaN,
          progress: Number.NaN,
          pin,
          // The sticky offset the preview sits at, so progress 0 is the moment
          // it becomes stuck rather than the moment it enters the viewport.
          pinTop: top - (innerHeight || 1) * 0.14,
          pinSpan,
        };
      });
    };

    const paint = () => {
      const viewport = innerHeight || 1;
      const y = scrollY;
      const progress = clamp01(y / maxScroll);
      if (hasChanged(wroteProgress, progress, 0.0004)) {
        style.setProperty('--scroll-progress', progress.toFixed(4));
        wroteProgress = progress;
      }
      if (reduce.matches) return;

      const exit = clamp01((y - heroTop) / heroSpan);
      if (hasChanged(wroteExit, exit, 0.001)) {
        style.setProperty('--hero-exit', exit.toFixed(4));
        wroteExit = exit;
      }

      for (const layer of layers) {
        if (!layer.speed && !layer.speedX && !layer.rotate && !layer.scale && !layer.pin) continue;
        // 0 as the element enters from below, 1 as it leaves above. A pinned
        // scene instead runs 0..1 across the range where it is stuck.
        const travel = layer.pin
          ? clamp01((y - layer.pinTop) / layer.pinSpan)
          : clamp01((y + viewport - layer.top) / (viewport + layer.span));
        const t = travel * 2 - 1;

        // Progress is published for every layer: CSS uses it to scrub sticky
        // scenes, which need the raw travel rather than a px offset. Rotation
        // and scale ride along with it, so an idle page still writes nothing.
        if (hasChanged(layer.progress, travel, 0.0004)) {
          layer.progress = travel;
          layer.node.style.setProperty('--layer-progress', travel.toFixed(4));
          if (layer.rotate) {
            layer.node.style.setProperty('--parallax-rot', `${(t * layer.rotate).toFixed(3)}deg`);
          }
          if (layer.scale) {
            layer.node.style.setProperty('--parallax-scale', `${(1 + t * layer.scale).toFixed(4)}`);
          }
        }

        const shift = t * layer.speed;
        if (hasChanged(layer.shift, shift, 0.4)) {
          layer.shift = shift;
          layer.node.style.setProperty('--parallax-y', `${shift.toFixed(2)}px`);
        }

        const shiftX = t * layer.speedX;
        if (layer.speedX && hasChanged(layer.shiftX, shiftX, 0.4)) {
          layer.shiftX = shiftX;
          layer.node.style.setProperty('--parallax-x', `${shiftX.toFixed(2)}px`);
        }
      }
    };

    /** Eases the pointer and reports whether it still has somewhere to go. */
    const glide = () => {
      currentX += (targetX - currentX) * 0.06;
      currentY += (targetY - currentY) * 0.06;
      const settled = Math.abs(targetX - currentX) < 0.0015 && Math.abs(targetY - currentY) < 0.0015;
      if (settled) {
        currentX = targetX;
        currentY = targetY;
      }
      if (hasChanged(wroteX, currentX, 0.0005) || hasChanged(wroteY, currentY, 0.0005)) {
        style.setProperty('--smooth-x', currentX.toFixed(4));
        style.setProperty('--smooth-y', currentY.toFixed(4));
        wroteX = currentX;
        wroteY = currentY;
      }
      return !settled;
    };

    const schedule = () => {
      if (disposed || frame || document.hidden) return;
      frame = requestAnimationFrame(step);
    };

    function step() {
      frame = 0;
      paint();
      if (reduce.matches) return;
      if (glide()) schedule();
    }

    const onPointer = (event: PointerEvent) => {
      targetX = (event.clientX / (innerWidth || 1) - 0.5) * 2;
      targetY = (event.clientY / (innerHeight || 1) - 0.5) * 2;
      style.setProperty('--pointer-x', targetX.toFixed(3));
      style.setProperty('--pointer-y', targetY.toFixed(3));
      schedule();
    };

    const onScroll = () => schedule();
    const onResize = () => {
      measure();
      schedule();
    };
    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(frame);
        frame = 0;
      } else {
        schedule();
      }
    };
    const onPreference = () => {
      measure();
      if (reduce.matches) {
        style.setProperty('--hero-exit', '0');
        style.setProperty('--smooth-x', '0');
        style.setProperty('--smooth-y', '0');
        wroteExit = 0;
        wroteX = 0;
        wroteY = 0;
        for (const layer of layers) {
          layer.shift = Number.NaN;
          layer.shiftX = Number.NaN;
          layer.progress = Number.NaN;
          layer.node.style.setProperty('--parallax-y', '0px');
          layer.node.style.setProperty('--parallax-x', '0px');
          layer.node.style.setProperty('--layer-progress', '0.5');
          if (layer.rotate) layer.node.style.setProperty('--parallax-rot', '0deg');
          if (layer.scale) layer.node.style.setProperty('--parallax-scale', '1');
        }
      }
      schedule();
    };

    measure();
    if (fine.matches) addEventListener('pointermove', onPointer, { passive: true });
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onResize);
    addEventListener('load', onResize);
    document.addEventListener('visibilitychange', onVisibility);
    reduce.addEventListener('change', onPreference);

    // Content growth (fonts, the experiments grid, dialog state) changes every
    // cached offset, so re-measure whenever the document resizes.
    const settle = new ResizeObserver(onResize);
    settle.observe(document.body);

    document.fonts?.ready.then(() => {
      if (disposed) return;
      measure();
      schedule();
    });

    schedule();

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      removeEventListener('pointermove', onPointer);
      removeEventListener('scroll', onScroll);
      removeEventListener('resize', onResize);
      removeEventListener('load', onResize);
      document.removeEventListener('visibilitychange', onVisibility);
      reduce.removeEventListener('change', onPreference);
      settle.disconnect();
    };
  }, []);
}
