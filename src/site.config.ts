/**
 * Site config: the single source of truth for brand, location, contact,
 * services, credentials, social proof and offers.
 *
 * Honesty rules (docs/BRIEF.md) are enforced by the data here:
 * - Credentials ship with `verified: false` and no number. The site shows
 *   Melody's commitments until real, checked details are added.
 * - `testimonials` and `references` are empty. Only add real, permitted
 *   quotes from non-family clients. Never add stars or invented numbers.
 * - Contact fields left as "" are hidden everywhere.
 *
 * Prices live in src/data/pricing.ts and are re-exported here.
 */
import {
  aud,
  effectiveRate,
  perHour,
  plans,
  pricing,
  rates,
  minimumHours,
} from "@/data/pricing";
import type { IconName } from "@/components/icons";

/* -------------------------------------------------------------------------- */
/* Types                                                                       */
/* -------------------------------------------------------------------------- */

export type ServiceId =
  | "date_night"
  | "after_school"
  | "school_holidays"
  | "hotel_babysitting"
  | "holiday_cover";

export interface Service {
  /** Stable id used in forms, the database and ?service= links. */
  id: ServiceId;
  /** URL slug: /services/<slug> */
  slug: string;
  name: string;
  icon: IconName;
  /** One line for cards. */
  short: string;
  /** A short paragraph for the services overview. */
  long: string;
  idealFor: string[];
  /** Generated from pricing so it never drifts. */
  priceNote: string;
  seo: {
    /** Without the " | Melody's Babysitting" suffix (the layout adds it). ≤ 60 chars with suffix. */
    title: string;
    /** ≤ 155 characters. */
    description: string;
    h1: string;
    keywords: string[];
  };
}

export type CredentialKey = "wwcc" | "firstAid" | "policeCheck" | "insurance" | "abn";

export interface Credential {
  key: CredentialKey;
  /** Title shown on the site. */
  label: string;
  /** What it is and why it matters (true whatever the status). */
  detail: string;
  /** Shown while not verified, in a neutral "My commitment" style. */
  commitment: string;
  /** true ONLY when Melody has supplied the real document and someone has checked it. */
  verified: boolean;
  /** Card, certificate or ABN number. Empty until real. */
  number?: string;
  /** Show the number publicly (WWC: Melody decides; ABN: yes). */
  showNumber?: boolean;
  /** e.g. "Social Services Regulator, Victoria", "{RTO name} (RTO {no.})", "{insurer}" */
  issuer?: string;
  /** ISO date */
  issued?: string;
  /** ISO date. In the past → renders as NOT verified and logs a build warning. */
  expiry?: string;
  /** ISO date the status was last confirmed → "Checked {Mon YYYY}". */
  lastChecked?: string;
  /** Insurance only, e.g. "$10 million". */
  coverAmount?: string;
  howToVerify: { label: string; url?: string };
}

export interface Testimonial {
  quote: string;
  /** First name and initial, with written permission. */
  name: string;
  /** e.g. "Date night, Brunswick, Feb 2027" */
  context: string;
  source: "trustpilot" | "google" | "direct";
  url?: string;
}

/**
 * References are not reviews: never stars, never Review schema. Never family
 * members. Contact details are shared privately after the meet-and-greet.
 */
export interface Reference {
  name: string;
  /** e.g. "Melody babysat our two children in 2025" */
  relationship: string;
  /** "childcare" for people who've seen Melody care for children; "character" otherwise. */
  kind: "childcare" | "character";
}

/** One true, checkable fact about Melody's experience with children. Never invented. */
export interface ExperienceItem {
  /** e.g. "Weekly after-school care for a family in Coburg, 2024–25" */
  text: string;
  /** Labelled honestly on the site. */
  kind: "paid" | "volunteer" | "family";
}

/* -------------------------------------------------------------------------- */
/* Brand, location, contact                                                    */
/* -------------------------------------------------------------------------- */

