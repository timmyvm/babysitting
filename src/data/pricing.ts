/**
 * Pricing: the single source of truth for every price on the site.
 *
 * Source: docs/research/pricing.md (§3, §4 and §7). Every card, table, FAQ
 * answer, JSON-LD offer and the cost calculator reads from this file, so a
 * price change here updates the whole site. Never hard-code a dollar amount
 * in a component.
 *
 * All amounts are AUD. Melody isn't registered for GST, so no GST is added.
 */

export type PlanId =
  | "casual"
  | "dnc_monthly"
  | "dnc_fortnightly"
  | "after_school"
  | "pack_10"
  | "pack_20"
  | "pack_40"
  | "holiday_day"
  | "holiday_week"
  | "week_away"
  | "fortnight_away"
  | "hotel"
  | "trip_ready"
  | "gift_date_night";

export interface PublicHoliday {
  /** ISO date, YYYY-MM-DD */
  date: string;
  name: string;
  /** True when the Victorian Government hasn't confirmed the date yet. */
  tbc?: boolean;
}

export interface PeakRule {
  label: string;
  month: number;
  day: number;
  /** 24-hour "HH:MM" from which the peak rate applies on that date. */
  fromTime: string;
  /** NYE: once the peak rate starts, it applies to the rest of the booking. */
  carriesThroughBooking: boolean;
}

