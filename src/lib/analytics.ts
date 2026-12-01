/**
 * Privacy-friendly analytics events. Never pass personal details (names,
 * emails, phone numbers, children's ages, free text).
 *
 * No analytics provider is installed yet. Events go to window.dataLayer if a
 * tag manager adds one, and to Vercel Web Analytics if `window.va` exists.
 * Otherwise this is a no-op.
 */
type EventProps = Record<string, string | number | boolean | string[]>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    va?: (event: "event", payload: { name: string; data?: Record<string, unknown> }) => void;
  }
}

export function track(event: string, props: EventProps = {}): void {
  if (typeof window === "undefined") return;
  try {
    window.dataLayer?.push({ event, ...props });
    window.va?.("event", { name: event, data: props });
  } catch {
    // Analytics must never break the page.
  }
}
