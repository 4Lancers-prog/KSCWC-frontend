import { type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Smooth crossfade between routes (opacity only, so it layers cleanly with the per-element
 * scroll-reveals). Keyed by pathname so each page fades in. Disabled under prefers-reduced-motion.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return (
    <div key={pathname} className="animate-page">
      {children}
    </div>
  );
}
