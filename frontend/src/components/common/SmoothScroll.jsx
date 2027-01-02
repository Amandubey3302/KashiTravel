import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function SmoothScroll({ children }) {
  const location = useLocation();

  useEffect(() => {
    if (/^\/blog(?:\/|$)/.test(location.pathname)) {
      if (!window.location.hash) window.scrollTo(0, 0);
      return;
    }
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return <>{children}</>;
}

