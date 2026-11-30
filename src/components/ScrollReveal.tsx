import { useLayoutEffect } from 'react';

/**
 * Global scroll-reveal engine. Content blocks fade + slide + scale into view as they enter the
 * viewport, staggered by sibling order. Pure opacity/transform (GPU-composited) with a hard
 * safety net so nothing can ever stay hidden. Mounted once at the app root; it watches the DOM
 * (MutationObserver) so it also covers SPA route changes and async-loaded content — no router
 * context needed. Fully disabled under prefers-reduced-motion.
 */
const SELECTOR = ['[data-reveal]', 'main section', '.tile', '.info-panel'].join(',');

export function ScrollReveal() {
  useLayoutEffect(() => {
    if (typeof window === 'undefined') return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    if (reduce || !('IntersectionObserver' in window) || !('MutationObserver' in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('reveal-in');
            io.unobserve(e.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    );

    const tag = () => {
      const byParent = new Map<Element, HTMLElement[]>();
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        if (el.dataset.revealReady) return;
        el.dataset.revealReady = '1';
        el.classList.add('reveal-init');
        const p = el.parentElement;
        if (!p) return;
        const arr = byParent.get(p) ?? [];
        arr.push(el);
        byParent.set(p, arr);
      });
      byParent.forEach((arr) => {
        arr.forEach((el, i) => {
          el.style.setProperty('--reveal-delay', `${Math.min(i, 6) * 65}ms`);
          io.observe(el);
        });
      });
    };

    // Debounce DOM-change rescans to one per frame (keeps it cheap on busy pages).
    let scheduled = false;
    const schedule = () => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        tag();
      });
    };

    tag();
    const mo = new MutationObserver(schedule);
    mo.observe(document.body, { childList: true, subtree: true });

    // Safety: whatever happens, never leave content invisible.
    const revealAll = () =>
      document.querySelectorAll<HTMLElement>('.reveal-init').forEach((el) => el.classList.add('reveal-in'));
    const safety = window.setTimeout(revealAll, 2600);
    // If the tab is hidden on load, IO won't fire — reveal when it becomes visible.
    const onVis = () => {
      if (document.visibilityState === 'visible') revealAll();
    };
    document.addEventListener('visibilitychange', onVis);

    return () => {
      io.disconnect();
      mo.disconnect();
      clearTimeout(safety);
      document.removeEventListener('visibilitychange', onVis);
    };
  }, []);

  return null;
}
