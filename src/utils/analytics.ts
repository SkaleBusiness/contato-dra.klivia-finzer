declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

let initialized = false;

/**
 * Inicializa Meta Pixel e Google Analytics caso os IDs estejam configurados
 * nas variáveis de ambiente (VITE_META_PIXEL_ID / VITE_GA_MEASUREMENT_ID).
 */
export function initAnalytics(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const metaPixelId = import.meta.env.VITE_META_PIXEL_ID as string | undefined;
  const gaId = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

  if (metaPixelId && !window.fbq) {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    document.head.appendChild(script);

    const fbqStub = function (...args: unknown[]) {
      (fbqStub as { queue?: unknown[][] }).queue =
        (fbqStub as { queue?: unknown[][] }).queue || [];
      (fbqStub as { queue?: unknown[][] }).queue!.push(args);
    };
    window.fbq = fbqStub;
    window.fbq('init', metaPixelId);
    window.fbq('track', 'PageView');
  }

  if (gaId && !window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function (...args: unknown[]) {
      window.dataLayer?.push(args as unknown as Record<string, unknown>);
    };
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(script);

    window.gtag('js', new Date());
    window.gtag('config', gaId);
  }
}

/**
 * Rastreamento individual dos cliques nos botões para Meta Pixel, GA4 e GTM.
 */
export function trackBioLinkClick(
  eventName: string,
  label: string,
  destinationUrl: string
): void {
  if (typeof window === 'undefined') return;

  if (typeof window.fbq === 'function') {
    window.fbq('trackCustom', eventName, {
      button_label: label,
      destination: destinationUrl,
    });
    if (eventName === 'click_agendamento_whatsapp') {
      window.fbq('track', 'Contact', { content_name: label });
    }
  }

  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_category: 'bio_link',
      event_label: label,
      link_url: destinationUrl,
    });
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      button_label: label,
      destination_url: destinationUrl,
    });
  }
}
