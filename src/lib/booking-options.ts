/**
 * Option lists shared by the booking/waitlist forms (client) and the API
 * route's validation (server). Values are stored in Supabase, so keep them
 * stable and in sync with the check constraints in
 * supabase/migrations/0001_booking_requests.sql.
 */
import { isDateNightClubFull, plans, type PlanId } from "@/data/pricing";
import { capabilities, services, type ServiceId } from "@/site.config";

export const REQUEST_TYPES = ["booking", "meet_and_greet", "membership", "waitlist"] as const;
export type RequestType = (typeof REQUEST_TYPES)[number];

export const requestTypeLabels: Record<RequestType, string> = {
  booking: "Book a babysitter",
  meet_and_greet: capabilities.freeMeetAndGreet ? "Free video hello" : "Video hello",
  membership: "Join a plan",
  waitlist: "Overnight (waitlist)",
};

export const SERVICE_VALUES = [
  "date_night",
  "after_school",
  "school_holidays",
  "hotel_babysitting",
  "holiday_cover",
  "not_sure",
] as const satisfies readonly (ServiceId | "not_sure")[];
export type ServiceValue = (typeof SERVICE_VALUES)[number];

export const serviceOptions: { value: ServiceValue; label: string }[] = [
  ...services.map((s) => ({ value: s.id, label: s.name })),
  { value: "not_sure", label: "Not sure yet" },
];

export const PLAN_VALUES = [
  "casual",
  "dnc_monthly",
  "dnc_fortnightly",
  "after_school",
  "pack_10",
  "pack_20",
  "pack_40",
  "holiday_day",
  "holiday_week",
  "week_away",
  "fortnight_away",
  "hotel",
  "trip_ready",
  "gift_date_night",
] as const satisfies readonly PlanId[];

const dncSuffix = isDateNightClubFull ? " (waitlist)" : "";

export const planOptions: { value: PlanId; label: string }[] = [
  { value: "dnc_monthly", label: `${plans.dnc_monthly.name}${dncSuffix}` },
  { value: "dnc_fortnightly", label: `${plans.dnc_fortnightly.name}${dncSuffix}` },
  { value: "after_school", label: plans.after_school.name },
  { value: "pack_10", label: plans.pack_10.name },
  { value: "pack_20", label: plans.pack_20.name },
  { value: "pack_40", label: plans.pack_40.name },
  { value: "holiday_day", label: plans.holiday_day.name },
  { value: "holiday_week", label: plans.holiday_week.name },
  { value: "week_away", label: plans.week_away.name },
  { value: "fortnight_away", label: plans.fortnight_away.name },
  { value: "hotel", label: plans.hotel.name },
  { value: "trip_ready", label: "Trip-Ready Session" },
  { value: "gift_date_night", label: "Gift a Date Night voucher" },
  { value: "casual", label: "Casual (pay as you go)" },
];

/**
 * Sensible start time and length per service, so a deep link like
 * ?service=school_holidays opens at 8:30am for 8 hours, not 6pm for 4.
 */
export const serviceDefaults: Record<ServiceValue, { start: string; hours: number }> = {
  date_night: { start: "18:30", hours: 4 },
  after_school: { start: "15:00", hours: 3 },
  school_holidays: { start: "08:30", hours: 8 },
  hotel_babysitting: { start: "18:00", hours: 4 },
  holiday_cover: { start: "09:00", hours: 3 },
  not_sure: { start: "18:00", hours: 4 },
};

export const HOW_HEARD_VALUES = [
  "google_search",
  "google_maps",
  "ai_assistant",
  "friend_family",
  "hotel_concierge",
  "social",
  "other",
] as const;
export type HowHeard = (typeof HOW_HEARD_VALUES)[number];

export const howHeardOptions: { value: HowHeard; label: string }[] = [
  { value: "google_search", label: "Google search" },
  { value: "google_maps", label: "Google Maps" },
  { value: "ai_assistant", label: "AI assistant (ChatGPT, Gemini, Copilot, Perplexity…)" },
  { value: "friend_family", label: "Friend or family" },
  { value: "hotel_concierge", label: "Hotel or concierge" },
  { value: "social", label: "Social media" },
  { value: "other", label: "Other" },
];

export const PREFERRED_CONTACT_VALUES = ["email", "phone", "text", "whatsapp"] as const;

/** Video first (and the default): no unpaid travel, and visiting families can meet before they fly in. */
export const MEETING_PLACE_VALUES = ["video", "first_booking", "nearby"] as const;
export const meetingPlaceOptions = [
  { value: "video", label: "Video call" },
  { value: "first_booking", label: "In person: I arrive 20 minutes early to our first booking" },
  { value: "nearby", label: "A park or café nearby" },
] as const;

