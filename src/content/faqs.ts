/**
 * FAQ copy. Answers are plain text so the visible text and the FAQPage
 * JSON-LD match exactly (seo-geo.md §5). Numbers come from config.
 *
 * Sources: docs/research/seo-geo.md §5, pricing.md §8, trust.md §12.5.
 */
import { schoolBreaks } from "@/data/calendar";
import {
  aud,
  hotelParkingLine,
  isDateNightClubFull,
  minimumHours,
  paymentMethodsLine,
  perHour,
  plans,
  policies,
  pricing,
  rates,
  travelFeeApplies,
  weekendEveningLabel,
} from "@/data/pricing";
import { formatLongDate, formatMonthYearLong } from "@/lib/format";
import { capabilities, location, offers, reviewLinks, serviceAreaLine, type ServiceId } from "@/site.config";
import type { CredentialMap } from "@/lib/credentials";

export interface FaqItem {
  question: string;
  answer: string;
  /** Optional link shown under the answer (not part of the FAQPage JSON-LD text). */
  link?: { href: string; label: string };
}

const meetAndGreet: FaqItem = capabilities.freeMeetAndGreet
  ? {
      question: "Can we meet before the first booking? Is it free?",
      answer: `Yes, and it's free: about ${pricing.meetAndGreetMinutes} minutes by video, or in person when I arrive ${pricing.meetAndGreetMinutes} minutes early for your first booking.`,
    }
  : {
      question: "Can we meet before the first booking?",
      answer: `Yes. We meet for about ${pricing.meetAndGreetMinutes} minutes by video, or in person when I arrive early for your first booking.`,
    };

const minimumBooking: FaqItem = {
  question: "Is there a minimum booking?",
  answer: `Yes, ${minimumHours.standard} hours. ${weekendEveningLabel} are ${pricing.weekendEvening.minHours}, because it's one family per night. Hotels and public holidays are ${minimumHours.hotel}; New Year's Eve and Christmas Day are ${minimumHours.peak}.`,
};

const overseas: FaqItem = {
  question: "Can you look after our kids while we're overseas?",
  answer:
    "Not overnight or live-in yet. I can take daytime shifts so grandparents or relatives get a break. Join the waitlist for overnight care.",
};

const childCareSubsidy: FaqItem = {
  question: "Can I claim the Child Care Subsidy?",
  answer: "No. CCS only applies to government-approved services, and private babysitting isn't one.",
};

const costInMelbourne: FaqItem = {
  question: "How much does a babysitter cost in Melbourne?",
  answer: `Melbourne agencies we checked in ${formatMonthYearLong(pricing.market.checkedOn)} publish about ${aud(pricing.market.agencyHourly.min)}–${aud(pricing.market.agencyHourly.max)} an hour, plus a booking or service fee of roughly ${aud(pricing.market.agencyBookingFee.min)}–${aud(pricing.market.agencyBookingFee.max)}. I charge ${aud(rates.standard)} an hour.`,
};

const checkWwc: FaqItem = {
  question: "How can I check a babysitter's Working with Children Check?",
  answer:
    "Use the status checker on Service Victoria. Enter the first 8 characters of the card number and their surname, or scan the QR code on their digital card.",
};

const reviewProfile = reviewLinks.google || reviewLinks.trustpilot;
const reviews: FaqItem = reviewProfile
  ? {
      question: "Do you have reviews?",
      answer:
        "They're on my review profile, written by real families, never relatives. I'd rather earn reviews than invent them, and no offer ever depends on leaving one.",
      link: { href: reviewProfile, label: reviewLinks.google ? "Read my reviews on Google" : "Read my reviews on Trustpilot" },
    }
  : {
      question: "Do you have reviews?",
      answer: offers.foundingFamilies.active
        ? "Not yet. I'm just starting out, and I'd rather earn reviews than invent them. My first families get a Founding Families offer, and it never depends on leaving a review."
        : "I'm just starting out, and I'd rather earn reviews than invent them. Any reviews you see here are real and shared with permission.",
    };

/** Homepage subset: "Questions parents ask". */
export const homeFaqs: FaqItem[] = [
  costInMelbourne,
  checkWwc,
  overseas,
  meetAndGreet,
  minimumBooking,
  childCareSubsidy,
  reviews,
];

