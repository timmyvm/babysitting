import type { ReactNode } from "react";
import { CheckList } from "@/components/content/CheckList";
import { DataTable } from "@/components/content/DataTable";
import { GuideCta } from "@/components/content/GuideCta";
import { Notice } from "@/components/content/Notice";
import { TextLink } from "@/components/content/TextLink";
import { handoverSections } from "@/content/handover";
import { aud, plans, pricing } from "@/data/pricing";
import { capabilities } from "@/site.config";
import type { Guide } from "./types";

const H = ({ id, children }: { id: string; children: ReactNode }) => <h2 id={id}>{children}</h2>;

/* Time zones are computed with Intl, so daylight saving is handled for us. */
const destinations = [
  { place: "Tokyo, Japan", tz: "Asia/Tokyo" },
  { place: "Bali, Indonesia", tz: "Asia/Makassar" },
  { place: "Singapore", tz: "Asia/Singapore" },
  { place: "London, UK", tz: "Europe/London" },
  { place: "Paris, France", tz: "Europe/Paris" },
  { place: "Los Angeles, USA", tz: "America/Los_Angeles" },
  { place: "Auckland, New Zealand", tz: "Pacific/Auckland" },
];

/** 7pm in Melbourne on a summer and a winter date (AEDT and AEST). */
const samples = [
  { label: "January (Melbourne on daylight saving)", instant: new Date(Date.UTC(2027, 0, 15, 8, 0)) },
  { label: "July (Melbourne on standard time)", instant: new Date(Date.UTC(2027, 6, 15, 9, 0)) },
];