export const brand = {
  name: "Melody's Babysitting",
  tagline: "The same familiar face every time",
  // TODO(launch): replace with the real domain once it's registered.
  siteUrl: "https://melodysbabysitting.com.au",
  /** Use verbatim everywhere: footer, LocalBusiness.description, llms.txt, profiles. */
  canonicalDescription:
    "Melody's Babysitting is an independent babysitting service in Melbourne, Victoria, run by Melody. Date nights, after-school care, school-holiday days, hotel babysitting for visiting families, and daytime support while parents travel.",
  titleSuffix: " | Melody's Babysitting",
} as const;

export const location = {
  city: "Melbourne",
  region: "VIC",
  regionName: "Victoria",
  country: "AU",
  countryName: "Australia",
  timeZone: "Australia/Melbourne",
  /**
   * TODO(Melody, before launch): the suburbs you really cover (up to 20), e.g.
   * ["Brunswick", "Coburg", "Fitzroy North"]. Also set
   * pricing.serviceArea.baseSuburb in src/data/pricing.ts. While empty, the
   * site says "Melbourne" only and the build prints a warning.
   */
  serviceAreas: [] as string[],
  // TODO(Melody): hotel areas you cover, e.g. "CBD", "Southbank", "Docklands".
  hotelAreas: [] as string[],
} as const;

export const contact: {
  email: string;
  phone: string;
  instagram: string;
  whatsapp: boolean;
  meetAndGreetCalendarUrl: string;
} = {
  /**
   * TODO(Melody, launch blocker): a business email and mobile (e.g.
   * "0400 000 000"). Empty strings are hidden. A production build on Vercel
   * fails if there's no email, no phone and no way for requests to arrive
   * (Supabase or email notifications), so no family ever hits a dead end.
   */
  email: "",
  phone: "",
  /** Full profile URL. */
  instagram: "",
  /** true if families can message `phone` on WhatsApp (handy for overseas visitors). */
  whatsapp: false,
  /** Optional booking link for the free video hello, e.g. a free Cal.com page. Shown on the thanks page. */
  meetAndGreetCalendarUrl: "",
};

export const reviewLinks: { trustpilot: string; google: string } = {
  // TODO(Melody): add once the profiles exist (see docs/launch/accounts-setup.md).
  trustpilot: "",
  google: "",
};

export const melody = {
  firstName: "Melody",
  /**
   * TODO(Melody): your surname exactly as it appears on your WWC card. Parents
   * need it (with the card number) to run the Service Victoria check
   * themselves. Shown only once the WWC credential is verified. A first
   * initial is fine elsewhere if you'd prefer: see `displayLastName`.
   */
  lastName: "",
  /** What shows next to your first name in headings, e.g. "R." or your surname. Empty shows first name only. */
  displayLastName: "",
  role: "Babysitter",
  // TODO(Melody): personalise. Only add facts that are true (no invented age, experience or qualifications).
  bio: "I run Melody's Babysitting in Melbourne. I started it to be the one familiar, reliable person families can call on: for a night out, a long school-holiday day, or backup for the grandparents while you travel. You'll always get me, never a stand-in.",
  /**
   * Real photo of Melody (path under /public), once supplied. null shows an
   * illustration. Never an AI-generated or stock photo (BRIEF rule 4).
   */
  photo: null as string | null,
  /** Optional 30–60 second intro video (path under /public, e.g. "/melody-intro.mp4"). Real footage only. */
  introVideo: null as string | null,
  /**
   * TODO(Melody): true, checkable facts about your experience with children.
   * Label each one honestly: paid, volunteer or family. Never invent years,
   * numbers of families or qualifications. Empty hides the list.
   */
  experience: [] as ExperienceItem[],
  /** Languages you speak with children, e.g. ["English", "Mandarin"]. Empty hides it. */
  languages: [] as string[],
  /**
   * /about copy. DRAFT: these paragraphs describe intentions and policies, not
   * biography. TODO(Melody): rewrite in your own words and add real, checkable
   * facts only (no invented years, numbers of families or qualifications).
   */
  story: {
    whyIBabysit: [
      "Leaving your children with someone is a big act of trust, and I don't take it lightly. I want to be the person you can actually check, meet first and get every single time, not a name from a roster.",
      "I also think parents deserve a straight answer on price and on what a sitter can and can't do. So everything I offer, what it costs and what I don't do yet is written on this website.",
    ],
    building: [
      "Right now it's just me, and I'm keeping it that way while I build up a small group of regular families. That's how I can promise the same face every time.",
      "Plenty of parents ask about overnight and live-in care while they travel. I don't offer it yet, and I won't until I can do it properly. If it's something you'd use, join the waitlist and you'll hear first.",
      "Later on I'd like to grow into a small team of carefully checked sitters. If that happens, I'll say so here first, and I'll tell you exactly how they're checked.",
    ],
  },
} as const;

