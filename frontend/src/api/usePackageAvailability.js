import { useEffect } from 'react';
import client from './client';

const checkInterval = 30000;
const requestTimeout = 3000;

export default function usePackageAvailability(hasLoadedPackages, onUnavailable) {
  useEffect(() => {
    if (!hasLoadedPackages) return;

    let activeRequest;
    let failedChecks = 0;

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
        const health = await response.json();
        const databaseConnected = health.database === 'connected'
          || health.status === 'online'
          || health.status === 'ok';
        if (!response.ok || !databaseConnected) {
          throw new Error('Package backend is unavailable');
        }
        failedChecks = 0;
      } catch {
        if (activeRequest === request) {
          failedChecks += 1;
          if (failedChecks >= 2) onUnavailable();
        }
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
