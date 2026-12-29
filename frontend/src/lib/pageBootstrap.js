export function readPageBootstrap() {
  if (typeof document === 'undefined') return {};

  const element = document.getElementById('page-bootstrap');
  if (!element?.textContent) return {};

  try {
    const value = JSON.parse(element.textContent);
    return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}
