/**
 * Booking cost calculator (pure functions, no React).
 *
 * Logic from docs/research/pricing.md §7:
 * 1. Split the booking into 30-minute segments.
 * 2. Each segment's rate is the highest that applies: standard (or hotel),
 *    public holiday, peak (NYE from 5pm carries through the whole booking;
 *    Christmas Day), after midnight (00:00–07:00).
 * 3. Billable hours = max(actual, the minimum for the highest category hit).
 *    Any top-up is charged at the first segment's rate.
 * 4. Non-members booking a Friday or Saturday evening (from 5pm) have a
 *    4-hour minimum: one family per night, so it's a real capacity rule.
 * 5. Add extra children, a second family, short notice (unless member) and
 *    out-of-area travel. Founding Families get $40 off their first booking of
 *    4+ hours (not hotel, public holiday or peak rates).
 *
 * Worked examples the logic must reproduce:
 *   Sat 7–11pm, 2 kids                 → $160
 *   Fri 7pm–12:30am, 3 kids            → $252.50
 *   31 Dec 6pm–12:30am                 → $455
 *   Hotel, Tue 6–9pm                   → $180
 *   Sun 2–4pm, same day, non-member    → $150
 *   Founding first booking, Sat 6–10pm → $120
 */
import { aud as money, pricing, type PublicHoliday } from "@/data/pricing";

export type RateCategory = "standard" | "hotel" | "afterMidnight" | "publicHoliday" | "peak";
type MinimumCategory = keyof typeof pricing.minimumHours;

export interface QuoteInput {
  /** ISO date "YYYY-MM-DD", or empty when unknown (treated as an ordinary day). */
  date: string;
  /** "HH:MM" on a 30-minute boundary. */
  start: string;
  /** "HH:MM". If it's at or before the start, the booking runs past midnight. */
  end: string;
  children: number;
  secondFamily: boolean;
  setting: "home" | "hotel";
  shortNotice: boolean;
  member: boolean;
  foundingFirstBooking: boolean;
  outsideArea: boolean;
}

export interface QuoteLine {
  label: string;
  detail?: string;
  amount: number;
}

export interface Quote {
  ok: true;
  lines: QuoteLine[];
  total: number;
  actualHours: number;
  billableHours: number;
  minimumHours: number;
  effectiveHourly: number;
  /** Public holiday or peak dates the booking touches, for display. */
  specialDays: string[];
  /** Notes explaining choices the calculator made (e.g. founding offer not applied). */
  notes: string[];
}

export interface QuoteError {
  ok: false;
  error: string;
}

const SEGMENT_MINUTES = pricing.incrementMinutes;
const SEGMENT_HOURS = SEGMENT_MINUTES / 60;
const MAX_BOOKING_HOURS = 16;

const categoryRate: Record<RateCategory, number> = {
  standard: pricing.rates.standard,
  hotel: pricing.rates.hotel,
  afterMidnight: pricing.rates.afterMidnight,
  publicHoliday: pricing.rates.publicHoliday,
  peak: pricing.rates.peak,
};

const categoryLabel: Record<RateCategory, string> = {
  standard: "standard rate",
  hotel: "hotel rate",
  afterMidnight: "after midnight",
  publicHoliday: "public holiday",
  peak: "peak rate",
};

/** Which minimum applies when a category is the highest one hit. */
const minimumFor: Record<RateCategory, MinimumCategory> = {
  standard: "standard",
  afterMidnight: "standard",
  hotel: "hotel",
  publicHoliday: "publicHoliday",
  peak: "peak",
};
const minimumRank: Record<MinimumCategory, number> = { standard: 0, hotel: 1, publicHoliday: 2, peak: 3 };

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function parseTime(value: string): number | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(value);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (h > 24 || m > 59 || (h === 24 && m !== 0)) return null;
  return h * 60 + m;
}

/** Adds days to an ISO date without touching time zones. */
export function addDays(isoDate: string, days: number): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d + days));
  return dt.toISOString().slice(0, 10);
}

export function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

