import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function SmoothScroll({ children }) {
  const location = useLocation();

  useEffect(() => {
    if (/^\/blog(?:\/|$)/.test(location.pathname)) {
      if (!window.location.hash) window.scrollTo(0, 0);
      return;
    }
    if (location.pathname.startsWith('/admin') || window.matchMedia('(max-width: 767px)').matches) {
      window.scrollTo(0, 0);
      return;
    }

    let disposed = false;
    let lenis;
    let animId;

    import('lenis')
      .then(({ default: Lenis }) => {
        if (disposed) return;

        lenis = new Lenis({
          duration: 1.1,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 0.9,
        });

        function raf(time) {
          lenis.raf(time);
          animId = requestAnimationFrame(raf);
        }

        animId = requestAnimationFrame(raf);
        lenis.scrollTo(0, { immediate: true });
      })
      .catch((error) => {
        console.error('Failed to initialize smooth scrolling:', error);
      });

    return () => {
      disposed = true;
      if (animId) cancelAnimationFrame(animId);
      if (lenis) lenis.destroy();
    };
  }, [location.pathname]);

  return <>{children}</>;
}

