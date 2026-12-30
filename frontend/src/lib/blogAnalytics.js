export function blogEvent(event, slug, details = {}) {
  if (typeof window === 'undefined') return;
  window.dataLayer?.push({ event, blog_slug: slug, ...details });
}