const holidayByDate = new Map<string, PublicHoliday>(
  pricing.publicHolidays.map((h) => [h.date, h]),
);

export function publicHolidayOn(isoDate: string): PublicHoliday | undefined {
  return holidayByDate.get(isoDate);
}

function peakRuleOn(isoDate: string) {
  const [, m, d] = isoDate.split("-").map(Number);
  return pricing.peakRules.find((rule) => rule.month === m && rule.day === d);
}

export function calculateQuote(input: QuoteInput): Quote | QuoteError {
  const start = parseTime(input.start);
  const endRaw = parseTime(input.end);
  if (start === null || endRaw === null) return { ok: false, error: "Choose a start and finish time." };

  const hasDate = isIsoDate(input.date);
  const children = Math.min(Math.max(Math.round(input.children), 1), pricing.maxChildren);

  // A finish at or before the start means the booking runs past midnight.
  const end = endRaw <= start ? endRaw + 24 * 60 : endRaw;
  const durationMinutes = end - start;
  if (durationMinutes <= 0) return { ok: false, error: "The finish time needs to be after the start." };
  if (durationMinutes > MAX_BOOKING_HOURS * 60) {
    return { ok: false, error: `For bookings over ${MAX_BOOKING_HOURS} hours, ask me for a quote.` };
  }
  if (durationMinutes % SEGMENT_MINUTES !== 0) {
    return { ok: false, error: `Bookings run in ${SEGMENT_MINUTES}-minute blocks.` };
  }

  const baseCategory: RateCategory = input.setting === "hotel" ? "hotel" : "standard";
  const specialDays = new Set<string>();
  let peakCarried = false;
  const segments: RateCategory[] = [];

  for (let t = start; t < end; t += SEGMENT_MINUTES) {
    const dayOffset = Math.floor(t / (24 * 60));
    const minuteOfDay = t % (24 * 60);
    const candidates: RateCategory[] = [baseCategory];

    if (minuteOfDay < 7 * 60) candidates.push("afterMidnight");

    if (hasDate) {
      const date = addDays(input.date, dayOffset);
      const holiday = publicHolidayOn(date);
      if (holiday) {
        candidates.push("publicHoliday");
        specialDays.add(holiday.name);
      }
      const rule = peakRuleOn(date);
      const fromTime = rule ? parseTime(rule.fromTime) : null;
      if (rule && fromTime !== null && minuteOfDay >= fromTime) {
        candidates.push("peak");
        specialDays.add(rule.label);
        if (rule.carriesThroughBooking) peakCarried = true;
      }
    }
    if (peakCarried) candidates.push("peak");

    segments.push(
      candidates.reduce((best, c) => (categoryRate[c] > categoryRate[best] ? c : best), candidates[0]),
    );
  }

  // Group segments by category for an itemised breakdown.
  const hoursByCategory = new Map<RateCategory, number>();
  for (const category of segments) {
    hoursByCategory.set(category, (hoursByCategory.get(category) ?? 0) + SEGMENT_HOURS);
  }

  const actualHours = round2(segments.length * SEGMENT_HOURS);
  const highestMinimum = segments
    .map((c) => minimumFor[c])
    .reduce<MinimumCategory>(
      (best, c) => (minimumRank[c] > minimumRank[best] ? c : best),
      "standard",
    );
  let minimum: number = pricing.minimumHours[highestMinimum];
  const notes: string[] = [];

  // Friday and Saturday evenings: one family per night, so a longer minimum for non-members.
  const we = pricing.weekendEvening;
  const weFrom = parseTime(we.fromTime) ?? 17 * 60;
  if (hasDate && !input.member && start >= weFrom && minimum < we.minHours) {
    const day = new Date(`${input.date}T00:00:00Z`).getUTCDay();
    if ((we.weekdays as readonly number[]).includes(day)) {
      minimum = we.minHours;
      notes.push(`${we.label} have a ${we.minHours}-hour minimum, because it's one family per night.`);
    }
  }

  const billableHours = Math.max(actualHours, minimum);
  const topUpHours = round2(billableHours - actualHours);

  const lines: QuoteLine[] = [];
  for (const [category, hours] of hoursByCategory) {
    const rate = categoryRate[category];
    lines.push({
      label: `${formatHours(hours)} at ${money(rate)}/hr`,
      detail: categoryLabel[category],
      amount: round2(hours * rate),
    });
  }

  if (topUpHours > 0) {
    const rate = categoryRate[segments[0]];
    lines.push({
      label: `${formatHours(topUpHours)} minimum top-up at ${money(rate)}/hr`,
      detail: `${minimum}-hour minimum`,
      amount: round2(topUpHours * rate),
    });
  }

  const extraChildren = children - pricing.childrenIncluded;
  if (extraChildren > 0) {
    lines.push({
      label: `${extraChildren} extra ${extraChildren === 1 ? "child" : "children"} × ${formatHours(billableHours)}`,
      detail: `+${money(pricing.extraChildPerHour)}/hr each`,
      amount: round2(extraChildren * pricing.extraChildPerHour * billableHours),
    });
  }

  if (input.secondFamily) {
    lines.push({
      label: `Second family × ${formatHours(billableHours)}`,
      detail: `+${money(pricing.extraFamilyPerHour)}/hr`,
      amount: round2(pricing.extraFamilyPerHour * billableHours),
    });
  }

  if (input.shortNotice) {
    if (input.member) {
      notes.push("Short-notice fee waived for Date Night Club members.");
    } else {
      lines.push({
        label: "Short-notice fee",
        detail: `booked less than ${pricing.shortNoticeHours} hours ahead`,
        amount: pricing.shortNoticeFee,
      });
    }
  }

  if (input.outsideArea && pricing.serviceArea.baseSuburb.trim()) {
    lines.push({ label: "Travel outside my usual area", detail: "per booking", amount: pricing.travelFeeOutsideArea });
  }

  if (input.foundingFirstBooking) {
    const f = pricing.foundingOffer;
    const standardRateBooking = highestMinimum === "standard";
    if (!f.active) {
      notes.push("The Founding Families offer has closed.");
    } else if (!standardRateBooking) {
      notes.push("The Founding Families discount doesn't apply to hotel, public holiday or peak rates.");
    } else if (billableHours < f.minHours) {
      notes.push(`The Founding Families ${money(f.discount)} off applies to a first booking of ${f.minHours} hours or more.`);
    } else {
      lines.push({
        label: `Founding Families: ${money(f.discount)} off`,
        detail: `first booking of ${f.minHours}+ hours`,
        amount: -f.discount,
      });
    }
  }

  const total = round2(lines.reduce((sum, line) => sum + line.amount, 0));

  return {
    ok: true,
    lines,
    total,
    actualHours,
    billableHours,
    minimumHours: minimum,
    effectiveHourly: round2(total / billableHours),
    specialDays: [...specialDays],
    notes,
  };
}

