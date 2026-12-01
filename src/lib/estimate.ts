/**
 * A price estimate for a booking request (pure, runs in the browser and on
 * the server). The form shows it live; the API recomputes it from the
 * validated fields and stores it with the request, so Melody's reply can be
 * "Yes, $160 as quoted".
 */
import { aud, effectiveRate, plans, pricing, type PlanId } from "@/data/pricing";
import { calculateQuote, parseTime, type QuoteLine } from "@/lib/calculator";

export interface EstimateInput {
  request_type?: string;
  service?: string;
  plan?: string;
  preferred_date?: string;
  start_time?: string;
  hours?: number;
  children?: number;
  /** "founding" when the family is claiming the Founding Families offer. */
  offer?: string;
  /** After-School Regular: afternoons a week. */
  days?: number;
}

export interface Estimate {
  total: number;
  lines: QuoteLine[];
  /** One plain line, e.g. "4 hrs at $40/hr = $160 · no booking fees". */
  summary: string;
  /** e.g. "per week" for After-School Regular. */
  per?: string;
  notes: string[];
}

const PACKAGE_PLANS = [
  "holiday_day",
  "holiday_week",
  "week_away",
  "fortnight_away",
  "pack_10",
  "pack_20",
  "pack_40",
  "dnc_monthly",
  "dnc_fortnightly",
] as const satisfies readonly PlanId[];
type PackagePlan = (typeof PACKAGE_PLANS)[number];

function isPackage(plan?: string): plan is PackagePlan {
  return Boolean(plan && (PACKAGE_PLANS as readonly string[]).includes(plan));
}

/** "18:30" + 4 → "22:30"; wraps past midnight. */
export function addHours(start: string, hours: number): string | null {
  const t = parseTime(start);
  if (t === null || !Number.isFinite(hours) || hours <= 0) return null;
  const end = (t + Math.round(hours * 60)) % (24 * 60);
  return `${String(Math.floor(end / 60)).padStart(2, "0")}:${String(end % 60).padStart(2, "0")}`;
}

function foundingApplies(input: EstimateInput, plan?: string): boolean {
  const f = pricing.foundingOffer;
  return input.offer === "founding" && f.active && Boolean(plan && (f.appliesToPlans as string[]).includes(plan));
}

const feesLine = pricing.bookingFee === 0 ? " · no booking fees" : "";

/** Returns null when there isn't enough information for an honest number. */
export function estimateRequest(input: EstimateInput): Estimate | null {
  const plan = input.plan;
  const children = Math.max(1, Math.min(input.children ?? 1, pricing.maxChildren));
  const extraChildren = Math.max(0, children - pricing.childrenIncluded);

  if (plan === "gift_date_night") {
    const g = pricing.giftVoucher;
    return {
      total: g.price,
      lines: [{ label: `Gift voucher, ${g.hours} hours`, amount: g.price }],
      summary: `${aud(g.price)} for ${g.hours} hours${feesLine}`,
      notes: [],
    };
  }

  if (plan === "after_school") {
    const p = plans.after_school;
    const days = Math.max(p.minAfternoons, Math.min(input.days ?? p.minAfternoons, p.maxAfternoons));
    const total = days * p.pricePerAfternoon;
    return {
      total,
      per: "per week",
      lines: [{ label: `${days} afternoons × ${aud(p.pricePerAfternoon)}`, amount: total }],
      summary: `${days} afternoons × ${aud(p.pricePerAfternoon)} = ${aud(total)} a week${feesLine}`,
      notes: extraChildren ? [`Plus ${aud(pricing.extraChildPerHour)}/hr for each child over ${pricing.childrenIncluded}.`] : [],
    };
  }

  if (isPackage(plan)) {
    const p = plans[plan];
    const hours = p.hours;
    const lines: QuoteLine[] = [{ label: `${p.name} (${hours} hrs)`, amount: p.price }];
    const notes: string[] = [];
    if (extraChildren) {
      notes.push(`Plus ${aud(pricing.extraChildPerHour)}/hr for each child over ${pricing.childrenIncluded}.`);
    }
    if (foundingApplies(input, plan)) {
      lines.push({ label: `Founding Families: ${aud(pricing.foundingOffer.discount)} off`, amount: -pricing.foundingOffer.discount });
      notes.push("If Founding Families places remain.");
    }
    const total = lines.reduce((sum, l) => sum + l.amount, 0);
    const interval = plan.startsWith("dnc_") ? "/month" : "";
    return {
      total,
      lines,
      summary: `${p.name}: ${aud(total)}${interval} for ${hours} hrs (${aud(effectiveRate(p.price, hours))}/hr)${feesLine}`,
      notes,
    };
  }

  // Hourly bookings (casual, trip-ready, hotel or no plan): needs a start and hours.
  if (!input.start_time || !input.hours) return null;
  const end = addHours(input.start_time, input.hours);
  if (!end) return null;
  const hotel = input.service === "hotel_babysitting" || plan === "hotel";
  const quote = calculateQuote({
    date: input.preferred_date ?? "",
    start: input.start_time,
    end,
    children,
    secondFamily: false,
    setting: hotel ? "hotel" : "home",
    shortNotice: false,
    member: false,
    foundingFirstBooking: input.offer === "founding",
    outsideArea: false,
  });
  if (!quote.ok) return null;

  const notes = [...quote.notes];
  if (input.offer === "founding" && quote.lines.some((l) => l.amount < 0)) notes.push("If Founding Families places remain.");
  const main = quote.lines[0];
  const summary =
    quote.lines.length === 1 && main
      ? `${main.label} = ${aud(quote.total)}${feesLine}`
      : `${quote.billableHours} hrs = ${aud(quote.total)} (${quote.lines.map((l) => l.label).join(" + ")})${feesLine}`;
  return { total: quote.total, lines: quote.lines, summary, notes };
}