/* -------------------------------------------------------------------------- */
/* Capabilities: copy switches on these flags (docs/research/future-scale.md)  */
/* -------------------------------------------------------------------------- */

export const capabilities = {
  /** "Every booking is Melody" copy. Switch to team copy in Phase 2. */
  soloOperator: true,
  /** While false: no price, no Service JSON-LD, no page. Waitlist only. */
  overnight: false,
  liveIn: false,
  travelNanny: false,
  // TODO(Melody): confirm the meet-and-greet is free.
  freeMeetAndGreet: true,
  dailyTripUpdates: true,
  /**
   * TODO(Melody): the reply window you can really keep, e.g. 24 (hours). Shown
   * on /book, the thanks page and the hotel page. null hides every reply-time
   * line. Never promise instant replies.
   */
  replyWindowHours: null as number | null,
  // TODO(Melody): confirm you'll collect children from school or kinder on foot or by public transport.
  schoolPickupOnFoot: true,
  // TODO(Melody): confirm local outings (parks, library, playgrounds) with parents' written OK. false hides outing copy.
  localOutings: true,
  /** Driving children is off by default; only by written agreement (trust.md §4.4). */
  drivesChildren: false,
  // TODO(Melody): latest finish for bedtime help on Away packages, e.g. "7:30pm". null hides it.
  latestFinish: null as string | null,
} as const;

/* -------------------------------------------------------------------------- */
/* Launch gate (see src/lib/launch-checks.ts and the README checklist)         */
/* -------------------------------------------------------------------------- */

export const launch = {
  /**
   * A production build on Vercel FAILS while the Working with Children Check
   * or first aid isn't verified below. Parents of under-5s won't book without
   * them, and trust.md §3.7 puts both "before the first booking".
   * Set true ONLY for a soft launch where the site is public but you aren't
   * taking bookings yet. Every credential still shows as a commitment.
   */
  allowUnverifiedCredentials: false,
} as const;

/* -------------------------------------------------------------------------- */
/* Services                                                                    */
/* -------------------------------------------------------------------------- */

const standard = perHour(rates.standard);

