/**
 * Page copy for /services/<slug> that sits around the config in
 * src/site.config.ts: the answer-first intro (40–60 words, seo-geo.md §6.2),
 * what's included, extra safety rules and the closing call to action.
 * Every price comes from src/data/pricing.ts.
 */
import { aud, minimumHours, perHour, plans, pricing, rates } from "@/data/pricing";
import { numberWord } from "@/lib/format";
import { capabilities, location, offers, type ServiceId } from "@/site.config";

export interface ServicePageCopy {
  eyebrow: string;
  /** Answer-first intro. Plain text so it can be quoted. */
  answer: string;
  /** Render the intro as a "Quick answer" box (holiday cover). */
  quickAnswerBox?: boolean;
  included: string[];
  /** Service-specific safety rules added to "Safety on every booking". */
  safetyExtras: string[];
  faqTitle: string;
  /** Background of the body's last section, so the sections after it alternate. */
  bodyEndTone: "default" | "alt";
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  closing: { title: string; body: string };
}

const standard = perHour(rates.standard);
const noFees = pricing.bookingFee === 0 ? " and no booking fees" : "";
const meetLabel = offers.meetAndGreet.free ? "Free video hello first" : "Video hello first";
const meetHref = "/book?type=meet_and_greet";

export const servicePageCopy: Record<ServiceId, ServicePageCopy> = {
  date_night: {
    eyebrow: "Date nights and evenings",
    answer: `I babysit in your Melbourne home while you go out for dinner, a show, a wedding or a work event. I follow your bedtime routine, text you when they're asleep, and leave a short note on how the night went. It's ${standard} for up to ${numberWord(pricing.childrenIncluded)} children, with a ${minimumHours.standard}-hour minimum${noFees}.`,
    included: [
      "A quick handover when I arrive, about 10 minutes early",
      "Dinner you've left, or a simple kids' dinner",
      "Play, bath (if you'd like one) and your bedtime routine",
      "Updates the way you like them, from every step to only if needed",
      "A tidy-up of the kids' mess",
      "A short end-of-night note: food, sleep and anything to know",
    ],
    safetyExtras: [
      "I never leave a bath, even for a second, and I empty it straight after.",
      "Babies sleep on their back in their own cot, following Red Nose safe sleep advice.",
    ],
    faqTitle: "Date night questions",
    bodyEndTone: "alt",
    primaryCta: { label: "Check my availability", href: "/book?type=booking&service=date_night" },
    secondaryCta: { label: meetLabel, href: meetHref },
    closing: {
      title: "Plan your night out",
      body: "Tell me the date, your suburb and the children's ages. I'll reply personally, and we'll meet before your first booking.",
    },
  },
  after_school: {
    eyebrow: "After-school care",
    answer: `I look after your children at home after school: afternoon tea, homework, play and dinner prep until you're back. It's the same familiar face every week, on ${plans.after_school.minAfternoons} to ${plans.after_school.maxAfternoons} afternoons in term time. After-School Regular is ${aud(plans.after_school.pricePerAfternoon)} an afternoon (${plans.after_school.hoursPerAfternoon} hours at ${perHour(rates.afterSchoolRegular)}), or ${standard} casually.`,
    included: [
      ...(capabilities.schoolPickupOnFoot ? ["School or kinder pick-up on foot or by public transport"] : []),
      "Afternoon tea from what you've left",
      "Homework, reading and spelling",
      "Outdoor play or a quiet activity",
      "Dinner prep, and bath if you'd like",
      "A handover note when you get home",
    ],
    safetyExtras: [
      ...(capabilities.schoolPickupOnFoot
        ? ["On pick-up days I text you when we leave school and when we're home."]
        : []),
      "I don't drive children unless we've agreed it in writing, using your correctly fitted car seats.",
    ],
    faqTitle: "After-school questions",
    bodyEndTone: capabilities.schoolPickupOnFoot ? "alt" : "default",
    primaryCta: {
      label: "Ask about weekly spots",
      href: "/book?type=membership&service=after_school&plan=after_school",
    },
    secondaryCta: { label: meetLabel, href: meetHref },
    closing: {
      title: "Find your weekly afternoons",
      body: "Tell me which afternoons you need and your children's ages. I'll tell you honestly which days I have free.",
    },
  },
  school_holidays: {
    eyebrow: "School holiday days",
    answer: `I care for your children in your own home for half or full days through the Victorian school holidays, with a simple plan for each day. A Holiday Day is ${aud(plans.holiday_day.price)} for ${plans.holiday_day.hours} hours, a Holiday Week is ${aud(plans.holiday_week.price)} for ${plans.holiday_week.days} days, and shorter days are ${standard}. I look after one family per day, so holiday days go first-come.`,
    included: [
      "A simple plan for the day, sent in the morning",
      "Meals and snacks you've left, or simple kids' lunches",
      "Active play, crafts, reading and quiet time",
      ...(capabilities.localOutings ? ["Local outings to a park, playground or library, only with your OK"] : []),
      "A midday check-in and an end-of-day summary",
      "Brothers and sisters of different ages, together at home",
    ],
    safetyExtras: [
      ...(capabilities.localOutings
        ? ["Outings only with your written OK. I text you when we leave and when we're back."]
        : []),
      "Around water I stay within arm's reach. Swimming only if we've agreed it in writing.",
    ],
    faqTitle: "School holiday questions",
    bodyEndTone: "default",
    primaryCta: {
      label: "Hold my holiday dates",
      href: "/book?type=booking&service=school_holidays&plan=holiday_day",
    },
    secondaryCta: {
      label: "2027 holiday planner",
      href: "/guides/victorian-school-holidays-2027-childcare",
    },
    closing: {
      title: "Hold your school-holiday days",
      body: `Tell me the days you need and the children's ages. A ${pricing.packages.depositPct}% deposit holds Holiday Days and Holiday Weeks.`,
    },
  },
  hotel_babysitting: {
    eyebrow: "Hotel and holiday-let babysitting",
    answer: `Visiting Melbourne with children? I babysit in your hotel room, serviced apartment or holiday rental so you can enjoy dinner, a show or an event. We have a video hello before you arrive. It's ${perHour(plans.hotel.ratePerHour)} with a ${plans.hotel.minHours}-hour minimum, and travel and up to ${aud(pricing.hotelParkingIncludedUpTo)} of parking in central ${location.city} are included.`,
    included: [
      "A video hello before you travel",
      "Photo ID shown at the front desk and at your door",
      "Your children's routine, in a room that isn't home",
      "A safe-sleep check of the cot or bed with you",
      "Updates while you're out",
      "A short end-of-night note",
    ],
    safetyExtras: [
      "Balcony doors stay locked, and the pool is off-limits unless we've agreed it in writing.",
      "Babies sleep on their back in a cot with nothing loose in it, following Red Nose safe sleep advice.",
    ],
    faqTitle: "Hotel babysitting questions",
    bodyEndTone: "default",
    primaryCta: {
      label: "Book before you arrive",
      href: "/book?type=booking&service=hotel_babysitting&plan=hotel",
    },
    secondaryCta: {
      label: "Visiting Melbourne guide",
      href: "/guides/visiting-melbourne-with-kids-hotel-babysitting",
    },
    closing: {
      title: "Book before you arrive",
      body: "Tell me your dates, where you're staying and the children's ages. We'll have a video hello before you travel.",
    },
  },
  holiday_cover: {
    eyebrow: "Help while you travel",
    answer: `I don't offer overnight or live-in care yet. While you're away I take daytime and after-school shifts so whoever's minding your kids gets a break. We meet before you fly, write the routine down together${capabilities.dailyTripUpdates ? ", and I send you a short update after every visit" : ""}.`,
    quickAnswerBox: true,
    included: [],
    safetyExtras: [
      "We agree a local emergency contact before you fly.",
      "In an emergency I call 000 first, then the carer in charge, then you.",
    ],
    faqTitle: "Holiday cover questions",
    bodyEndTone: "alt",
    primaryCta: { label: "Check my trip dates", href: "/book?type=booking&service=holiday_cover&plan=fortnight_away" },
    secondaryCta: {
      label: "Grandparents' checklist",
      href: "/guides/leaving-kids-with-grandparents-while-you-travel",
    },
    closing: {
      title: "Check my trip dates",
      body: `Tell me your trip dates, who's minding the children and their ages. Flying in a few weeks? Ask anyway. A ${plans.week_away.depositPct}% deposit holds your dates.`,
    },
  },
};