export const pricing = {
  currency: "AUD",
  /** Update whenever prices change. Shown as "Last updated" on /pricing. */
  effectiveFrom: "2026-12-01",
  /** false → the site shows "No GST is charged. I'm not registered for GST." */
  gstRegistered: false,
  /** Agency-style booking or service fee. 0 unlocks "No booking fees" copy. */
  bookingFee: 0,

  rates: {
    /** 07:00–24:00 any day, up to 2 children from one family. */
    standard: 40,
    /** Date Night Club extra hours. */
    member: 38,
    afterSchoolRegular: 38,
    hotel: 45,
    publicHoliday: 60,
    /** New Year's Eve from 17:00 and Christmas Day. */
    peak: 70,
    /** 00:00–07:00 */
    afterMidnight: 50,
  },
  /** Standard hours run from this time until midnight. */
  standardHours: { from: "07:00", to: "24:00" },
  minimumHours: { standard: 3, hotel: 4, publicHoliday: 4, peak: 5 },
  /**
   * Friday and Saturday evenings are the scarcest slots (one family per
   * night), so non-member bookings starting at or after `fromTime` on those
   * days have a longer minimum. Members already get 4 hours a booking.
   * `weekdays` uses JavaScript day numbers (0 = Sunday, 5 = Friday, 6 = Saturday).
   */
  weekendEvening: { minHours: 4, fromTime: "17:00", weekdays: [5, 6], label: "Friday and Saturday evenings" },
  incrementMinutes: 30,
  childrenIncluded: 2,
  extraChildPerHour: 5,
  maxChildren: 4,
  extraFamilyPerHour: 10,
  /** Booked less than `shortNoticeHours` before the start. Waived for members. */
  shortNoticeFee: 30,
  shortNoticeHours: 24,
  travelFeeOutsideArea: 15,
  /**
   * TODO(Melody): your base suburb, e.g. "Brunswick". While it's empty the
   * site hides the travel fee and the "outside my usual area" option, because
   * there's no defined area to be outside of.
   */
  serviceArea: { baseSuburb: "", freeRadiusKm: 15 },
  /**
   * Hotel bookings include travel and up to this much parking. Anything more
   * is quoted before the family confirms (never added on the night).
   */
  hotelParkingIncludedUpTo: 20,

  peakRules: [
    { label: "New Year's Eve", month: 12, day: 31, fromTime: "17:00", carriesThroughBooking: true },
    { label: "Christmas Day", month: 12, day: 25, fromTime: "00:00", carriesThroughBooking: false },
  ] satisfies PeakRule[],

  // Metro Melbourne public holidays.
  // TODO(launch): verify against business.vic.gov.au before go-live.
  publicHolidays: [
    { date: "2026-12-25", name: "Christmas Day" },
    { date: "2026-12-26", name: "Boxing Day" },
    { date: "2026-12-28", name: "Boxing Day (additional day)" },
    { date: "2027-01-01", name: "New Year's Day" },
    { date: "2027-01-26", name: "Australia Day" },
    { date: "2027-03-08", name: "Labour Day" },
    { date: "2027-03-26", name: "Good Friday" },
    { date: "2027-03-27", name: "Saturday before Easter Sunday" },
    { date: "2027-03-28", name: "Easter Sunday" },
    { date: "2027-03-29", name: "Easter Monday" },
    { date: "2027-04-25", name: "ANZAC Day" },
    { date: "2027-06-14", name: "King's Birthday" },
    { date: "2027-09-24", name: "Friday before the AFL Grand Final", tbc: true },
    { date: "2027-11-02", name: "Melbourne Cup" },
    { date: "2027-12-25", name: "Christmas Day" },
    { date: "2027-12-26", name: "Boxing Day" },
    { date: "2027-12-27", name: "Christmas Day (additional day)" },
    { date: "2027-12-28", name: "Boxing Day (additional day)" },
  ] satisfies PublicHoliday[],

  // Victorian school term and holiday dates live in src/data/calendar.ts.
  /** Assumption for the plan comparison: about 4 terms × 10 weeks. */
  termWeeksPerYear: 40,

  plans: {
    dnc_monthly: { name: "Monthly Date Night", club: "Date Night Club", price: 150, interval: "month", hours: 4 },
    dnc_fortnightly: { name: "Fortnightly Date Night", club: "Date Night Club", price: 290, interval: "month", hours: 8 },
    after_school: {
      name: "After-School Regular",
      pricePerAfternoon: 114,
      hoursPerAfternoon: 3,
      minAfternoons: 2,
      maxAfternoons: 5,
      billing: "fortnightly",
      noticeWeeks: 2,
    },
    pack_10: { name: "Hour Pack 10", price: 380, hours: 10, validMonths: 12 },
    pack_20: { name: "Hour Pack 20", price: 740, hours: 20, validMonths: 12 },
    pack_40: { name: "Hour Pack 40", price: 1440, hours: 40, validMonths: 12 },
    holiday_day: { name: "Holiday Day", price: 300, hours: 8 },
    holiday_week: { name: "Holiday Week", price: 1440, hours: 40, days: 5 },
    week_away: { name: "Week Away", price: 570, hours: 15, depositPct: 25 },
    fortnight_away: { name: "Fortnight Away", price: 1080, hours: 30, depositPct: 25 },
    hotel: { name: "Hotel & Visiting Families", ratePerHour: 45, minHours: 4 },
  },

  /** While You're Away process (pricing.md §3.3, future-scale.md Appendix A §3). */
  away: {
    /**
     * The plan call and the meet-and-greet are one free video call
     * (meetAndGreetMinutes). The handover happens in the first 30 minutes of a
     * paid visit before you fly (trial run or Trip-Ready Session), or by video.
     */
    handoverMinutes: 30,
    visitHoursMin: 3,
    visitHoursMax: 4,
    /** Unused package hours convert to Hour Pack credit valid this long. */
    unusedHoursCreditMonths: 12,
  },

  memberships: {
    /** Real capacity: about 8–9 Friday and Saturday nights a month. */
    dateNightClubCap: 6,
    // TODO(Melody): update by hand when someone joins or leaves.
    dateNightClubMembers: 0,
    waitlistWhenFull: true,
    priorityWeeksAhead: 12,
    standardWeeksAhead: 6,
    priceLockMonths: 12,
    rolloverMonths: 1,
    priceChangeNoticeDays: 14,
  },

  foundingOffer: {
    active: true,
    householdsCap: 10,
    // TODO(Melody): update by hand, honestly, after each new paid booking.
    householdsTaken: 0,
    /** Only show "x of 10 places left" when you're keeping householdsTaken current. */
    showPlacesLeft: false,
    closesOn: "2027-03-31",
    /** Dollars off the first booking of `minHours` or more (one per household). */
    discount: 40,
    minHours: 4,
    /** Fixed-price packages the discount also applies to. Hotel, public holiday and peak rates are excluded. */
    appliesToPlans: ["holiday_day", "holiday_week", "week_away", "fortnight_away"] as PlanId[],
    lockedRate: 40,
    lockUntil: "2027-12-31",
  },

  referralCredit: 40,
  referralCreditValidMonths: 12,
  referralMaxPerYear: 6,
  giftVoucher: { price: 160, hours: 4, expiryYears: 3 },
  meetAndGreetMinutes: 20,

  cancellation: {
    freeNoticeHours: 48,
    halfChargeFromHours: 24,
    sickChildNoticeHours: 12,
    sickChildRescheduleDays: 14,
  },
  packages: {
    depositPct: 25,
    balanceDueDaysBefore: 7,
    fullRefundDays: 14,
    moveDatesWithinMonths: 6,
  },
  lateGraceMinutes: 10,
  lateBlockMinutes: 30,
  paymentMethods: ["PayID", "Bank transfer"],
  /**
   * TODO(Melody): set true once card payment links exist (Stripe Payment
   * Links, see docs/research/pricing.md §3.8). The links themselves live in
   * src/lib/payment-links.ts and are never shown publicly.
   */
  cardPayments: false,

  /**
   * Published market ranges for the comparison table on /pricing.
   * Source: docs/research/pricing.md §2 and seo-geo.md §1.3. Generic
   * categories only; never name competitors. Re-check before relying on it.
   */
  market: {
    checkedOn: "2026-12-01",
    agencyHourly: { min: 38, max: 45 },
    agencyBookingFee: { min: 25, max: 55 },
    independentHourly: { min: 30, max: 40 },
    platformAccessFee: { min: 20, max: 100 },
  },
} as const;