export const services: Service[] = [
  {
    id: "date_night",
    slug: "date-night",
    name: "Date nights and evenings",
    icon: "moon",
    short: "Dinner, a show or a wedding. I keep your bedtime routine so you can switch off.",
    long: "Evening babysitting in your home for dinner, a show, a wedding or a work event. I follow your routine for dinner, bath and bed, keep you posted the way you like, and leave you a short note on how the night went.",
    idealFor: ["Dinner out or a show", "Weddings and work events", "A regular night out with the Date Night Club"],
    priceNote: `${standard} for up to ${pricing.childrenIncluded} children, ${minimumHours.standard}-hour minimum. Date Night Club from ${aud(plans.dnc_monthly.price)}/month.`,
    seo: {
      title: "Date Night Babysitter Melbourne",
      description: `An evening babysitter in Melbourne for dinner, a show or a wedding. Melody follows your bedtime routine and texts when they're asleep. ${standard}.`,
      h1: "Date night babysitting in Melbourne",
      keywords: [
        "date night babysitter melbourne",
        "evening babysitter melbourne",
        "weekend babysitter melbourne",
        "babysitter for a wedding melbourne",
      ],
    },
  },
  {
    id: "after_school",
    slug: "after-school",
    name: "After-school care",
    icon: "backpack",
    short: "Afternoon tea, homework and play at home until you're back. The same face each week.",
    long: "Regular after-school care at home: afternoon tea, homework, play and dinner prep, with the same familiar person every week. Term time only, two to five afternoons a week.",
    idealFor: ["Working parents", "Regular weekly afternoons", "Families who want one consistent sitter"],
    priceNote: `After-School Regular ${aud(plans.after_school.pricePerAfternoon)} per afternoon (${plans.after_school.hoursPerAfternoon} hrs, ${perHour(rates.afterSchoolRegular)}). Casual ${standard}.`,
    seo: {
      title: "After-School Babysitter Melbourne",
      description:
        "Regular after-school care at home in Melbourne: afternoon tea, homework and play until you're home. The same familiar face each week. Ask about spots.",
      h1: "After-school care at home in Melbourne",
      keywords: [
        "after school babysitter melbourne",
        "after school nanny melbourne",
        "after school care at home melbourne",
      ],
    },
  },
  {
    id: "school_holidays",
    slug: "school-holidays",
    name: "School holiday days",
    icon: "sun",
    short: "Half or full days at home in the Victorian school holidays, with a plan for each day.",
    long: "Half or full days of care in your home during the Victorian school holidays, with a simple plan for each day so the long weeks feel like good days.",
    idealFor: ["Working through the holidays", "Full holiday weeks", "A day to yourself"],
    priceNote: `Holiday Day ${aud(plans.holiday_day.price)} (${plans.holiday_day.hours} hrs) · Holiday Week ${aud(plans.holiday_week.price)} (${plans.holiday_week.days} days). Shorter days ${standard}.`,
    seo: {
      title: "School Holiday Babysitter Melbourne",
      description:
        "Half or full days of school-holiday care in your Melbourne home, with local outings and a plan for each day. Hold your 2027 Victorian holiday dates.",
      h1: "School holiday care in your Melbourne home",
      keywords: [
        "school holiday babysitter melbourne",
        "school holiday care melbourne",
        "school holiday nanny melbourne",
        "victorian school holidays 2027",
      ],
    },
  },
  {
    id: "hotel_babysitting",
    slug: "hotel-babysitting",
    name: "Hotel and holiday-let babysitting",
    icon: "building",
    short: "Visiting Melbourne? I come to your hotel, apartment or Airbnb so you can enjoy a night out.",
    long: `Babysitting in your hotel room, serviced apartment or holiday rental while you're visiting Melbourne. We have a video hello before you arrive, and central Melbourne travel and up to ${aud(pricing.hotelParkingIncludedUpTo)} of parking are included in the rate.`,
    idealFor: ["Interstate and overseas visitors", "Wedding guests", "Families at a conference or event"],
    priceNote: `${perHour(plans.hotel.ratePerHour)}, ${plans.hotel.minHours}-hour minimum. Central Melbourne travel and up to ${aud(pricing.hotelParkingIncludedUpTo)} parking included.`,
    seo: {
      title: "Hotel Babysitter in Melbourne",
      description:
        "Visiting Melbourne with kids? Melody babysits in your hotel, apartment or Airbnb so you can enjoy dinner, a show or an event. Book before you arrive.",
      h1: "Hotel and holiday-let babysitting in Melbourne",
      keywords: [
        "hotel babysitter melbourne",
        "hotel babysitting melbourne",
        "airbnb babysitter melbourne",
        "babysitter for tourists melbourne",
      ],
    },
  },
  {
    id: "holiday_cover",
    slug: "holiday-cover",
    name: "Help while you travel",
    icon: "plane",
    short: "Going away without the kids? Daytime help so whoever's minding them gets a break.",
    long: "While you're away, I take daytime, nap-time and after-school shifts so the grandparents or relatives minding your children get a break. We meet before you fly, write the routine down together, and I send you a short update after every visit. Overnight and live-in care aren't offered yet.",
    idealFor: ["Parents travelling overseas", "Grandparents minding the kids", "The day before you fly"],
    priceNote: `Week Away ${aud(plans.week_away.price)} (${plans.week_away.hours} hrs) · Fortnight Away ${aud(plans.fortnight_away.price)} (${plans.fortnight_away.hours} hrs). ${plans.week_away.depositPct}% deposit holds your dates.`,
    seo: {
      title: "Melbourne Childcare While You Travel",
      description:
        "Going away without the kids? Melody backs up grandparents or relatives with daytime care and routines. Overnight and live-in care: join the waitlist.",
      h1: "Going away? Support for whoever's minding the kids",
      keywords: [
        "childcare while parents travel melbourne",
        "help for grandparents minding grandchildren",
        "babysitter while parents on holiday",
      ],
    },
  },
];