function localTime(instant: Date, timeZone: string): string {
  return new Intl.DateTimeFormat("en-AU", {
    timeZone,
    weekday: "short",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(instant);
}

const optionsRows = [
  {
    header: "Grandparents or relatives alone",
    cells: ["Yes", "None, unless other family helps", "Free, but a heavy load for them", "Short trips with fit, willing carers"],
  },
  {
    header: "Grandparents plus a daytime sitter",
    highlight: true,
    cells: [
      "Yes, by family",
      "Regular daytime or after-school blocks",
      "Hourly or a package",
      "Trips of a week or more, school-age children",
    ],
  },
  {
    header: "Live-in nanny (through an agency)",
    cells: ["Yes", "One carer does everything", "Weekly wage plus board", "Long trips, very young children"],
  },
  {
    header: "School-holiday program",
    cells: [
      "No",
      "Program hours, in school holidays only",
      "Daily fee; the Child Care Subsidy may apply",
      "Trips that overlap the school holidays",
    ],
  },
];

function Body() {
  return (
    <>
      <H id="five-things">What do grandparents need before you fly?</H>
      <p>
        Whether it&apos;s two weeks in Japan or a long weekend interstate, the grandparents (or aunties, uncles or
        older cousins) minding your children need the same five things. Sort these out a couple of weeks before you
        go, not the night before.
      </p>
      <ol>
        <li>
          <strong>A written routine for each child</strong>: school and kinder days, activities, meals, bath and
          bedtime, written down rather than explained once in the hallway.
        </li>
        <li>
          <strong>A contact list</strong>: you, where you&apos;re staying, your GP, the school, and two local
          emergency contacts who can come over and help make decisions.
        </li>
        <li>
          <strong>Medical details</strong>: a copy of each child&apos;s Medicare card, any allergy or asthma action
          plans, and medicines written out with the dose and time.
        </li>
        <li>
          <strong>A signed letter from you</strong> about everyday and medical decisions while you&apos;re away, plus
          whatever your school, kinder and GP tell you they need.
        </li>
        <li>
          <strong>Planned breaks</strong>, so the person in charge isn&apos;t doing every school run, meal and bedtime
          alone for the whole trip.
        </li>
      </ol>

      <H id="too-much">Is it too much for one or two people?</H>
      <p>
        Grandparents are one of the backbones of childcare in Australia. In the{" "}
        <TextLink href="https://www.abs.gov.au/AUSSTATS/abs@.nsf/DetailsPage/4402.0June%202017">
          ABS childhood education and care survey (June 2017)
        </TextLink>
        , grandparents were the most common type of care for school-age children. But a regular Tuesday pick-up is a
        very different job from running the whole household for a fortnight.
      </p>
      <p>Before you book flights, map out a normal week and be honest about the load:</p>
      <ul>
        <li>How many school or kinder drop-offs and pick-ups, and are they at different places?</li>
        <li>Which afternoons have sport, swimming or music, and who drives?</li>
        <li>Who cooks, washes and packs lunches, every day?</li>
        <li>Who gets up in the night if a child is sick or has a bad dream?</li>
        <li>What happens if a grandparent gets sick, or simply runs out of energy in week two?</li>
      </ul>
      <p>
        Most families find the pinch points are the same: after-school hours, any day a child is home sick, and
        bedtime with more than one child. Those are the gaps to plan for, and the ones where a little outside help
        makes the biggest difference.
      </p>

      <H id="handover-pack">What goes in the handover pack?</H>
      <p>
        A handover pack is one document the carers can grab when they need it. Fill it in together, stick it on the
        fridge and keep a photo on everyone&apos;s phone. Mine covers:
      </p>
      <div className="not-prose">
        <CheckList items={handoverSections.map((s) => `${s.title}: ${s.why}`)} columns={2} icon="clipboard" />
      </div>
      <p>
        You can <TextLink href="/printables/handover-pack">print the full going-away handover pack</TextLink> for
        free, whether or not you book me. Two things families often forget:
      </p>
      <ul>
        <li>
          <strong>Authorised pick-ups.</strong> Schools and kinders will only release children to people on their
          list, so add the grandparents (and any backup) before you go, and tell the office your travel dates.
        </li>
        <li>
          <strong>Car seats.</strong> If the grandparents will drive, make sure they have the right seats fitted
          correctly. Victorian law requires an approved, correctly fitted child restraint for children under 7 (see{" "}
          <TextLink href="https://transport.vic.gov.au/road-rules-and-safety/child-car-seats-and-restraints/child-car-seat-and-restraint-road-rules">
            Transport Victoria&apos;s car seat rules
          </TextLink>
          ).
        </li>
      </ul>

      <H id="medical">How do medical details and consent work while you&apos;re away?</H>
      <p>
        This is the part parents worry about most, so start early and check with the people who&apos;ll actually ask:
        your school, kinder and GP.
      </p>
      <ul>
        <li>
          <strong>Medicare.</strong> Leave a copy of each child&apos;s Medicare card. Legal Aid Queensland&apos;s{" "}
          <TextLink href="https://legalaid.qld.gov.au/files/assets/public/publications/relationships-and-children/having-a-grandchild-in-your-care.pdf">
            guide for grandparents
          </TextLink>{" "}
          says grandparents can claim Medicare for a grandchild in their care. Confirm how that works for your family
          with Medicare on 132 011 before you go.
        </li>
        <li>
          <strong>Action plans.</strong> If a child has allergies or asthma, leave the current{" "}
          <TextLink href="https://www.allergy.org.au/hp/anaphylaxis/ascia-action-plan-for-anaphylaxis">
            ASCIA action plan
          </TextLink>{" "}
          or asthma action plan, and show the carers where the adrenaline autoinjector or reliever puffer lives.
        </li>
        <li>
          <strong>Who decides what.</strong> Many families leave a signed letter setting out who is caring for the
          children, the dates you&apos;re away and how to reach you, so the carers can deal with everyday and medical
          matters. Ask your GP and school what they want to see.
        </li>
        <li>
          <strong>Parenting orders.</strong> If there are court orders about the children, check what they say
          about travel and care, and get advice.{" "}
          <TextLink href="https://www.legalaid.vic.gov.au/find-legal-answers/parenting-arrangements-and-child-contact/relocating-or-travelling-with-children">
            Victoria Legal Aid
          </TextLink>{" "}
          is a good place to start.
        </li>
      </ul>
      <p>
        Don&apos;t confuse this with travelling <em>with</em> children.{" "}
        <TextLink href="https://www.smartraveller.gov.au/before-you-go/who-you-are/children">Smartraveller</TextLink>{" "}
        recommends a consent letter when children travel overseas with someone other than both parents, which is a
        different situation from children staying home with family.
      </p>
      <div className="not-prose">
        <Notice>
          This guide is general information, not legal or medical advice. If you&apos;re unsure who can consent to
          what while you&apos;re away, get advice before you go.
        </Notice>
      </div>

      <H id="time-zones">How do you stay in touch across time zones?</H>
      <p>
        Calls are lovely, but a video call at the wrong moment can unsettle a tired child at bedtime. Pick a regular,
        short call time that suits both ends, and let the carers decide on the day if it&apos;s not working. Melbourne
        is on daylight saving from the first Sunday in October to the first Sunday in April, so the gap to most places
        changes during the year.
      </p>
      <div className="not-prose">
        <DataTable
          caption="When it's 7:00 pm in Melbourne, it's…"
          captionVisible
          columns={["Place", ...samples.map((s) => s.label)]}
          rows={[
            {
              key: "melbourne",
              header: "Melbourne",
              highlight: true,
              cells: samples.map((s) => localTime(s.instant, "Australia/Melbourne")),
            },
            ...destinations.map((d) => ({
              key: d.tz,
              header: d.place,
              cells: samples.map((s) => localTime(s.instant, d.tz)),
            })),
          ]}
          minWidth="34rem"
        />
      </div>
      <p>A few things that help:</p>
      <ul>
        <li>A short daily message (how they slept, what they ate, one good thing) often beats a long call.</li>
        <li>Agree when the carers should wake you at night, and when it can wait for the morning.</li>
        <li>In an emergency, the order is always 000 first, then the carer in charge, then you.</li>
      </ul>

      <H id="breaks">How do you build in breaks for the grandparents?</H>
      <p>
        The best time to plan help is before anyone is exhausted. Look at your week map and book a few regular
        blocks where the load is heaviest:
      </p>
      <ul>
        <li>
          <strong>After school</strong>, two or three afternoons a week, so the carers get a rest before dinner and
          bedtime.
        </li>
        <li>
          <strong>A school-holiday day</strong>, if your trip overlaps the holidays.
        </li>
        <li>
          <strong>Family and friends</strong>, with a simple roster rather than &quot;call us if you need us&quot;.
        </li>
        <li>
          <strong>A holiday program day</strong>, if your children already enjoy one.
        </li>
      </ul>
      <p>
        This is exactly what my While You&apos;re Away packages are for: Week Away ({aud(plans.week_away.price)},{" "}
        {plans.week_away.hours} hours) and Fortnight Away ({aud(plans.fortnight_away.price)},{" "}
        {plans.fortnight_away.hours} hours), in visits of {pricing.away.visitHoursMin}–{pricing.away.visitHoursMax}{" "}
        hours, with a handover with you and the carers before you fly
        {capabilities.dailyTripUpdates ? " and a short update to you after every visit" : ""}. I don&apos;t do
        overnights, so the grandparents keep the nights.
      </p>
      <GuideCta
        compact
        title="Flying soon? Check your trip dates"
        body={`Tell me your dates and who's minding the children. You'll see an estimate straight away, and I reply personally.`}
        primary={{ label: "Check my trip dates", href: "/book?type=booking&service=holiday_cover&plan=fortnight_away" }}
        secondary={{ label: "See holiday cover", href: "/services/holiday-cover" }}
      />

      <H id="options">Which option suits your trip?</H>
      <p>
        Every family is different. Here&apos;s how the usual options compare, without prices or names, because those
        change.
      </p>
      <div className="not-prose">
        <DataTable
          caption="Childcare options while you travel"
          columns={["", "Nights covered", "Breaks for the carers", "Cost type", "Often suits"]}
          rows={optionsRows}
          minWidth="46rem"
        />
      </div>

      <H id="checklist">A last-week checklist</H>
      <div className="not-prose">
        <CheckList
          items={[
            "Handover pack filled in together, on the fridge and on phones",
            "School, kinder and activities told your dates and the authorised pick-ups",
            "Medicare card copies, action plans and medicines written out",
            "Your signed letter, and anything your GP or school asked for",
            "Two local emergency contacts who've said yes",
            "Car seats fitted for whoever's driving",
            "Call times agreed for your time zone",
            "Breaks booked in for the carers",
          ]}
        />
      </div>
    </>
  );
}

export const grandparentsGuide: Guide = {
  slug: "leaving-kids-with-grandparents-while-you-travel",
  title: "Leaving Kids With Grandparents While You Travel",
  description:
    "Going overseas without the kids? A Melbourne parent's checklist for grandparents: routines, medical consent, emergency contacts and backup care.",
  h1: "Leaving the kids with grandparents while you travel: a Melbourne checklist",
  shortTitle: "Leaving kids with grandparents",
  topic: "travel",
  summary:
    "Planning a trip without the children while grandparents or relatives mind them at home? Here's what they need before you fly, how to handle medical details and time zones, and how to build in breaks so nobody is exhausted by week two.",
  quickAnswer:
    "Before you fly, give the grandparents five things: a written routine for each child, a contact list with two local emergency contacts, copies of Medicare cards and any action plans, a signed letter about everyday and medical decisions, and planned breaks. Then agree call times that suit your time zone and their bedtime.",
  datePublished: "2026-12-01",
  dateModified: "2026-12-01",
  readingMinutes: 8,
  toc: [
    { id: "five-things", title: "What grandparents need" },
    { id: "too-much", title: "Is it too much?" },
    { id: "handover-pack", title: "The handover pack" },
    { id: "medical", title: "Medical details and consent" },
    { id: "time-zones", title: "Time zones" },
    { id: "breaks", title: "Building in breaks" },
    { id: "options", title: "Options compared" },
    { id: "checklist", title: "Last-week checklist" },
  ],
  Body,
  faqs: [
    {
      question: "Can grandparents claim Medicare for the children while we're away?",
      answer:
        "Legal Aid Queensland's guide for grandparents says a grandparent caring for a grandchild can claim Medicare for them. Leave a copy of each child's Medicare card, and confirm how it works for your family with Medicare on 132 011 before you go.",
    },
    {
      question: "Do grandparents need a letter to take the children to the doctor?",
      answer:
        "Many families leave a signed letter setting out who is caring for the children, the dates they're away and how to reach them. Ask your GP and school what they want to see, and get legal advice if there are parenting orders. This is general information, not legal advice.",
    },
    {
      question: "What if a grandparent gets sick while we're away?",
      answer:
        "Agree a plan before you fly: two local emergency contacts who can step in, and some outside help already booked so the carers aren't on their own. If you've booked a daytime sitter, they may be able to add extra blocks, but don't count on on-call cover.",
    },
    {
      question: "Should we tell the school we're going away?",
      answer:
        "Yes. Tell the school and kinder your travel dates, who's caring for the children, and add anyone collecting them to the authorised pick-up list.",
    },
  ],
  sources: [
    { label: "ABS: Childhood Education and Care, Australia, June 2017", url: "https://www.abs.gov.au/AUSSTATS/abs@.nsf/DetailsPage/4402.0June%202017" },
    { label: "Legal Aid Queensland: Having a grandchild in your care (PDF)", url: "https://legalaid.qld.gov.au/files/assets/public/publications/relationships-and-children/having-a-grandchild-in-your-care.pdf" },
    { label: "Victoria Legal Aid: Relocating or travelling with children", url: "https://www.legalaid.vic.gov.au/find-legal-answers/parenting-arrangements-and-child-contact/relocating-or-travelling-with-children" },
    { label: "Smartraveller: Travelling with children", url: "https://www.smartraveller.gov.au/before-you-go/who-you-are/children" },
    { label: "Transport Victoria: Child car seat and restraint road rules", url: "https://transport.vic.gov.au/road-rules-and-safety/child-car-seats-and-restraints/child-car-seat-and-restraint-road-rules" },
    { label: "ASCIA: Action plan for anaphylaxis", url: "https://www.allergy.org.au/hp/anaphylaxis/ascia-action-plan-for-anaphylaxis" },
    { label: "National Asthma Council: Asthma first aid", url: "https://www.nationalasthma.org.au/asthma-first-aid" },
  ],
  cta: {
    title: "Plan support for your trip dates",
    body: `Daytime and after-school help for whoever's minding your children, from ${aud(plans.week_away.price)} for a Week Away. Overnight care isn't offered yet.`,
    primary: { label: "Check my trip dates", href: "/book?type=booking&service=holiday_cover&plan=fortnight_away" },
    secondary: { label: "See holiday cover", href: "/services/holiday-cover" },
  },
};
