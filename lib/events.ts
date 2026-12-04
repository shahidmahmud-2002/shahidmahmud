import { site } from "@/config/site";
export const eventNames = [
  "book_meeting",
  "whatsapp_click",
  "email_click",
  "contact_submit",
  "newsletter_subscribe",
  "case_study_view",
  "social_click",
  "outbound_content",
] as const;
export type EventName = (typeof eventNames)[number];
type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push?: Pixel;
};
declare global {
  interface Window {
    dataLayer?: unknown[];
    fbq?: Pixel;
    gtag?: (...args: unknown[]) => void;
  }
}
export function consent() {
  try {
    return localStorage.getItem("sm-tracking") === "yes";
  } catch {
    return false;
  }
}
export const tracking = {
  ga: /^G-[A-Z0-9]+$/.test(site.tracking.ga) ? site.tracking.ga : "",
  gtm: /^GTM-[A-Z0-9]+$/.test(site.tracking.gtm) ? site.tracking.gtm : "",
  pixel: /^\d+$/.test(site.tracking.pixel) ? site.tracking.pixel : "",
};
export function track(event: EventName) {
  if (!consent() || !eventNames.includes(event)) return;
  if (tracking.gtm) window.dataLayer?.push({ event });
  else if (tracking.ga) window.gtag?.("event", event);
  if (tracking.pixel) window.fbq?.("trackCustom", event);
}
