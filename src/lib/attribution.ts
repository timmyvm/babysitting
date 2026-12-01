/**
 * First-touch attribution (UTM tags, landing page, referrer) kept in
 * sessionStorage so the booking form can send it as hidden fields. Contains
 * no personal details. Used to measure where families come from, including
 * AI assistants (docs/research/future-scale.md §4.6).
 */
import type { Attribution } from "@/lib/booking-options";

const KEY = "mb_attribution";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;

function clip(value: string | null | undefined, max = 500): string | undefined {
  return value ? value.slice(0, max) : undefined;
}

/** Call once per page load; only the first page of the session is stored. */
export function captureAttribution(): void {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const url = new URL(window.location.href);
    const data: Attribution = {
      landing_page: clip(url.pathname + url.search),
      referrer: clip(document.referrer && !document.referrer.startsWith(url.origin) ? document.referrer : ""),
    };
    for (const k of UTM_KEYS) data[k] = clip(url.searchParams.get(k), 200);
    // ?ref=Sam: who referred this family. Prefills "Who referred you?" on the form.
    data.ref = clip(url.searchParams.get("ref"), 100);
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // Private mode or storage blocked: attribution is optional.
  }
}

export function readAttribution(): Attribution {
  try {
    const raw = sessionStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as Attribution;
  } catch {
    // ignore
  }
  try {
    return { landing_page: clip(window.location.pathname), referrer: clip(document.referrer) };
  } catch {
    return {};
  }
}
