/**
 * The going-away handover pack (future-scale.md Appendix A §3.6, trust.md §6).
 * Used by /services/holiday-cover (summary) and /printables/handover-pack
 * (print version). It's a checklist for families, never a legal template.
 */

export interface HandoverSection {
  id: string;
  title: string;
  /** One line on why it matters. */
  why: string;
  fields: string[];
}

export const handoverSections: HandoverSection[] = [
  {
    id: "contacts",
    title: "Contacts",
    why: "Who to call, in what order, when you're in another time zone.",
    fields: [
      "Parents: mobiles, where you'll be staying, and your time zone",
      "Carer in charge day to day: name and mobile",
      "Two local emergency contacts who can come over and make decisions",
      "Family GP and practice phone",
      "Nearest hospital emergency department",
      "School, kinder and activity contacts",
    ],
  },
  {
    id: "pick-ups",
    title: "Authorised pick-ups",
    why: "Schools and kinders only release children to people on their list.",
    fields: [
      "Everyone allowed to collect each child: name, relationship, mobile",
      "Date you told the school or kinder, and who you spoke to",
      "Anyone who must not collect the children",
    ],
  },
  {
    id: "routines",
    title: "Each child's routine",
    why: "The routine is what makes a strange fortnight feel normal.",
    fields: [
      "Wake-up time, breakfast and getting ready",
      "School or kinder days, bags, uniforms and lunches",
      "After-school activities: where, when, who takes them",
      "Bath, teeth, stories and bedtime",
      "Comfort items and how they like to be settled",
      "What helps when they're upset, and what doesn't",
    ],
  },
  {
    id: "food",
    title: "Food",
    why: "Everyone feeding the children follows the same list.",
    fields: [
      "What they eat and drink, and their favourites",
      "Foods that are off-limits, and why",
      "Allergies, with the ASCIA action plan attached",
    ],
  },
  {
    id: "sleep",
    title: "Sleep",
    why: "Safe, settled sleep for everyone, including the carers.",
    fields: [
      "Bedtime and wake time for each child",
      "Cot, bassinet or bed, sleeping bag and monitor",
      "Babies: on their back, in their own cot, nothing loose (Red Nose safe sleep)",
      "What to do about night waking",
    ],
  },
  {
    id: "screens",
    title: "Screens and house rules",
    why: "So nobody has to argue about it while you're gone.",
    fields: [
      "Screens: what, when and for how long",
      "Treats, pocket money and outings",
      "Rooms or areas that are off-limits; rules about pets",
    ],
  },
  {
    id: "medical",
    title: "Medical details checklist",
    why: "The things people wish they'd had to hand at the GP or hospital.",
    fields: [
      "A copy of each child's Medicare card",
      "Asthma action plan, with the reliever puffer and spacer location",
      "Medicines: name, dose and time, in writing",
      "Other conditions, and where the adrenaline autoinjector is kept",
      "A signed letter from you about everyday and medical decisions while you're away (get advice if there are parenting orders)",
      "What your school, kinder and GP told you they need from you",
    ],
  },
  {
    id: "home",
    title: "Where things are",
    why: "Five minutes now saves a frantic search later.",
    fields: [
      "First-aid kit, torch, spare keys and fuse box",
      "Smoke alarms, fire blanket or extinguisher, and the meeting point outside",
      "Wi-Fi, alarm code and how the doors lock",
      "Hazards: pool or spa gates, balconies, medicines, cleaning products, button batteries",
    ],
  },
  {
    id: "if-a-carer-is-unwell",
    title: "If a carer is unwell",
    why: "Your plan B, agreed before you fly, so nobody has to improvise.",
    fields: [
      "Backup adult who can step in at short notice: name, mobile, how far away",
      "Who calls whom, in what order (carer → backup adult → you → Melody for extra blocks)",
      "Melody's free days during your trip, for extra blocks if needed",
      "School and kinder told who the backup adult is, and the date you told them",
      "Where the spare keys, car seats and this pack are kept",
    ],
  },
  {
    id: "away",
    title: "While you're away",
    why: "Staying in touch without wrecking bedtime.",
    fields: [
      "Trip dates and where you'll be each night",
      "The best time each day for an update or a call",
      "Who decides what day to day, and when to call you",
    ],
  },
];

/** Official guidance to read alongside the pack (no legal templates). */
export const consentGuidance = [
  {
    label: "Smartraveller: travelling with children (consent letters when children travel with another adult)",
    url: "https://www.smartraveller.gov.au/before-you-go/who-you-are/children",
  },
  {
    label: "Victoria Legal Aid: relocating or travelling with children (parenting orders)",
    url: "https://www.legalaid.vic.gov.au/find-legal-answers/parenting-arrangements-and-child-contact/relocating-or-travelling-with-children",
  },
  {
    label: "ASCIA action plans for anaphylaxis",
    url: "https://www.allergy.org.au/hp/anaphylaxis/ascia-action-plan-for-anaphylaxis",
  },
  {
    label: "Red Nose: safe sleep recommendations",
    url: "https://rednose.org.au/article/red-nose-six-safe-sleep-recommendations",
  },
];