export function getService(idOrSlug: string): Service | undefined {
  const key = idOrSlug.replace(/-/g, "_");
  return services.find((s) => s.id === key || s.slug === idOrSlug);
}

/* -------------------------------------------------------------------------- */
/* Credentials (docs/research/trust.md §12.1). Ship with verified: false.      */
/* -------------------------------------------------------------------------- */

export const credentials: Credential[] = [
  {
    key: "wwcc",
    label: "Working with Children Check (Victoria)",
    detail:
      "Victoria's screening for people who work with children, with ongoing monitoring. A clearance lasts 5 years unless it's suspended or cancelled, and anyone can check one online.",
    commitment:
      "I'll hold a current Victorian Working with Children Clearance (Employee) before I care for any child. Once it's issued, my card number and surname go here so you can check it yourself.",
    verified: false,
    // Shown only once verified, with melody.lastName, so parents can run the Service Victoria check.
    showNumber: true,
    howToVerify: {
      label: "Check a WWC card on Service Victoria (first 8 characters of the card number + surname)",
      url: "https://service.vic.gov.au/services/working-with-children-check-status-checker/home",
    },
  },
  {
    key: "firstAid",
    label: "Childcare first aid & CPR (HLTAID012)",
    detail:
      "Provide First Aid in an Education and Care Setting: CPR for babies and children, asthma and anaphylaxis. CPR should be refreshed every year.",
    commitment:
      "I'll complete HLTAID012 childcare first aid, including CPR, asthma and anaphylaxis, before my first booking, and refresh CPR every year.",
    verified: false,
    howToVerify: {
      label: "Ask to see my statement of attainment; look up the training provider",
      url: "https://training.gov.au/",
    },
  },
  {
    key: "policeCheck",
    label: "National Police Check",
    detail: "A record of criminal history on the date it's issued, so it's worth renewing every year.",
    commitment:
      "I'm arranging a National Police Check. I'll show you the original certificate and renew it every year.",
    verified: false,
    howToVerify: {
      label: "View the original certificate; Victoria Police explains validity",
      url: "https://www.police.vic.gov.au/national-police-certificates",
    },
  },
  {
    key: "insurance",
    label: "Public liability insurance",
    detail: "Cover for accidental injury or property damage while someone is working in your home or hotel.",
    commitment: "I'm arranging public liability insurance and will show you the certificate of currency.",
    verified: false,
    howToVerify: { label: "Ask me for the certificate of currency (insurer, cover, dates)" },
  },
  {
    key: "abn",
    label: "Registered business (ABN)",
    detail: "An ABN shows a business is registered with the Australian Business Register. You can look any ABN up.",
    commitment: "I'm registering an ABN for Melody's Babysitting. The number goes here once it's issued.",
    verified: false,
    showNumber: true,
    howToVerify: { label: "Look it up on ABN Lookup", url: "https://abr.business.gov.au/" },
  },
];

/* -------------------------------------------------------------------------- */
/* Social proof: empty until real. Never invent.                               */
/* -------------------------------------------------------------------------- */

export const testimonials: Testimonial[] = [];
export const references: Reference[] = [];

/* -------------------------------------------------------------------------- */
/* Offers                                                                      */
/* -------------------------------------------------------------------------- */

const founding = pricing.foundingOffer;

export const offers = {
  foundingFamilies: {
    ...founding,
    title: "Founding Families: my launch thank-you.",
  },
  referral: {
    title: "Give an hour, get an hour.",
    body: `When a family you refer completes their first paid booking, you both get ${aud(pricing.referralCredit)} credit (valid ${pricing.referralCreditValidMonths} months, up to ${pricing.referralMaxPerYear} a year). It's never tied to reviews.`,
  },
  meetAndGreet: {
    free: capabilities.freeMeetAndGreet,
    minutes: pricing.meetAndGreetMinutes,
    title: capabilities.freeMeetAndGreet ? "Meet me first, free" : "Meet me first",
    body: `${pricing.meetAndGreetMinutes} minutes by video before your first booking, or in person when I arrive ${pricing.meetAndGreetMinutes} minutes early for it. One per family, no obligation.`,
  },
} as const;

