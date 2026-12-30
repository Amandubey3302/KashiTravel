import { useEffect } from 'react';
import client from './client';

const checkInterval = 5000;
const requestTimeout = 3000;

export default function usePackageAvailability(hasLoadedPackages, onUnavailable) {
  useEffect(() => {
    if (!hasLoadedPackages) return;

    let activeRequest;

    async function checkHealth() {
      if (document.hidden || activeRequest) return;
      const request = new AbortController();
      activeRequest = request;
      const timeout = window.setTimeout(() => request.abort(), requestTimeout);

      try {
        const response = await fetch(client.getUri({ url: '/health' }), {
          signal: request.signal,
          cache: 'no-store',
        });
        if (!response.ok || (await response.json()).database !== 'connected') {
          throw new Error('Package backend is unavailable');
        }
      } catch {
        if (activeRequest === request) onUnavailable();
      } finally {
        window.clearTimeout(timeout);
        if (activeRequest === request) activeRequest = undefined;
      }
    }

    const interval = window.setInterval(checkHealth, checkInterval);
    document.addEventListener('visibilitychange', checkHealth);
    window.addEventListener('focus', checkHealth);
    window.addEventListener('pageshow', checkHealth);

    return () => {
      window.clearInterval(interval);
      document.removeEventListener('visibilitychange', checkHealth);
      window.removeEventListener('focus', checkHealth);
      window.removeEventListener('pageshow', checkHealth);
      const request = activeRequest;
      activeRequest = undefined;
      request?.abort();
    };
  }, [hasLoadedPackages, onUnavailable]);
}