export const OFFER_VALUES = ["founding"] as const;
export type OfferValue = (typeof OFFER_VALUES)[number];

export const WEEKDAY_VALUES = ["mon", "tue", "wed", "thu", "fri"] as const;
export type Weekday = (typeof WEEKDAY_VALUES)[number];
export const weekdayOptions: { value: Weekday; label: string }[] = [
  { value: "mon", label: "Mon" },
  { value: "tue", label: "Tue" },
  { value: "wed", label: "Wed" },
  { value: "thu", label: "Thu" },
  { value: "fri", label: "Fri" },
];

export const PREFERRED_NIGHT_VALUES = ["fri", "sat", "weeknight"] as const;
export const preferredNightOptions = [
  { value: "fri", label: "Friday" },
  { value: "sat", label: "Saturday" },
  { value: "weeknight", label: "A weeknight" },
] as const;

export const MINDER_VALUES = ["grandparent", "relative", "other"] as const;
export const minderOptions = [
  { value: "grandparent", label: "Grandparent" },
  { value: "relative", label: "Another relative" },
  { value: "other", label: "Someone else" },
] as const;

export const TRIP_REGION_VALUES = ["australia", "nz", "asia", "europe", "americas", "other"] as const;
export const tripRegionOptions = [
  { value: "australia", label: "Australia" },
  { value: "nz", label: "New Zealand" },
  { value: "asia", label: "Asia" },
  { value: "europe", label: "Europe" },
  { value: "americas", label: "The Americas" },
  { value: "other", label: "Somewhere else" },
] as const;

/* Waitlist-only fields (docs/research/future-scale.md Appendix A §4) */

export const SERVICE_INTEREST_VALUES = [
  "overnight_parents_home",
  "overnight_parents_away",
  "live_in_while_away",
  "travel_nanny",
  "other",
] as const;
export const serviceInterestOptions = [
  { value: "overnight_parents_home", label: "Overnight care while we're home (e.g. a newborn)" },
  { value: "overnight_parents_away", label: "Overnight care while we're away" },
  { value: "live_in_while_away", label: "Live-in care while we travel" },
  { value: "travel_nanny", label: "A nanny who travels with us" },
  { value: "other", label: "Something else" },
] as const;

export const ADULT_AT_HOME_VALUES = ["yes", "partly", "no"] as const;
export const adultAtHomeOptions = [
  { value: "yes", label: "Yes, a grandparent or relative is staying" },
  { value: "partly", label: "Partly" },
  { value: "no", label: "No" },
] as const;

export const BUDGET_BAND_VALUES = ["under_150", "150_250", "250_350", "350_plus", "not_sure"] as const;
export const budgetBandOptions = [
  { value: "under_150", label: "Under $150 a night" },
  { value: "150_250", label: "$150–250 a night" },
  { value: "250_350", label: "$250–350 a night" },
  { value: "350_plus", label: "$350+ a night" },
  { value: "not_sure", label: "Not sure" },
] as const;

export const BOOKING_HOURS = [3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 7.5, 8, 9, 10, 11, 12] as const;

/** Normalise ?service= values: accepts "holiday-cover" or "holiday_cover". */
export function parseServiceParam(value: string | undefined | null): ServiceValue | undefined {
  if (!value) return undefined;
  const id = value.replace(/-/g, "_");
  return (SERVICE_VALUES as readonly string[]).includes(id) ? (id as ServiceValue) : undefined;
}

export function parsePlanParam(value: string | undefined | null): PlanId | undefined {
  if (!value) return undefined;
  const id = value.replace(/-/g, "_");
  return (PLAN_VALUES as readonly string[]).includes(id) ? (id as PlanId) : undefined;
}

export function parseOfferParam(value: string | undefined | null): OfferValue | undefined {
  return value && (OFFER_VALUES as readonly string[]).includes(value) ? (value as OfferValue) : undefined;
}

export function parseTypeParam(value: string | undefined | null): RequestType | undefined {
  if (!value) return undefined;
  const id = value.replace(/-/g, "_");
  return (REQUEST_TYPES as readonly string[]).includes(id) ? (id as RequestType) : undefined;
}

/** Child age without names: years + months. */
export interface ChildAge {
  years: number;
  months: number;
}

/** Marketing attribution captured in sessionStorage (no PII). */
export interface Attribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_term?: string;
  utm_content?: string;
  landing_page?: string;
  referrer?: string;
  /** ?ref= on the landing URL: who referred the family (prefills the referral field). */
  ref?: string;
}

/** What the API returns. */
export type BookingResponse =
  | { ok: true }
  | { ok: false; fallback?: boolean; errors?: Record<string, string>; message?: string };