function bookingFees(): FaqItem {
  return {
    question: "Are there any booking fees?",
    answer:
      pricing.bookingFee === 0
        ? "No. You pay for the hours I'm with your kids, plus any add-on you choose (like a third child or a public holiday)."
        : `There's a ${aud(pricing.bookingFee)} booking fee per booking, plus the hours I'm with your kids.`,
  };
}

const grandparentsHours: FaqItem = {
  question: "Can grandparents book using our hours?",
  answer:
    "Yes. Hour Packs and While You're Away hours can be booked by the relative looking after your children.",
};

const gst: FaqItem = {
  question: "Do you charge GST?",
  answer: pricing.gstRegistered ? "Yes. All prices include GST." : "No. I'm not registered for GST.",
};

const howToPay: FaqItem = {
  question: "How do I pay?",
  answer: paymentMethodsLine,
};

const moreChildren: FaqItem = {
  question: "Do you charge more for more children?",
  answer: `${pricing.childrenIncluded === 2 ? "Two are" : `${pricing.childrenIncluded} are`} included. Each extra child is ${aud(pricing.extraChildPerHour)}/hr, up to ${pricing.maxChildren} children.`,
};

/** /pricing FAQ (pricing.md §8). */
export const pricingFaqs: FaqItem[] = [
  {
    question: `Why ${aud(rates.standard)} an hour?`,
    answer: `It covers up to ${pricing.childrenIncluded} children and there are no booking or agency fees on top, so ${aud(rates.standard)} is what you pay. You also get the same familiar person every time.`,
  },
  bookingFees(),
  {
    question: "What's the minimum booking?",
    answer: `${minimumHours.standard} hours. ${weekendEveningLabel} are ${pricing.weekendEvening.minHours} for non-members, because it's one family per night. Hotels and public holidays are ${minimumHours.hotel}; New Year's Eve and Christmas Day are ${minimumHours.peak}.`,
  },
  {
    question: "How does the Date Night Club work?",
    answer: `You pay monthly and get ${plans.dnc_monthly.hours} or ${plans.dnc_fortnightly.hours} hours to use any day. You get first pick of Friday and Saturday nights, and unused hours carry over one month. Cancel any time before your next billing date.${isDateNightClubFull ? " Memberships are full right now, so you can join the waitlist." : ""}`,
  },
  {
    question: "What if you're not free on the night we want?",
    answer: `Members book up to ${pricing.memberships.priorityWeeksAhead} weeks ahead. If I genuinely can't offer you a time that month, your hours roll over or I refund them.`,
  },
  grandparentsHours,
  {
    question: "Do you do overnights or live-in care?",
    answer: "Not yet. Join the waitlist and you'll be first to hear.",
  },
  childCareSubsidy,
  gst,
  howToPay,
  {
    question: "What if we're home late?",
    answer: `${pricing.lateGraceMinutes} minutes' grace, then ${pricing.lateBlockMinutes}-minute blocks. Text me and it's no drama.`,
  },
  moreChildren,
];

/**
 * Safety FAQ (trust.md §12.5), with verified/unverified variants from config.
 * Pass the result of getCredentialStatuses().
 */
