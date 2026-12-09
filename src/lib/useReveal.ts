'use client';

import { useEffect } from 'react';

/**
 * Installs a single IntersectionObserver for every reveal target on the page.
 *
 * Targets are declared with data attributes so markup stays declarative and the
 * observer is created exactly once:
 *   data-reveal            fade + translate
 *   data-reveal="mask"     line-by-line mask reveal (needs .mask-line wrappers)
 *   data-reveal="hero-mask" clip-path curtain for the hero wordmark
 *   data-reveal="scale"    depth reveal for project previews
 *   data-reveal="focus"    blur-to-focus settle for short copy
 *   data-float             decorative typography that fades in with its section
 *
 * Each target is unobserved once it fires, so scrolling back and forth never
 * replays an entrance. The `reveal-enabled` class that hides targets is added
 * before first paint by an inline script in the document head, which keeps the
 * transition from flashing on load.
 *
 * Hero targets are excluded: the hero plays as a timed entrance on load. It
 * also cannot be observed at all, because its clip-path starts fully closed and
 * a fully-clipping clip-path reports a zero intersection ratio.
 */
export function useReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.documentElement.classList.remove('reveal-enabled');
      return;
    }

    const pending = new Set(
      Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-float]')).filter(
        (node) => !node.closest('[data-hero]'),
      ),
    );

    const reveal = (node: HTMLElement) => {
      node.classList.add(node.hasAttribute('data-float') ? 'is-on' : 'is-visible');
      pending.delete(node);
      observer.unobserve(node);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) reveal(entry.target as HTMLElement);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    pending.forEach((node) => observer.observe(node));

    // Safety net for motion the observer cannot sample: anchor jumps, restored
    // scroll positions and fast flings can carry an element from below the fold
    // to above it between two frames, which never reports as intersecting.
    // Anything now fully above the viewport is shown immediately. This runs at
    // most once per frame, only while targets remain, and stops for good once
    // the set empties.
    let queued = 0;
    const catchUp = () => {
      queued = 0;
      if (!pending.size) return;
      for (const node of pending) {
        if (node.getBoundingClientRect().bottom < 0) reveal(node);
      }
      if (!pending.size) removeEventListener('scroll', onScroll);
    };
    const onScroll = () => {
      if (!queued) queued = requestAnimationFrame(catchUp);
    };

    addEventListener('scroll', onScroll, { passive: true });
    catchUp();

    // Two frames: one for the boot class to take effect, one to start the
    // transition from the hidden state.
    const hero = document.querySelectorAll<HTMLElement>('[data-hero] [data-reveal]');
    const heroFrame = requestAnimationFrame(() => {
      requestAnimationFrame(() => hero.forEach((node) => node.classList.add('is-visible')));
    });

    return () => {
      cancelAnimationFrame(heroFrame);
      cancelAnimationFrame(queued);
      removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);
}
