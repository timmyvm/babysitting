/**
 * Server-side validation for /api/booking (booking, meet-and-greet,
 * membership and waitlist requests). Mirrors the check constraints in
 * supabase/migrations/0001_booking_requests.sql.
 *
 * Privacy: children's ages only, never names or medical details.
 */
import { z } from "zod";
import { pricing } from "@/data/pricing";
import {
  ADULT_AT_HOME_VALUES,
  BUDGET_BAND_VALUES,
  HOW_HEARD_VALUES,
  MEETING_PLACE_VALUES,
  MINDER_VALUES,
  OFFER_VALUES,
  PLAN_VALUES,
  PREFERRED_CONTACT_VALUES,
  PREFERRED_NIGHT_VALUES,
  SERVICE_INTEREST_VALUES,
  SERVICE_VALUES,
  TRIP_REGION_VALUES,
  WEEKDAY_VALUES,
} from "@/lib/booking-options";
import { addDays } from "@/lib/calculator";
import { estimateRequest, type Estimate } from "@/lib/estimate";
import { location } from "@/site.config";

/** Today's date in Melbourne as YYYY-MM-DD (request time, never cached). */
export function melbourneToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: location.timeZone }).format(now);
}

/** Yesterday in Melbourne: one day of slack for families in other time zones. */
const earliestDate = () => addDays(melbourneToday(), -1);
const PAST_DATE = "That date has already passed. Please choose a future date.";

const trimmed = (max: number, required = "Please fill this in.") =>
  z.string({ error: required }).trim().max(max, { error: `Keep this under ${max} characters.` });
const optionalText = (max: number) =>
  trimmed(max)
    .optional()
    .transform((v) => (v ? v : undefined));

const isoDate = z.iso
  .date({ error: "Choose a valid date." })
  .refine((d) => d >= earliestDate(), { error: PAST_DATE });
const optionalDate = z
  .union([isoDate, z.literal("")])
  .optional()
  .transform((v) => (v ? v : undefined));

/** Australian mobile (04xx xxx xxx / +61 4xx…) or an international number with its country code. */
export function isValidMobile(value: string): boolean {
  const d = value.replace(/[\s().-]/g, "");
  return /^04\d{8}$/.test(d) || /^\+?614\d{8}$/.test(d) || /^\+(?!61)\d{7,15}$/.test(d);
}
const MOBILE_HINT = "Use an Australian mobile (04xx xxx xxx), or include your country code if you're visiting (+44…).";

const requiredPhone = z
  .string({ error: "Please add your mobile so I can text to confirm." })
  .trim()
  .min(1, { error: "Please add your mobile so I can text to confirm." })
  .max(30)
  .refine(isValidMobile, { error: MOBILE_HINT });

const optionalPhone = z
  .string()
  .trim()
  .max(30)
  .refine((v) => v === "" || isValidMobile(v), { error: MOBILE_HINT })
  .optional()
  .transform((v) => (v ? v : undefined));

const weekdays = z.array(z.enum(WEEKDAY_VALUES)).max(5).optional();

const childAge = z.object({
  years: z.number().int().min(0).max(17),
  months: z.number().int().min(0).max(11),
});

const attribution = z
  .object({
    utm_source: optionalText(200),
    utm_medium: optionalText(200),
    utm_campaign: optionalText(200),
    utm_term: optionalText(200),
    utm_content: optionalText(200),
    landing_page: optionalText(500),
    referrer: optionalText(500),
  })
  .partial()
  .optional();

const contactFields = {
  parent_name: trimmed(100, "Please tell me your name.").min(1, { error: "Please tell me your name." }),
  email: z.email({ error: "Please enter a valid email address." }).max(254),
  phone: requiredPhone,
  preferred_contact: z.enum(PREFERRED_CONTACT_VALUES).optional(),
  how_heard: z.enum(HOW_HEARD_VALUES).optional(),
  /** Who referred the family (first name), for the "give an hour, get an hour" credit. */
  referred_by: optionalText(100),
  notes: optionalText(2000),
  consent: z.literal(true, { error: "Please agree to how your details are used." }),
  attribution,
};

/** The waitlist doesn't need a mobile. */
const waitlistContactFields = { ...contactFields, phone: optionalPhone };