export function getSafetyFaqs(c: CredentialMap): FaqItem[] {
  const wwcc = c.wwcc;
  const firstAid = c.firstAid;
  const insurance = c.insurance;
  return [
    {
      question: "Do you have a Working with Children Check?",
      answer: wwcc.isVerified
        ? `Yes. I hold a current Victorian WWC Clearance (Employee)${wwcc.expires ? `, valid to ${wwcc.expires}` : ""}.${wwcc.number && wwcc.holderSurname ? ` Card number ${wwcc.number}, surname ${wwcc.holderSurname}.` : ""} You can check it yourself on Service Victoria.`
        : "Not yet. I'll hold a current Victorian WWC Clearance before I care for any child, and you'll check it yourself before your first booking.",
    },
    {
      question: "Do babysitters in Victoria legally need one?",
      answer:
        "Victoria lists babysitting 'arranged by a commercial agency' as child-related work that needs a Check. Privately arranged babysitting isn't clearly covered, but a current Check is the most basic safeguard, so ask any sitter for theirs and check it yourself.",
    },
    {
      question: "How do I check a WWC card?",
      answer:
        "Use Service Victoria's status checker with the first 8 characters of the card number and the holder's surname, or scan the QR code on their digital card with the Service Victoria app.",
    },
    {
      question: "Are you trained in first aid?",
      answer: firstAid.isVerified
        ? `Yes: HLTAID012 Provide First Aid in an Education and Care Setting${firstAid.issued ? `, completed ${firstAid.issued}` : ""}. It covers CPR for babies and children, asthma and anaphylaxis. I refresh CPR every year.`
        : "Not yet. I'll complete HLTAID012 childcare first aid, including CPR, before my first booking.",
    },
    meetAndGreet,
    {
      question: "Will anyone else come to our home?",
      answer: "No. It's me every time. I never bring guests or send a stand-in.",
    },
    {
      question: "Will you post photos of my children?",
      answer:
        "Never. I take photos only if you opt in, send them only to you, and delete them from my phone afterwards.",
    },
    {
      question: "What happens in an emergency?",
      answer:
        "I give first aid and call 000 first, then you. Your children are never left alone, and you get a written note the same day.",
    },
    {
      question: "My child has allergies or asthma. Can you manage that?",
      answer:
        "Yes, with your action plan. I follow the ASCIA or asthma action plan you give me, keep the medicine where we agree, and only give food you've approved.",
    },
    {
      question: "Do you drive children?",
      answer:
        "Not unless we agree it in writing first. If we do, I use your correctly fitted car seats, as Victorian law requires for children under 7.",
    },
    {
      question: "Can I use a home camera?",
      answer: "Yes. Please just tell me where it is. I'd rather everything is open.",
    },
    {
      question: "Are you insured?",
      answer: insurance.isVerified
        ? `Yes: public liability insurance with ${insurance.issuer}, ${insurance.coverAmount}, current to ${insurance.expires}. I'll show you the certificate of currency.`
        : "I'm arranging public liability insurance and will show you the certificate when it's in place.",
    },
    {
      question: "What if you're sick?",
      answer:
        "I won't come if I'm unwell, including for 48 hours after vomiting or diarrhoea, and I'll tell you as early as I can.",
    },
  ];
}

/* -------------------------------------------------------------------------- */
/* Service pages (/services/<slug>)                                            */
/* -------------------------------------------------------------------------- */

const { memberships, cancellation, packages } = pricing;