export type Pricing = typeof pricing;

/* -------------------------------------------------------------------------- */
/* Formatting helpers                                                          */
/* -------------------------------------------------------------------------- */

const audWhole = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  currencyDisplay: "narrowSymbol",
  maximumFractionDigits: 0,
});

const audCents = new Intl.NumberFormat("en-AU", {
  style: "currency",
  currency: "AUD",
  currencyDisplay: "narrowSymbol",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** $40, $1,440, $37.50 (cents only when needed). */
export function aud(amount: number): string {
  return Number.isInteger(amount) ? audWhole.format(amount) : audCents.format(amount);
}

/** "$40/hr" */
export function perHour(amount: number): string {
  return `${aud(amount)}/hr`;
}

export function hoursLabel(hours: number): string {
  return `${hours} ${hours === 1 ? "hr" : "hrs"}`;
}

/* -------------------------------------------------------------------------- */
/* Derived values                                                              */
/* -------------------------------------------------------------------------- */

export const { rates, minimumHours, plans } = pricing;

export const isDateNightClubFull =
  pricing.memberships.dateNightClubMembers >= pricing.memberships.dateNightClubCap;

export const foundingPlacesLeft = Math.max(
  0,
  pricing.foundingOffer.householdsCap - pricing.foundingOffer.householdsTaken,
);

/** Effective hourly rate of a bundle, e.g. 150 / 4 = $37.50/hr. */
export function effectiveRate(price: number, hours: number): number {
  return Math.round((price / hours) * 100) / 100;
}

export const gstLine = pricing.gstRegistered
  ? "All prices include GST."
  : "No GST is charged. I'm not registered for GST.";

export const noFeesLine =
  pricing.bookingFee === 0 ? "No booking fees." : `Booking fee ${aud(pricing.bookingFee)}.`;

const we = pricing.weekendEvening;

/** "Friday and Saturday evenings from 5pm" */
export const weekendEveningLabel = `${we.label} from ${Number(we.fromTime.slice(0, 2)) - 12}pm`;

export const minimumBookingSentence = `${minimumHours.standard} hours (${we.minHours} on ${weekendEveningLabel}, because it's one family per night; ${minimumHours.hotel} for hotels and public holidays; ${minimumHours.peak} for New Year's Eve and Christmas Day).`;

/** True once Melody has set a base suburb, so "outside my usual area" means something. */
export const travelFeeApplies = pricing.serviceArea.baseSuburb.trim() !== "";

/** The Founding Families offer in one line. */
export const foundingOfferLine = `${aud(pricing.foundingOffer.discount)} off your first booking of ${pricing.foundingOffer.minHours} hours or more, including Holiday Days, Holiday Weeks and While You're Away packages`;

/** The hotel parking promise, stated precisely (no drip pricing). */
export const hotelParkingLine = `Travel and up to ${aud(pricing.hotelParkingIncludedUpTo)} of parking are included. If parking near your hotel costs more, I'll tell you before you confirm.`;

/** How to pay, honestly: card only once links exist. */
export const paymentMethodsLine = pricing.cardPayments
  ? "Card, PayID or bank transfer, at the same price (no card surcharges)."
  : "PayID or bank transfer. PayID needs an Australian bank account, so if you're visiting from overseas, tell me when you enquire, before anything is booked.";

/* -------------------------------------------------------------------------- */
/* Plan cards (copy from pricing.md §8, numbers from the object above)         */
/* -------------------------------------------------------------------------- */

export interface PlanCard {
  id: PlanId | "overnight";
  name: string;
  group?: string;
  /** Big price, e.g. "$150" or "From $380". Omitted for not-yet-offered care. */
  price?: string;
  /** Small text after the price, e.g. "/month". */
  unit?: string;
  tagline: string;
  features: string[];
  idealFor: string;
  cta: { label: string; href: string };
  /** Shows a "Membership waitlist" state instead of the normal CTA. */
  waitlist?: boolean;
  /** Not offered yet: no price, waitlist only. */
  comingLater?: boolean;
  /** Small print under the features. */
  note?: string;
}

const dncFull = isDateNightClubFull && pricing.memberships.waitlistWhenFull;
const dncCta = (plan: PlanId) =>
  dncFull
    ? { label: "Join the membership waitlist", href: `/book?type=membership&plan=${plan}` }
    : { label: "Join the Date Night Club", href: `/book?type=membership&plan=${plan}` };

export const planCards: Record<PlanCard["id"], PlanCard> = {
  casual: {
    id: "casual",
    name: "Casual",
    price: aud(rates.standard),
    unit: "/hr",
    tagline: "Book when you need me.",
    features: [
      `${minimumHours.standard}-hour minimum (${pricing.weekendEvening.minHours} on Friday and Saturday evenings)`,
      `Up to ${pricing.childrenIncluded} children`,
      "Any day, 7am to midnight",
      pricing.bookingFee === 0 ? "No booking or agency fees" : `Booking fee ${aud(pricing.bookingFee)}`,
    ],
    idealFor: "Trying me out, occasional nights.",
    cta: { label: "Check my availability", href: "/book?type=booking" },
  },
  dnc_monthly: {
    id: "dnc_monthly",
    group: plans.dnc_monthly.club,
    name: plans.dnc_monthly.name,
    price: aud(plans.dnc_monthly.price),
    unit: "/month",
    tagline: "One night out, every month.",
    features: [
      `${plans.dnc_monthly.hours} hours included (${perHour(effectiveRate(plans.dnc_monthly.price, plans.dnc_monthly.hours))})`,
      `Priority Friday and Saturday nights, book up to ${pricing.memberships.priorityWeeksAhead} weeks ahead`,
      "No short-notice fee",
      `Extra hours ${aud(rates.member)}`,
      `Unused hours roll over ${pricing.memberships.rolloverMonths} month`,
      `Price locked for ${pricing.memberships.priceLockMonths} months`,
      "Cancel any time",
    ],
    idealFor: "Couples who want a standing date.",
    cta: dncCta("dnc_monthly"),
    waitlist: dncFull,
  },
  dnc_fortnightly: {
    id: "dnc_fortnightly",
    group: plans.dnc_fortnightly.club,
    name: plans.dnc_fortnightly.name,
    price: aud(plans.dnc_fortnightly.price),
    unit: "/month",
    tagline: "Two nights out, every month.",
    features: [
      `${plans.dnc_fortnightly.hours} hours included (${perHour(effectiveRate(plans.dnc_fortnightly.price, plans.dnc_fortnightly.hours))})`,
      "All Date Night Club perks",
      "Cancel any time",
    ],
    idealFor: "Parents who like to get out twice a month.",
    cta: dncCta("dnc_fortnightly"),
    waitlist: dncFull,
  },
  after_school: {
    id: "after_school",
    name: plans.after_school.name,
    price: aud(plans.after_school.pricePerAfternoon),
    unit: "per afternoon",
    tagline: "School pick-up to dinner time.",
    features: [
      `${plans.after_school.hoursPerAfternoon} hours (${perHour(rates.afterSchoolRegular)})`,
      `${plans.after_school.minAfternoons}–${plans.after_school.maxAfternoons} afternoons a week`,
      "School pick-up on foot or by public transport, snack, homework, dinner prep",
      "Term time only",
      `Billed ${plans.after_school.billing}; ${plans.after_school.noticeWeeks} weeks' notice to change`,
    ],
    idealFor: "Working parents.",
    cta: { label: "Ask about weekly spots", href: "/book?type=membership&plan=after_school" },
  },
  pack_10: {
    id: "pack_10",
    name: "Hour Packs",
    price: `From ${aud(plans.pack_10.price)}`,
    tagline: `Prepay, save, use any time within ${plans.pack_10.validMonths} months.`,
    features: [
      `${plans.pack_10.hours} hrs ${aud(plans.pack_10.price)} · ${plans.pack_20.hours} hrs ${aud(plans.pack_20.price)} · ${plans.pack_40.hours} hrs ${aud(plans.pack_40.price)}`,
      "Grandparents can book with your pack",
      `Unused hours refundable (paid minus hours used × ${aud(rates.standard)})`,
    ],
    idealFor: "Regular-but-irregular families.",
    cta: { label: "Ask for an Hour Pack", href: "/book?type=membership&plan=pack_10" },
    note: "I'll confirm and send payment details. Your hours balance is on every receipt.",
  },
  // The 20- and 40-hour packs share the Hour Packs card above.
  pack_20: {
    id: "pack_20",
    name: plans.pack_20.name,
    price: aud(plans.pack_20.price),
    tagline: `${plans.pack_20.hours} hours, valid ${plans.pack_20.validMonths} months.`,
    features: [],
    idealFor: "Regulars and grandparents' backup.",
    cta: { label: "Ask for this pack", href: "/book?type=membership&plan=pack_20" },
  },
  pack_40: {
    id: "pack_40",
    name: plans.pack_40.name,
    price: aud(plans.pack_40.price),
    tagline: `${plans.pack_40.hours} hours, valid ${plans.pack_40.validMonths} months.`,
    features: [],
    idealFor: "Busy families and holiday cover.",
    cta: { label: "Ask for this pack", href: "/book?type=membership&plan=pack_40" },
  },
  holiday_day: {
    id: "holiday_day",
    name: "School Holidays",
    price: aud(plans.holiday_day.price),
    unit: `Holiday Day (${plans.holiday_day.hours} hrs)`,
    tagline: "Full days at home in the Victorian school holidays.",
    features: [
      `Holiday Day ${aud(plans.holiday_day.price)} (${plans.holiday_day.hours} hrs, ${perHour(effectiveRate(plans.holiday_day.price, plans.holiday_day.hours))})`,
      `Holiday Week ${aud(plans.holiday_week.price)} (${plans.holiday_week.days} × ${plans.holiday_day.hours} hrs, ${perHour(effectiveRate(plans.holiday_week.price, plans.holiday_week.hours))})`,
      `${pricing.packages.depositPct}% deposit holds your dates`,
    ],
    idealFor: "Working through the holidays.",
    cta: { label: "Hold my holiday dates", href: "/book?type=booking&service=school_holidays&plan=holiday_day" },
  },
  holiday_week: {
    id: "holiday_week",
    name: plans.holiday_week.name,
    price: aud(plans.holiday_week.price),
    tagline: `${plans.holiday_week.days} full days, Monday to Friday.`,
    features: [],
    idealFor: "Full holiday weeks.",
    cta: { label: "Hold my holiday week", href: "/book?type=booking&service=school_holidays&plan=holiday_week" },
  },
  week_away: {
    id: "week_away",
    name: "While You're Away",
    price: aud(plans.week_away.price),
    unit: `Week Away (${plans.week_away.hours} hrs)`,
    tagline: "Daytime help for the grandparents while you travel.",
    features: [
      `Week Away ${aud(plans.week_away.price)} (${plans.week_away.hours} hrs, ${perHour(effectiveRate(plans.week_away.price, plans.week_away.hours))})`,
      `Fortnight Away ${aud(plans.fortnight_away.price)} (${plans.fortnight_away.hours} hrs, ${perHour(effectiveRate(plans.fortnight_away.price, plans.fortnight_away.hours))})`,
      "Daytime, nap-time and after-school visits of 3–4 hours",
      "Free 30-minute handover with you and the carers before you fly",
      "A short update after every visit (photos only with your consent)",
      `Need more? Add an Hour Pack, or extra blocks at ${perHour(rates.standard)} if I'm free`,
      `${plans.week_away.depositPct}% deposit holds your dates`,
    ],
    idealFor: "Parents heading overseas while family minds the kids.",
    cta: { label: "Check my trip dates", href: "/book?type=booking&service=holiday_cover&plan=week_away" },
  },
  fortnight_away: {
    id: "fortnight_away",
    name: plans.fortnight_away.name,
    price: aud(plans.fortnight_away.price),
    tagline: `${plans.fortnight_away.hours} hours over two weeks.`,
    features: [],
    idealFor: "The two-weeks-overseas family.",
    cta: { label: "Check my trip dates", href: "/book?type=booking&service=holiday_cover&plan=fortnight_away" },
  },
  hotel: {
    id: "hotel",
    name: plans.hotel.name,
    price: aud(plans.hotel.ratePerHour),
    unit: "/hr",
    tagline: "Care in your hotel or holiday rental.",
    features: [
      `${plans.hotel.minHours}-hour minimum`,
      `Central Melbourne travel and up to ${aud(pricing.hotelParkingIncludedUpTo)} parking included`,
      "Video hello before you arrive",
    ],
    idealFor: "Interstate and overseas visitors.",
    cta: { label: "Book hotel babysitting", href: "/book?type=booking&service=hotel_babysitting&plan=hotel" },
  },
  trip_ready: {
    id: "trip_ready",
    name: "Trip-Ready Session",
    price: aud(rates.standard),
    unit: "/hr",
    tagline: "The day before you fly.",
    features: [
      `Standard rate, ${minimumHours.standard}-hour minimum`,
      "Kids looked after and their bags packed from a checklist while you pack",
    ],
    idealFor: "Pre-departure chaos.",
    cta: { label: "Book a Trip-Ready Session", href: "/book?type=booking&service=holiday_cover&plan=trip_ready" },
  },
  gift_date_night: {
    id: "gift_date_night",
    name: "Gift a Date Night",
    price: aud(pricing.giftVoucher.price),
    unit: `for ${pricing.giftVoucher.hours} hours`,
    tagline: "A night out for parents you love.",
    features: [
      `${pricing.giftVoucher.hours} standard hours (up to ${pricing.childrenIncluded} children) at the family's home`,
      `Valid ${pricing.giftVoucher.expiryYears} years, with the expiry date printed on the voucher`,
      "Redeemable by the household named on it",
      pricing.cardPayments ? "Paid up front by card, PayID or bank transfer" : "Paid up front by PayID or bank transfer",
    ],
    idealFor: "Grandparents, friends and Christmas presents.",
    cta: { label: "Request a gift voucher", href: "/book?type=membership&plan=gift_date_night" },
    note: "The family books like anyone else, so the date depends on my availability.",
  },
  overnight: {
    id: "overnight",
    name: "Overnight & live-in care",
    tagline: "Coming later. Join the waitlist.",
    features: [
      "Not offered yet, so there's no price",
      "Tell me what you'd need and you'll hear first if it opens",
    ],
    idealFor: "Families who need nights covered.",
    cta: { label: "Join the waitlist", href: "/book?type=waitlist" },
    comingLater: true,
  },
};

/* -------------------------------------------------------------------------- */
/* Add-ons and policies                                                        */
/* -------------------------------------------------------------------------- */

export interface AddOnRow {
  item: string;
  price: string;
}

export const addOns: AddOnRow[] = [
  {
    item: "3rd or 4th child",
    price: `+${perHour(pricing.extraChildPerHour)} each (max ${pricing.maxChildren} children)`,
  },
  { item: "Friends' kids joining (second family)", price: `+${perHour(pricing.extraFamilyPerHour)}` },
  { item: "After midnight", price: perHour(rates.afterMidnight) },
  {
    item: "Victorian public holidays",
    price: `${perHour(rates.publicHoliday)} (${minimumHours.publicHoliday}-hr min)`,
  },
  {
    item: "New Year's Eve (from 5pm) and Christmas Day",
    price: `${perHour(rates.peak)} (${minimumHours.peak}-hr min)`,
  },
  {
    item: `Booked less than ${pricing.shortNoticeHours} hours ahead`,
    price: `+${aud(pricing.shortNoticeFee)} (free for members)`,
  },
  ...(pricing.serviceArea.baseSuburb.trim()
    ? [
        {
          item: `More than about ${pricing.serviceArea.freeRadiusKm} km from ${pricing.serviceArea.baseSuburb}`,
          price: `+${aud(pricing.travelFeeOutsideArea)} per booking`,
        },
      ]
    : []),
  {
    item: "Gift a Date Night voucher",
    price: `${aud(pricing.giftVoucher.price)} for ${pricing.giftVoucher.hours} hours (${pricing.giftVoucher.expiryYears}-year expiry printed on it)`,
  },
];

export interface PolicyItem {
  title: string;
  body: string;
}

const { cancellation, packages } = pricing;

export const policies: PolicyItem[] = [
  { title: "Minimum booking", body: minimumBookingSentence },
  {
    title: "Cancelling",
    body: `Free with ${cancellation.freeNoticeHours}+ hours' notice. ${cancellation.halfChargeFromHours}–${cancellation.freeNoticeHours} hours: 50%. Under ${cancellation.halfChargeFromHours} hours or no-show: full booking. If I can fill your slot, there's no fee. Sick child? Tell me ${cancellation.sickChildNoticeHours}+ hours ahead and we'll move it within ${cancellation.sickChildRescheduleDays} days, no charge. If I ever cancel on you, you pay nothing (members also get a bonus hour).`,
  },
  {
    title: "Packages",
    body: `${packages.depositPct}% deposit; balance ${packages.balanceDueDaysBefore} days before. ${packages.fullRefundDays}+ days' notice: full refund. ${packages.balanceDueDaysBefore}–${packages.fullRefundDays - 1} days: deposit kept, or move your dates once within ${packages.moveDatesWithinMonths} months. Under ${packages.balanceDueDaysBefore} days: 50%. Under 48 hours: affected days in full.`,
  },
  {
    title: "Running late?",
    body: `${pricing.lateGraceMinutes} minutes' grace, then ${pricing.lateBlockMinutes}-minute blocks at your booking's rate. Just text me.`,
  },
  {
    title: "Paying",
    body: `${pricing.cardPayments ? "Card, PayID or bank transfer" : "PayID or bank transfer"} at the end of the booking or within 24 hours. Plans, packs, packages, gift vouchers and hotel bookings are paid up front. ${pricing.cardPayments ? "Same price whichever way you pay (no card surcharges)." : "PayID needs an Australian bank account, so if that's a problem, tell me when you enquire."}`,
  },
  { title: "GST", body: gstLine },
  {
    title: "Memberships",
    body: `Billed monthly. Cancel any time before your next billing date, no exit fees. Unused hours roll over one month. If I can't offer you a suitable time, your hours roll over or I refund them, your choice. ${pricing.memberships.priceChangeNoticeDays} days' notice of any price change.`,
  },
];