const children = z
  .array(childAge, { error: "Add each child's age." })
  .min(1, { error: "Add at least one child's age." })
  .max(pricing.maxChildren + 2, { error: "For larger groups, tell me in the notes." });

const suburb = trimmed(100, "Tell me your suburb (or hotel area).").min(2, {
  error: "Tell me your suburb (or hotel area).",
});

const bookingRequest = z
  .object({
    request_type: z.literal("booking"),
    service: z.enum(SERVICE_VALUES, { error: "Choose a service." }),
    plan: z.enum(PLAN_VALUES).optional(),
    preferred_date: optionalDate,
    start_time: z
      .union([z.iso.time({ precision: -1, error: "Choose a start time." }), z.literal("")])
      .optional()
      .transform((v) => (v ? v : undefined)),
    hours: z.number().min(1).max(24).optional(),
    children_ages: children,
    suburb,
    trip_start: optionalDate,
    trip_end: optionalDate,
    minder: z.enum(MINDER_VALUES).optional(),
    trip_region: z.enum(TRIP_REGION_VALUES).optional(),
    /** Trips: a paid date night or trial session while the parents are still home. */
    trial_before_trip: z.boolean().optional(),
    trial_date: optionalDate,
    /** Holiday Week: the Monday it starts and the days needed. */
    week_start: optionalDate,
    days: weekdays,
    offer: z.enum(OFFER_VALUES).optional(),
    ...contactFields,
  })
  .superRefine((data, ctx) => {
    if (data.plan === "holiday_week") {
      if (!data.week_start) ctx.addIssue({ code: "custom", path: ["week_start"], message: "Which week?" });
      return;
    }
    if (data.service === "holiday_cover") {
      if (!data.trip_start) ctx.addIssue({ code: "custom", path: ["trip_start"], message: "When do you leave?" });
      if (!data.trip_end) ctx.addIssue({ code: "custom", path: ["trip_end"], message: "When are you back?" });
      if (data.trip_start && data.trip_end && data.trip_end < data.trip_start) {
        ctx.addIssue({ code: "custom", path: ["trip_end"], message: "Your return date is before you leave." });
      }
    } else {
      if (!data.preferred_date) ctx.addIssue({ code: "custom", path: ["preferred_date"], message: "Choose a date." });
      if (!data.start_time) ctx.addIssue({ code: "custom", path: ["start_time"], message: "Choose a start time." });
      if (!data.hours) ctx.addIssue({ code: "custom", path: ["hours"], message: "How many hours?" });
    }
  });

const meetRequest = z.object({
  request_type: z.literal("meet_and_greet"),
  service: z.enum(SERVICE_VALUES).optional(),
  meeting_place: z.enum(MEETING_PLACE_VALUES).optional(),
  preferred_date: optionalDate,
  children_ages: children,
  suburb,
  offer: z.enum(OFFER_VALUES).optional(),
  ...contactFields,
});

const membershipRequest = z.object({
  request_type: z.literal("membership"),
  plan: z.enum(PLAN_VALUES, { error: "Choose a plan." }),
  service: z.enum(SERVICE_VALUES).optional(),
  preferred_date: optionalDate,
  children_ages: children,
  suburb,
  /** After-School Regular: which afternoons, and where the school or kinder is. */
  days: weekdays,
  school_suburb: optionalText(100),
  /** Date Night Club: the night that usually suits. */
  preferred_night: z.enum(PREFERRED_NIGHT_VALUES).optional(),
  /** Gift voucher: who it's for (first names or "the Smith family"). */
  gift_for: optionalText(100),
  offer: z.enum(OFFER_VALUES).optional(),
  ...contactFields,
});

