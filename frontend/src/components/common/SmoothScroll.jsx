import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

export default function SmoothScroll({ children }) {
  const location = useLocation();

  useEffect(() => {
    // Avoid running Lenis inside admin dashboard to prevent table/sidebar hijacking
    if (location.pathname.startsWith('/admin')) {
      window.scrollTo(0, 0);
      return;
    }

    let lenis;
    let animId;

    try {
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

      // Scroll top smoothly on navigation
      lenis.scrollTo(0, { immediate: true });
    } catch (e) {
      console.warn('Smooth scroll initialization fallback', e);
    }

    return () => {
      if (animId) cancelAnimationFrame(animId);
      if (lenis) lenis.destroy();
    };
  }, [location.pathname]);

  return <>{children}</>;
}

