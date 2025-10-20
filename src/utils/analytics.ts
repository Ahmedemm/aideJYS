declare global {
  interface Window {
    plausible?: (event: string, opts?: { props?: Record<string, any> }) => void;
  }
}

export function initPlausible() {
  const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined;
  if (!domain) return;
  if (document.querySelector('script[data-plausible]')) return;
  const s = document.createElement('script');
  s.defer = true;
  s.setAttribute('data-domain', domain);
  s.setAttribute('data-plausible', 'true');
  s.src = 'https://plausible.io/js/script.js';
  document.head.appendChild(s);
}

export function track(event: string, props?: Record<string, any>) {
  try {
    window.plausible?.(event, props ? { props } : undefined);
  } catch {}
}