const waitlistRequest = z
  .object({
    request_type: z.literal("waitlist"),
    service_interest: z
      .array(z.enum(SERVICE_INTEREST_VALUES), { error: "Tick at least one kind of care." })
      .min(1, { error: "Tick at least one kind of care." }),
    service_interest_other: optionalText(200),
    start_date: optionalDate,
    end_date: optionalDate,
    dates_not_set: z.boolean().optional(),
    nights: z.number().int().min(1).max(365).optional(),
    children_ages: children,
    visiting_melbourne: z.boolean().optional(),
    suburb,
    adult_at_home: z.enum(ADULT_AT_HOME_VALUES).optional(),
    trip_region: z.enum(TRIP_REGION_VALUES).optional(),
    budget_band: z.enum(BUDGET_BAND_VALUES).optional(),
    marketing_opt_in: z.boolean().optional(),
    /** "Meanwhile, quote me daytime help for these dates": also files a holiday_cover booking request. */
    quote_daytime: z.boolean().optional(),
    ...waitlistContactFields,
  })
  .superRefine((data, ctx) => {
    if (!data.dates_not_set && !data.start_date) {
      ctx.addIssue({
        code: "custom",
        path: ["start_date"],
        message: "Add a start date, or tick “I don't have dates yet”.",
      });
    }
    if (data.start_date && data.end_date && data.end_date < data.start_date) {
      ctx.addIssue({ code: "custom", path: ["end_date"], message: "The end date is before the start date." });
    }
    if (data.quote_daytime && (data.dates_not_set || !data.start_date || !data.end_date)) {
      ctx.addIssue({
        code: "custom",
        path: ["end_date"],
        message: "Add your start and end dates so I can quote daytime help.",
      });
    }
  });

export const bookingRequestSchema = z.discriminatedUnion("request_type", [
  bookingRequest,
  meetRequest,
  membershipRequest,
  waitlistRequest,
]);

export type BookingRequestInput = z.infer<typeof bookingRequestSchema>;

/** Row shape for public.booking_requests. Admin-only columns (outcome, lost_reason) are never set here. */
export interface BookingRequestRow {
  request_type: BookingRequestInput["request_type"];
  service: string | null;
  plan: string | null;
  parent_name: string;
  email: string;
  phone: string | null;
  preferred_contact: string | null;
  suburb: string;
  preferred_date: string | null;
  start_time: string | null;
  hours: number | null;
  children_count: number;
  children_ages: { years: number; months: number }[];
  notes: string | null;
  how_heard: string | null;
  consent: true;
  marketing_opt_in: boolean;
  details: Record<string, unknown>;
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  utm_term: string | null;
  utm_content: string | null;
  landing_page: string | null;
  referrer: string | null;
}

