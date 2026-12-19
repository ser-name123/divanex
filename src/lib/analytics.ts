/**
 * Thin, SSR-safe wrapper over the Google tag.
 *
 * The GA loader (see GoogleAnalytics.tsx) defines `window.gtag`. Everything
 * here is a no-op until it does — on the server, before the tag loads, on the
 * admin console (where the tag is deliberately absent), and on any deploy whose
 * site settings clear the measurement id. So callers never have to guard; they
 * just name the conversion and pass its parameters.
 */

type EventParams = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    gtag?: (command: string, ...args: unknown[]) => void;
  }
}

/** Report a GA4 event if (and only if) the tag is live. */
export function trackEvent(name: string, params: EventParams = {}): void {
  if (typeof window === "undefined") return;
  const gtag = window.gtag;
  if (typeof gtag !== "function") return;
  gtag("event", name, params);
}

export {};
