/*
 * Counts visits with Google Analytics, in the same web stream as okthink.ai, so a
 * visit that goes from one site to the other stays one visit. In the reports, the
 * hostname tells the two apart. "This documentation website" in
 * src/content/docs/reference/data-and-access.md tells readers about it: keep them in step.
 */
declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const GA_MEASUREMENT_ID = 'G-ZZHY4GL3BB';

/** Only the public address counts: not development, the browser tests, or Firebase's own addresses. */
const COUNTED_HOST = 'docs.okthink.ai';

export function countVisit() {
  if (location.hostname !== COUNTED_HOST || window.gtag) return;
  const queue: unknown[] = (window.dataLayer ??= []);
  // Google's script ignores arrays, so this must push `arguments` itself.
  window.gtag = function () { queue.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  document.head.append(script);
}