function nightsBetween(start?: string, end?: string): number | undefined {
  if (!start || !end) return undefined;
  const ms = Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`);
  return Number.isFinite(ms) && ms >= 0 ? Math.round(ms / 86_400_000) : undefined;
}

/** Drops undefined values so jsonb stays tidy. */
function compact(obj: Record<string, unknown>): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== "" && !(Array.isArray(v) && v.length === 0)),
  );
}

/** True when Melody has listed her suburbs and this one isn't on the list. */
export function isOutOfArea(suburb: string): boolean | undefined {
  if (!location.serviceAreas.length) return undefined;
  const s = suburb.trim().toLowerCase();
  return !location.serviceAreas.some((a) => s.includes(a.toLowerCase()));
}

function quoteDetails(estimate: Estimate | null) {
  return estimate
    ? {
        quoted_total: estimate.total,
        quote_per: estimate.per,
        quote_lines: estimate.lines.map((l) => ({ label: l.label, amount: l.amount })),
      }
    : {};
}

/** The price estimate for a validated request (also shown live on the form). */
export function estimateFor(input: BookingRequestInput): Estimate | null {
  if (input.request_type === "waitlist" || input.request_type === "meet_and_greet") return null;
  if (input.request_type === "membership") {
    return estimateRequest({
      request_type: input.request_type,
      plan: input.plan,
      children: input.children_ages.length,
      days: input.days?.length,
      offer: input.offer,
    });
  }
  return estimateRequest({
    request_type: input.request_type,
    service: input.service,
    plan: input.plan,
    preferred_date: input.preferred_date,
    start_time: input.start_time,
    hours: input.hours,
    children: input.children_ages.length,
    offer: input.offer,
  });
}

/**
 * Rows for public.booking_requests. Usually one; a waitlist request that also
 * asks for a daytime quote adds a holiday_cover booking request, so Melody
 * gets a lead she can actually say yes to.
 */
export function toRows(input: BookingRequestInput): BookingRequestRow[] {
  const a = input.attribution ?? {};
  const estimate = estimateFor(input);
  const common = {
    request_type: input.request_type,
    parent_name: input.parent_name,
    email: input.email.toLowerCase(),
    phone: input.phone ?? null,
    preferred_contact: input.preferred_contact ?? null,
    suburb: input.suburb,
    children_count: input.children_ages.length,
    children_ages: input.children_ages,
    notes: input.notes ?? null,
    how_heard: input.how_heard ?? null,
    consent: true as const,
    utm_source: a.utm_source ?? null,
    utm_medium: a.utm_medium ?? null,
    utm_campaign: a.utm_campaign ?? null,
    utm_term: a.utm_term ?? null,
    utm_content: a.utm_content ?? null,
    landing_page: a.landing_page ?? null,
    referrer: a.referrer ?? null,
  };
  const shared = {
    referred_by: input.referred_by,
    out_of_area: isOutOfArea(input.suburb),
    ...quoteDetails(estimate),
  };

  switch (input.request_type) {
    case "booking": {
      const isTrip = input.service === "holiday_cover";
      const isWeek = input.plan === "holiday_week";
      return [
        {
          ...common,
          service: input.service,
          plan: input.plan ?? null,
          preferred_date: isWeek
            ? (input.week_start ?? null)
            : isTrip
              ? (input.trip_start ?? null)
              : (input.preferred_date ?? null),
          start_time: isTrip ? null : (input.start_time ?? null),
          hours: isTrip ? null : (input.hours ?? null),
          marketing_opt_in: false,
          details: compact({
            ...shared,
            offer: input.offer,
            week_start: isWeek ? input.week_start : undefined,
            days: input.days,
            ...(isTrip
              ? {
                  trip_start: input.trip_start,
                  trip_end: input.trip_end,
                  trip_nights: nightsBetween(input.trip_start, input.trip_end),
                  minder: input.minder,
                  trip_region: input.trip_region,
                  trial_before_trip: input.trial_before_trip,
                  trial_date: input.trial_before_trip ? input.trial_date : undefined,
                }
              : {}),
          }),
        },
      ];
    }
    case "meet_and_greet":
      return [
        {
          ...common,
          service: input.service ?? null,
          plan: null,
          preferred_date: input.preferred_date ?? null,
          start_time: null,
          hours: null,
          marketing_opt_in: false,
          details: compact({ ...shared, meeting_place: input.meeting_place, offer: input.offer }),
        },
      ];
    case "membership":
      return [
        {
          ...common,
          service: input.service ?? null,
          plan: input.plan,
          preferred_date: input.preferred_date ?? null,
          start_time: null,
          hours: null,
          marketing_opt_in: false,
          details: compact({
            ...shared,
            offer: input.offer,
            days: input.days,
            school_suburb: input.school_suburb,
            preferred_night: input.preferred_night,
            gift_for: input.gift_for,
          }),
        },
      ];
    case "waitlist": {
      const waitlist: BookingRequestRow = {
        ...common,
        service: null,
        plan: null,
        preferred_date: input.dates_not_set ? null : (input.start_date ?? null),
        start_time: null,
        hours: null,
        marketing_opt_in: input.marketing_opt_in ?? false,
        details: compact({
          ...shared,
          service_interest: input.service_interest,
          service_interest_other: input.service_interest_other,
          start_date: input.start_date,
          end_date: input.end_date,
          dates_not_set: input.dates_not_set,
          nights: input.nights ?? nightsBetween(input.start_date, input.end_date),
          visiting_melbourne: input.visiting_melbourne,
          adult_at_home: input.adult_at_home,
          trip_region: input.trip_region,
          budget_band: input.budget_band,
          quote_daytime: input.quote_daytime,
        }),
      };
      if (!input.quote_daytime || !input.start_date || !input.end_date) return [waitlist];
      const daytime: BookingRequestRow = {
        ...common,
        request_type: "booking",
        service: "holiday_cover",
        plan: null,
        preferred_date: input.start_date,
        start_time: null,
        hours: null,
        marketing_opt_in: false,
        details: compact({
          ...shared,
          from_waitlist: true,
          trip_start: input.start_date,
          trip_end: input.end_date,
          trip_nights: nightsBetween(input.start_date, input.end_date),
          trip_region: input.trip_region,
        }),
      };
      return [waitlist, daytime];
    }
  }
}

/** Flattens zod issues into { "field.path": "message" } (first message per field). */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.length ? issue.path.join(".") : "form";
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