const listJoin = (items: readonly string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

const shortDate = (iso: string) => formatLongDate(iso).replace(/ \d{4}$/, "");

const overnightNotYet: FaqItem = {
  question: "Do you do overnights or live-in care?",
  answer:
    "Not yet. I don't offer overnight or live-in care, and I won't until I can do it properly. Join the waitlist and you'll hear first if that changes.",
};

const schoolPickup: FaqItem = capabilities.schoolPickupOnFoot
  ? {
      question: "Can you pick the children up from school?",
      answer: `Yes, on foot or by public transport, if the school or kinder is close enough and you've added me to their list of authorised people. I text you when we leave and when we're home.${capabilities.drivesChildren ? "" : " I don't drive children unless we've agreed it in writing."}`,
    }
  : {
      question: "Can you pick the children up from school?",
      answer: "Not at the moment. I can start at your home once the children are back.",
    };

/** "When are the 2027 Victorian school holidays?" built from src/data/calendar.ts. */
export function schoolHolidayDatesAnswer(): string {
  const parts = schoolBreaks.map((b) => {
    const season = b.name.split(" ")[0].toLowerCase();
    return b.tbc ? `${season} from ${formatLongDate(b.from)}` : `${season} ${shortDate(b.from)} to ${formatLongDate(b.to)}`;
  });
  return `For Victorian government schools: ${listJoin(parts)}. Catholic and independent schools may differ, so check with your school.`;
}

export const serviceFaqs: Record<ServiceId, FaqItem[]> = {
  date_night: [
    {
      question: "How late can you stay?",
      answer: `Standard hours run until midnight at ${perHour(rates.standard)}. Time after midnight is ${perHour(rates.afterMidnight)}. For a late finish, please arrange a safe way home for me: a lift, or a rideshare paid at cost.`,
    },
    {
      question: "Will you text us during the evening?",
      answer:
        "Yes, if you'd like: usually when I arrive, when dinner's done and when they're asleep, and straight away if anything needs you. If you'd rather only hear when something matters, just say so.",
    },
    {
      question: "Do you do bedtime?",
      answer:
        "Yes. I follow your routine for dinner, bath if you want one, teeth, stories and lights out. Babies sleep on their back in their own cot, following Red Nose safe sleep advice.",
    },
    {
      question: "Can you babysit while we go to a wedding?",
      answer: `Yes. I can come to your home, or to your hotel if you're visiting Melbourne (hotel bookings are ${perHour(plans.hotel.ratePerHour)} with a ${plans.hotel.minHours}-hour minimum). Weddings are often on Saturdays, so book early.`,
    },
    {
      question: "How far ahead should we book a Friday or Saturday night?",
      answer: `As early as you can. Date Night Club members can book Friday and Saturday nights up to ${memberships.priorityWeeksAhead} weeks ahead; everyone else can book up to ${memberships.standardWeeksAhead} weeks ahead.`,
    },
    {
      question: "Can our friends' children join?",
      answer: `Yes, if it's at one address and one family pays. It's ${perHour(pricing.extraFamilyPerHour)} extra, up to ${pricing.maxChildren} children in total.`,
    },
    minimumBooking,
  ],
  after_school: [
    schoolPickup,
    {
      question: "Do you help with homework?",
      answer:
        "Yes: reading, spelling and whatever the school has set, done the way you and their teacher prefer. I'm a babysitter, not a tutor, so I'll tell you if something needs more help than I can give.",
    },
    {
      question: "What happens in the school holidays?",
      answer:
        "After-School Regular is term time only, so it pauses in the Victorian school holidays. You can book Holiday Days instead.",
    },
    {
      question: "Can we change our days?",
      answer: `Yes, with ${plans.after_school.noticeWeeks} weeks' notice. After-School Regular is billed ${plans.after_school.billing} in advance, and you aren't charged on public holidays or on any day I cancel.`,
    },
    moreChildren,
    childCareSubsidy,
  ],
  school_holidays: [
    { question: "When are the 2027 Victorian school holidays?", answer: schoolHolidayDatesAnswer() },
    {
      question: "Is a Holiday Day the same as a holiday program?",
      answer:
        "No. A holiday program is group care at a school or venue, and it may be eligible for the Child Care Subsidy. I look after your children in your own home, so the Subsidy doesn't apply, but brothers and sisters of different ages can stay together.",
    },
    {
      question: "What hours is a Holiday Day?",
      answer: `${plans.holiday_day.hours} hours, for example 8:30am to 4:30pm. We agree the start time when you book.`,
    },
    capabilities.localOutings
      ? {
          question: "Do you take the children out?",
          answer:
            "Only if you say yes in the handover. Then we might walk to a local park, playground or library, and I text you when we leave and when we're back. Entry fees and fares are paid at cost.",
        }
      : {
          question: "Do you take the children out?",
          answer: "Not at the moment. Holiday Days are spent at home, with a plan for each day.",
        },
    {
      question: "What if my child is sick on the day?",
      answer: `Tell me as early as you can. For a single booking, ${cancellation.sickChildNoticeHours}+ hours' notice means we move it within ${cancellation.sickChildRescheduleDays} days at no charge. Package days follow the package terms on the pricing page.`,
    },
    {
      question: "Do you work on public holidays?",
      answer: `Yes, at ${perHour(rates.publicHoliday)} with a ${minimumHours.publicHoliday}-hour minimum. Christmas Day is ${perHour(rates.peak)}.`,
    },
  ],
  hotel_babysitting: [
    {
      question: "Can you babysit in our hotel room or Airbnb?",
      answer: `Yes. I come to hotels, serviced apartments and holiday rentals ${location.hotelAreas.length ? `in ${listJoin(location.hotelAreas)}` : "in central Melbourne"}. Check your accommodation's visitor rules, and send me your hotel name and the children's routine before you arrive.`,
    },
    {
      question: "Do Melbourne hotels provide babysitters?",
      answer:
        "Some hotel concierges will arrange a local babysitter if you give them notice. Booking a sitter directly means you can meet them by video before you travel and know the total in advance.",
    },
    {
      question: "Who pays for parking?",
      answer: `In central Melbourne, ${hotelParkingLine.charAt(0).toLowerCase()}${hotelParkingLine.slice(1)} You'll see the total before you confirm, and nothing is added on the night.`,
    },
    {
      question: "Is it safe to leave children with a babysitter in a hotel?",
      answer:
        "It can be, if you check the basics: a current Victorian Working with Children Check you can look up yourself, first aid training, a plan for the room (balcony doors locked, no pool unless you've agreed), and photo ID at the door. Ask any sitter about each of these.",
    },
    {
      question: "Can you take the children to the hotel pool?",
      answer:
        "Only if we've agreed it in writing before the booking. Otherwise the pool is off-limits, and around any water I stay within arm's reach.",
    },
    {
      question: "Can we book you for more than one night?",
      answer: "Yes, if I'm free. You get the same sitter every night, which helps children settle in a new place.",
    },
    {
      question: "How do we pay?",
      answer: `Hotel bookings are paid up front. ${paymentMethodsLine}`,
    },
  ],
  holiday_cover: [
    overnightNotYet,
    overseas,
    {
      question: "What if a grandparent gets sick while we're away?",
      answer:
        "Tell me straight away. Before you fly I send you my free days during your trip, so you know which extra blocks I could add, and the handover pack has an 'If a carer is unwell' plan for your backup adult. I can't promise on-call cover, so we also agree a local emergency contact.",
      link: { href: "/printables/handover-pack#if-a-carer-is-unwell", label: "See the 'If a carer is unwell' plan" },
    },
    {
      question: "How far ahead should I book?",
      answer: `As soon as your flights are booked. Trip dates often fall in the school holidays, and I'm one person, so earlier means more days to choose from. A ${packages.depositPct}% deposit holds your dates, and the balance is due ${packages.balanceDueDaysBefore} days before the first visit.`,
    },
    {
      question: "We fly in 3 weeks. Is that too late?",
      answer: `Not necessarily, so ask anyway. What I need is a free ${pricing.meetAndGreetMinutes}-minute video call to plan, and the handover with you and the carers before you fly. The balance is due ${packages.balanceDueDaysBefore} days before the first visit. The sooner you ask, the more days I can offer.`,
    },
    capabilities.dailyTripUpdates
      ? {
          question: "What updates will we get?",
          answer:
            "A short message after every visit, at a time that suits your time zone: how it went, meals, sleep and anything you should know. Photos only if you've given written consent.",
        }
      : {
          question: "Will you send us updates?",
          answer: "Yes. We'll agree how and when before you fly.",
        },
    {
      question: "Can we add more hours than the package?",
      answer: `Yes, if I'm free. Add an Hour Pack (${plans.pack_10.hours} hours for ${aud(plans.pack_10.price)}) or book extra blocks at ${perHour(rates.standard)}. Ask before you fly so I can hold the days.`,
    },
    {
      question: "Can you help with a baby or toddler?",
      answer:
        "Yes. Morning or nap-time blocks give the carers a proper rest, and I follow your routine for meals, nappies and sleep. Babies sleep on their back in their own cot, following Red Nose safe sleep advice.",
    },
    {
      question: "Can the grandparents use our Hour Pack?",
      answer:
        "Yes. Grandparents or relatives looking after your children can book with your Hour Pack or your While You're Away hours.",
    },
    {
      question: "What happens to unused package hours?",
      answer: `They turn into Hour Pack credit, valid for ${pricing.away.unusedHoursCreditMonths} months.`,
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* /faq: every question, grouped (seo-geo.md §3 and §5)                        */
/* -------------------------------------------------------------------------- */

export interface FaqGroup {
  id: string;
  title: string;
  items: FaqItem[];
}

const cancellingPolicy = policies.find((p) => p.title === "Cancelling");

/** All FAQ groups for /faq. Pass getCredentialStatuses() for the safety answers. */
export function getFaqGroups(c: CredentialMap): FaqGroup[] {
  const safety = getSafetyFaqs(c);
  const pick = (q: string) => {
    const item = safety.find((f) => f.question === q);
    if (!item) throw new Error(`Missing safety FAQ: ${q}`);
    return item;
  };

  return [
    {
      id: "booking",
      title: "Booking and availability",
      items: [
        {
          question: "How do I book Melody?",
          answer:
            "Use the booking form with your dates, suburb and children's ages. I'll reply personally to confirm, and we'll meet before your first booking.",
        },
        {
          question: "How far ahead should I book?",
          answer:
            "As early as you can, especially for Friday and Saturday nights, school holidays and trip dates. Short-notice requests are welcome, but I can't promise I'll be free.",
        },
        minimumBooking,
        meetAndGreet,
        {
          question: "Can I book at short notice?",
          answer: `Yes, if I'm free. Bookings made less than ${pricing.shortNoticeHours} hours ahead have a ${aud(pricing.shortNoticeFee)} short-notice fee, which Date Night Club members don't pay.`,
        },
        {
          question: "Who will actually come?",
          answer: "Me, every time. I never send a friend or a stand-in, and I don't bring anyone with me.",
        },
        {
          question: "Which suburbs do you cover?",
          answer: serviceAreaLine()
            ? `${serviceAreaLine()}.${travelFeeApplies ? ` Further out, there's a ${aud(pricing.travelFeeOutsideArea)} travel fee per booking, shown before you confirm.` : ""} Somewhere else? Ask anyway.`
            : `I'm based in ${location.city}. Tell me your suburb when you enquire and I'll say straight away whether I can come.`,
        },
      ],
    },
    {
      id: "prices",
      title: "Prices and payment",
      items: [
        costInMelbourne,
        {
          question: "What does a 3-hour date night cost?",
          answer: `${minimumHours.standard} × ${aud(rates.standard)} = ${aud(minimumHours.standard * rates.standard)} for up to ${pricing.childrenIncluded} children. Public holidays, late finishes and extra children cost more; the pricing page lists everything and has a calculator.`,
        },
        bookingFees(),
        moreChildren,
        childCareSubsidy,
        ...(cancellingPolicy
          ? [{ question: "What's your cancellation policy?", answer: cancellingPolicy.body }]
          : []),
        howToPay,
        gst,
      ],
    },
    {
      id: "safety",
      title: "Safety and checks",
      items: [
        pick("Do you have a Working with Children Check?"),
        pick("Do babysitters in Victoria legally need one?"),
        checkWwc,
        pick("Are you trained in first aid?"),
        pick("Will you post photos of my children?"),
        pick("What happens in an emergency?"),
        pick("Are you insured?"),
        reviews,
      ],
    },
    {
      id: "hotels",
      title: "Hotels and visiting families",
      items: serviceFaqs.hotel_babysitting.slice(0, 4),
    },
    {
      id: "travel",
      title: "Holidays and travel",
      items: [
        overseas,
        {
          question: "What should grandparents have if they're minding the kids while we travel?",
          answer:
            "A written routine, emergency contacts, a copy of each child's Medicare card, allergy or asthma action plans, and a signed letter giving them authority for everyday and medical decisions. Get legal advice if there are parenting orders. (Not legal advice.)",
        },
        {
          question: "Do you work during the school holidays?",
          answer: `Yes: shorter days at ${perHour(rates.standard)}, Holiday Days (${aud(plans.holiday_day.price)} for ${plans.holiday_day.hours} hours) and Holiday Weeks (${aud(plans.holiday_week.price)}) in your home. I look after one family per day, so holiday days go first-come. A ${pricing.packages.depositPct}% deposit holds yours.`,
        },
        grandparentsHours,
      ],
    },
    {
      id: "overnight",
      title: "Overnight and live-in care",
      items: [
        {
          question: "Do you offer overnight or live-in nanny care?",
          answer:
            "Not yet. I'm only offering what I can do well right now. Join the waitlist and you'll hear first if and when it opens.",
        },
        {
          question: "When will overnight care be available?",
          answer:
            "I can't promise a date. I'll only add overnight or live-in care when I can do it properly, and families on the waitlist hear first.",
        },
        {
          question: "What can you do instead while we travel?",
          answer: `Daytime and after-school help for whoever's minding your children: Week Away (${aud(plans.week_away.price)}, ${plans.week_away.hours} hours) or Fortnight Away (${aud(plans.fortnight_away.price)}, ${plans.fortnight_away.hours} hours), with a handover before you fly${capabilities.dailyTripUpdates ? " and a short update after every visit" : ""}.`,
        },
      ],
    },
  ];
}
