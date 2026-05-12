// Lightweight analytics dispatcher.
// Forwards events to any provider that's loaded on the page:
// - Google Analytics / GTM (window.dataLayer + gtag)
// - Plausible (window.plausible)
// - Umami (window.umami)
// Always logs in dev so you can verify clicks immediately.

type Props = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    plausible?: (event: string, options?: { props?: Props }) => void;
    umami?: { track: (event: string, props?: Props) => void };
  }
}

export function trackEvent(event: string, props: Props = {}) {
  if (typeof window === "undefined") return;

  const payload = { event, ...props };

  try {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(payload);
    window.gtag?.("event", event, props);
    window.plausible?.(event, { props });
    window.umami?.track(event, props);
  } catch {
    /* never break UX for analytics */
  }

  if (import.meta.env.DEV) {
    // eslint-disable-next-line no-console
    console.info("[analytics]", event, props);
  }
}