/* -------------------------------------------------------------------------- */
/* "Which plan suits us?" comparison                                           */
/* -------------------------------------------------------------------------- */

export interface PlanNeeds {
  nightsPerMonth: number;
  hoursPerNight: number;
  afternoonsPerWeek: number;
  holidayDaysPerYear: number;
}

export interface PlanOption {
  name: string;
  annual: number;
  note?: string;
}

export interface PlanComparisonRow {
  need: string;
  options: PlanOption[];
  /** Index into options of the cheapest. */
  cheapest: number;
}

export interface PlanComparison {
  rows: PlanComparisonRow[];
  payAsYouGoTotal: number;
  bestTotal: number;
}

/** Cheapest way to cover `hours` with Hour Packs; leftover hours at the standard rate. */
export function bestPackCost(hours: number): number {
  const packs = [pricing.plans.pack_40, pricing.plans.pack_20, pricing.plans.pack_10];
  let remaining = hours;
  let cost = 0;
  for (const pack of packs) {
    const count = Math.floor(remaining / pack.hours);
    cost += count * pack.price;
    remaining -= count * pack.hours;
  }
  return cost + remaining * pricing.rates.standard;
}

export function comparePlans(
  needs: PlanNeeds,
  options: { dateNightClubOpen: boolean },
): PlanComparison {
  const { plans, rates, minimumHours, termWeeksPerYear } = pricing;
  const rows: PlanComparisonRow[] = [];

  if (needs.nightsPerMonth > 0) {
    const hoursPerNight = Math.max(needs.hoursPerNight, minimumHours.standard);
    const monthlyHours = needs.nightsPerMonth * hoursPerNight;
    const casual = monthlyHours * rates.standard * 12;
    const dateNight: PlanOption[] = [{ name: "Pay as you go", annual: casual }];
    if (options.dateNightClubOpen) {
      const monthly = (plans.dnc_monthly.price + Math.max(0, monthlyHours - plans.dnc_monthly.hours) * rates.member) * 12;
      const fortnightly = (plans.dnc_fortnightly.price + Math.max(0, monthlyHours - plans.dnc_fortnightly.hours) * rates.member) * 12;
      dateNight.push(
        {
          name: plans.dnc_monthly.name,
          annual: monthly,
          note: monthlyHours < plans.dnc_monthly.hours ? "You'd have unused hours" : undefined,
        },
        {
          name: plans.dnc_fortnightly.name,
          annual: fortnightly,
          note: monthlyHours < plans.dnc_fortnightly.hours ? "You'd have unused hours" : undefined,
        },
      );
    }
    dateNight.push({ name: "Hour Packs", annual: bestPackCost(monthlyHours * 12) });
    rows.push({
      need: `Date nights: ${needs.nightsPerMonth} a month, ${hoursPerNight} hrs each`,
      options: dateNight,
      cheapest: cheapestIndex(dateNight),
    });
  }

  if (needs.afternoonsPerWeek > 0) {
    const hours = plans.after_school.hoursPerAfternoon;
    const casual = needs.afternoonsPerWeek * hours * rates.standard * termWeeksPerYear;
    const afternoon: PlanOption[] = [{ name: "Pay as you go", annual: casual }];
    if (needs.afternoonsPerWeek >= plans.after_school.minAfternoons) {
      afternoon.push({
        name: plans.after_school.name,
        annual: needs.afternoonsPerWeek * plans.after_school.pricePerAfternoon * termWeeksPerYear,
      });
    }
    rows.push({
      need: `After school: ${needs.afternoonsPerWeek} ${needs.afternoonsPerWeek === 1 ? "afternoon" : "afternoons"} a week`,
      options: afternoon,
      cheapest: cheapestIndex(afternoon),
    });
  }

  if (needs.holidayDaysPerYear > 0) {
    const days = needs.holidayDaysPerYear;
    const casual = days * plans.holiday_day.hours * rates.standard;
    const weeks = Math.floor(days / plans.holiday_week.days);
    const leftover = days - weeks * plans.holiday_week.days;
    const holiday: PlanOption[] = [
      { name: "Pay as you go", annual: casual },
      { name: "Holiday Days", annual: days * plans.holiday_day.price },
    ];
    if (weeks > 0) {
      holiday.push({
        name: "Holiday Weeks + Days",
        annual: weeks * plans.holiday_week.price + leftover * plans.holiday_day.price,
      });
    }
    rows.push({
      need: `School holidays: ${days} full ${days === 1 ? "day" : "days"} a year`,
      options: holiday,
      cheapest: cheapestIndex(holiday),
    });
  }

  const payAsYouGoTotal = rows.reduce((sum, row) => sum + row.options[0].annual, 0);
  const bestTotal = rows.reduce((sum, row) => sum + row.options[row.cheapest].annual, 0);
  return { rows, payAsYouGoTotal: round2(payAsYouGoTotal), bestTotal: round2(bestTotal) };
}

function cheapestIndex(options: PlanOption[]): number {
  return options.reduce((best, option, i) => (option.annual < options[best].annual ? i : best), 0);
}

function formatHours(hours: number): string {
  const rounded = round2(hours);
  return `${rounded} ${rounded === 1 ? "hr" : "hrs"}`;
}
