/**
 * Stripe Payment Links (no code needed: create them in the Stripe dashboard).
 *
 * SERVER ONLY and never shown on the website. Melody checks she's free
 * first, then pastes the right link into her confirmation. The notification
 * email includes the matching link so it's one tap away.
 *
 * Once any link exists, set pricing.cardPayments = true (src/data/pricing.ts)
 * so the site says "Card, PayID or bank transfer". Same price whichever way
 * families pay: card surcharges are banned from 1 October 2026.
 *
 * TODO(Melody): paste each https://buy.stripe.com/... link as you create it.
 */
import type { PlanId } from "@/data/pricing";

export const paymentLinks = {
  /** Hotel bookings: a per-hour link (quantity = hours) for overseas visitors without PayID. */
  hotel_hour: "",
  week_away_deposit: "",
  fortnight_away_deposit: "",
  holiday_week_deposit: "",
  /** Launch the Date Night Club only with subscription links, so billing, receipts and cancelling are automatic. */
  dnc_monthly: "",
  dnc_fortnightly: "",
  gift_date_night: "",
};

const byPlan: Partial<Record<PlanId, keyof typeof paymentLinks>> = {
  hotel: "hotel_hour",
  week_away: "week_away_deposit",
  fortnight_away: "fortnight_away_deposit",
  holiday_week: "holiday_week_deposit",
  dnc_monthly: "dnc_monthly",
  dnc_fortnightly: "dnc_fortnightly",
  gift_date_night: "gift_date_night",
};

/** The payment link for a request's plan or service, if Melody has created one. */
export function paymentLinkFor(plan?: string | null, service?: string | null): string | undefined {
  const key = (plan && byPlan[plan as PlanId]) || (service === "hotel_babysitting" ? "hotel_hour" : undefined);
  return key ? paymentLinks[key] || undefined : undefined;
}
