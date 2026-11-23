/**
 * ga-events.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * GA4 event tracking utilities for John Enterprises.
 *
 * Tracks:
 *   call_click      — user taps a tel: link
 *   whatsapp_click  — user taps a WhatsApp link
 *   form_submit     — user submits an enquiry form
 *
 * Each event includes: page_path, service (optional), area (optional).
 *
 * Usage (in a client component):
 *   import { trackCallClick } from "@/components/ui/ga-events"
 *   <a href="tel:..." onClick={() => trackCallClick("/location/coimbatore", "balcony-safety-nets", "saravanampatti")}>
 * ─────────────────────────────────────────────────────────────────────────────
 */

declare global {
  interface Window {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    gtag?: (...args: any[]) => void;
  }
}

function sendEvent(
  eventName: string,
  params: Record<string, string | undefined>
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    // Filter out undefined values
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== undefined)
    );
    window.gtag("event", eventName, cleanParams);
  }
}

/**
 * Track a call button click.
 * @param pagePath  - e.g. "/location/coimbatore/balcony-safety-nets"
 * @param service   - e.g. "balcony-safety-nets" (optional)
 * @param area      - e.g. "saravanampatti" (optional)
 */
export function trackCallClick(
  pagePath: string,
  service?: string,
  area?: string
) {
  sendEvent("call_click", {
    page_path: pagePath,
    service: service,
    area: area,
  });
}

/**
 * Track a WhatsApp button click.
 * @param pagePath  - e.g. "/location/coimbatore"
 * @param service   - e.g. "invisible-grills" (optional)
 * @param area      - e.g. "rs-puram" (optional)
 */
export function trackWhatsAppClick(
  pagePath: string,
  service?: string,
  area?: string
) {
  sendEvent("whatsapp_click", {
    page_path: pagePath,
    service: service,
    area: area,
  });
}

/**
 * Track an enquiry form submission.
 * @param pagePath  - e.g. "/contact"
 * @param service   - the service selected in the form (optional)
 * @param area      - the locality entered in the form (optional)
 */
export function trackFormSubmit(
  pagePath: string,
  service?: string,
  area?: string
) {
  sendEvent("form_submit", {
    page_path: pagePath,
    service: service,
    area: area,
  });
}