/**
 * Seasonal strip under the home hero (no countdowns, no "spots left").
 * Shown only between showFrom and showUntil (Melbourne dates, inclusive).
 */
export const season = {
  showFrom: "2026-12-01",
  showUntil: "2027-01-27",
  /** The Gift a Date Night card shows on the home page until this date. */
  giftUntil: "2026-12-24",
} as const;

/** Site-wide SEO and GEO settings (seo-geo.md §6). */
export const seo = {
  /** Last content review. Used for sitemap lastModified and llms.txt. */
  contentUpdated: "2026-12-01",
  /**
   * AI search crawlers (ChatGPT search, Perplexity, Claude, Apple, Bing, Google)
   * are always allowed. Training crawlers (GPTBot, ClaudeBot, Google-Extended,
   * Applebot-Extended, CCBot) are an owner decision; the default is allow.
   */
  allowAiTraining: true,
} as const;

/** SEO for "/" and the site-wide default (seo-geo.md §3). */
export const homeSeo = {
  title: "Babysitter in Melbourne",
  description: `Melody is a Melbourne babysitter for date nights, after-school care, school holidays and families visiting on holiday. ${standard}. Check your dates online.`,
  h1: "Your Melbourne babysitter, the same familiar face every time",
} as const;

/** Sample booking shown in the hero, priced by the calculator (never a real booking). */
export const exampleBooking = {
  label: "Saturday date night",
  start: "19:00",
  end: "23:00",
  children: 2,
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                  */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: "Going away?", href: "/services/holiday-cover" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Safety", href: "/safety" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Services",
    links: [
      ...services.map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
      { label: "All services", href: "/services" },
    ],
  },
  {
    title: "Families",
    links: [
      { label: "Pricing", href: "/pricing" },
      { label: "Book", href: "/book" },
      { label: "Safety", href: "/safety" },
      { label: "Guides", href: "/guides" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "About",
    links: [
      { label: "About Melody", href: "/about" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Everything in one object, for convenience                                   */
/* -------------------------------------------------------------------------- */

export const siteConfig = {
  brand,
  seo,
  location,
  contact,
  reviewLinks,
  melody,
  capabilities,
  baseRate: rates.standard,
  currency: pricing.currency,
  pricing,
  services,
  credentials,
  testimonials,
  references,
  offers,
  mainNav,
  footerNav,
} as const;

export const hasContact = Boolean(contact.email || contact.phone);

/** "Melody" or "Melody R." (displayLastName), for headings and the hero. */
export const melodyDisplayName = melody.displayLastName
  ? `${melody.firstName} ${melody.displayLastName}`
  : melody.firstName;

/** Base suburb (from pricing) and the suburbs list, once Melody has set them. */
export const serviceArea = {
  base: pricing.serviceArea.baseSuburb.trim(),
  radiusKm: pricing.serviceArea.freeRadiusKm,
  suburbs: location.serviceAreas,
  /** True once there's a real area to describe. */
  defined: pricing.serviceArea.baseSuburb.trim() !== "" || location.serviceAreas.length > 0,
};

/** "Covers Brunswick, Coburg and Fitzroy North (about 15 km from Brunswick)", or "" while unset. */
export function serviceAreaLine(): string {
  const { base, radiusKm, suburbs } = serviceArea;
  const list =
    suburbs.length > 1 ? `${suburbs.slice(0, -1).join(", ")} and ${suburbs[suburbs.length - 1]}` : suburbs.join("");
  if (list && base) return `Covers ${list} (about ${radiusKm} km from ${base})`;
  if (list) return `Covers ${list}`;
  if (base) return `Within about ${radiusKm} km of ${base}`;
  return "";
}
export const monthlyDateNightRate = effectiveRate(plans.dnc_monthly.price, plans.dnc_monthly.hours);
