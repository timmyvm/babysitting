import { CheckList } from "@/components/content/CheckList";
import { Notice } from "@/components/content/Notice";
import { Steps } from "@/components/content/Steps";
import { ArrowLink, TextLink } from "@/components/content/TextLink";
import { WaitlistBanner } from "@/components/content/WaitlistBanner";
import { Icon } from "@/components/icons";
import { PricingTable } from "@/components/PricingTable";
import { ButtonLink } from "@/components/ui/Button";
import { Card, IconTile } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { consentGuidance, handoverSections } from "@/content/handover";
import { aud, effectiveRate, minimumHours, perHour, plans, pricing, rates } from "@/data/pricing";
import { capabilities } from "@/site.config";

const away = pricing.away;
const pk = pricing.packages;
const fortnightCasual = plans.fortnight_away.hours * rates.standard;
const f = pricing.foundingOffer;

const howItWorks = [
  {
    title: "One free video call",
    kicker: `Free, ${pricing.meetAndGreetMinutes} minutes`,
    body: "We meet, and plan your dates, who's minding the children, school or kinder days, and where a break would help most.",
  },
  {
    title: "A trial run while you're still home",
    kicker: "One paid session",
    body: `A date night or Trip-Ready Session before you fly, so the children and the carers get to know me and you see me in action.${f.active ? ` If it's your first booking of ${f.minHours}+ hours, the Founding Families ${aud(f.discount)} off applies.` : ""}`,
  },
  {
    title: "Handover with you and the carers",
    kicker: `Free, ${away.handoverMinutes} minutes`,
    body: "In the first half-hour of your trial run (or by video if you're not booking one), we go through the routine together and write it down, so everyone works from the same page.",
  },
  {
    title: "Visits while you're away",
    kicker: `${away.visitHoursMin}–${away.visitHoursMax} hour blocks`,
    body: "Morning, nap-time and after-school blocks, booked ahead, so the grandparents or relatives can rest, run errands or just sit down.",
  },
  {
    title: capabilities.dailyTripUpdates ? "A short update after every visit" : "Updates",
    kicker: "Photos only with written consent",
    body: capabilities.dailyTripUpdates
      ? "A message at a time that suits your time zone: how it went, meals, sleep and anything you should know."
      : "We agree how and when you'll hear from me before you fly.",
  },
  {
    title: "A written debrief",
    kicker: "When you're home",
    body: "A short note on how it went and anything to follow up. Unused hours become Hour Pack credit.",
  },
];

const canDo = [
  "Daytime visits while the carers rest or get things done",
  "Toddler and preschool days: a morning or nap-time block",
  ...(capabilities.latestFinish
    ? [`A dinner, bath and bed block, finishing by ${capabilities.latestFinish}`]
    : []),
  `After-school blocks${capabilities.schoolPickupOnFoot ? ", including pick-up on foot or by public transport" : ""}`,
  "School-holiday days at home",
  "A trial run before you fly, and a Trip-Ready Session the day before",
  ...(capabilities.dailyTripUpdates ? ["A short update to you after every visit"] : []),
];

const notYet = ["Overnight care", "Live-in care", "Travelling with your family (travel nanny)"];

const timeline = [
  {
    kicker: "Ideally 8 weeks out",
    title: "Lock in your dates",
    body: "Book your blocks and pay the deposit. Ask the school, kinder and your GP what they need from you before you go.",
  },
  {
    kicker: "2–3 weeks out",
    title: "Trial run and handover",
    body: `A paid date night or session with the children, starting with the ${away.handoverMinutes}-minute handover with you and the carers. Fill in the handover pack together.`,
  },
  {
    kicker: "7 days before the first visit",
    title: "Balance due",
    body: `The rest of the package is paid ${pk.balanceDueDaysBefore} days before the first visit. I send you my free days during your trip, in case you need extra blocks.`,
  },
  {
    kicker: "The day before",
    title: "Trip-Ready Session",
    body: "If you'd like one, I look after the children and pack their bags from a checklist while you pack yours.",
  },
  {
    kicker: "While you're away",
    title: "Blocks and updates",
    body: capabilities.dailyTripUpdates
      ? "Visits as booked, and a short update after every visit at a time that suits your time zone."
      : "Visits as booked, and updates as we agreed.",
  },
  {
    kicker: "When you're home",
    title: "Written debrief",
    body: `A short note on how it went. Unused hours become Hour Pack credit, valid ${away.unusedHoursCreditMonths} months.`,
  },
];

/** /services/holiday-cover (future-scale.md Appendix A §3; seo-geo.md §3 H2s). */
export function HolidayCoverBody() {
  return (
    <>
      <Section id="who" title="Who it's for" intro="Two moments when a trip without the kids gets hard.">
        <ul className="grid gap-5 md:grid-cols-2">
          <li>
            <Card className="h-full">
              <IconTile>
                <Icon name="users" />
              </IconTile>
              <h3 className="mt-5 text-title-3 font-semibold text-label">
                Parents travelling while family minds the kids
              </h3>
              <p className="mt-2 text-callout text-label-secondary">
                You&apos;re going overseas or interstate, and grandparents or relatives are looking after the
                children at home. I take regular daytime and after-school blocks so they get a proper break.
              </p>
            </Card>
          </li>
          <li>
            <Card className="h-full">
              <IconTile>
                <Icon name="plane" />
              </IconTile>
              <h3 className="mt-5 text-title-3 font-semibold text-label">The day before you fly</h3>
              <p className="mt-2 text-callout text-label-secondary">
                A Trip-Ready Session: I look after the children and pack their bags from a checklist while you
                pack yours. {aud(rates.standard)} an hour, {minimumHours.standard}-hour minimum.
              </p>
            </Card>
          </li>
        </ul>
      </Section>

      <Section
        id="how"
        tone="alt"
        title="How holiday cover works"
        intro="Six steps, from the first call to the debrief when you're home."
      >
        <Steps steps={howItWorks} columns={3} />
      </Section>

      <Section
        id="grandparents"
        title="Backing up grandparents and relatives"
        intro="Minding children for a week or two is a big job at any age. With under-fives it's early mornings, naps, and the dinner, bath and bed stretch; with school kids it's school runs and sport. I don't replace the family. I give them regular breaks so they're not running on empty by the second week."
      >
        <div
          className="relative overflow-x-auto rounded-card bg-surface shadow-card"
          role="region"
          aria-label="What I can and can't do while you travel"
          tabIndex={0}
        >
          <table className="w-full text-left text-callout">
            <caption className="sr-only">What I can and can&apos;t do while you travel</caption>
            <thead className="bg-fill/60 text-footnote font-semibold text-label-secondary">
              <tr>
                <th scope="col" className="w-1/2 px-4 py-3 sm:px-5 sm:pl-7">
                  What I can do
                </th>
                <th scope="col" className="px-4 py-3 sm:px-5 sm:pr-7">
                  Not yet (join the waitlist)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-separator">
              {Array.from({ length: Math.max(canDo.length, notYet.length) }, (_, i) => (
                <tr key={i}>
                  <td className="px-4 py-3.5 align-top text-label sm:px-5 sm:pl-7">
                    {canDo[i] ? (
                      <span className="flex gap-2.5">
                        <Icon name="check" className="mt-0.5 size-4.5 shrink-0 text-accent-text" strokeWidth={2.25} />
                        {canDo[i]}
                      </span>
                    ) : null}
                  </td>
                  <td className="px-4 py-3.5 align-top text-label-secondary sm:px-5 sm:pr-7">
                    {notYet[i] ? (
                      <span className="flex gap-2.5">
                        <Icon name="close" className="mt-0.5 size-4.5 shrink-0 text-label-tertiary" strokeWidth={2.25} />
                        {notYet[i]}
                      </span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Card tone="plain" className="mt-6" id="plan-b">
          <h3 className="text-title-3 font-semibold text-label">Plan B: if a carer is unwell</h3>
          <CheckList
            className="mt-4"
            items={[
              "Before you fly, I send you my free days during your trip, so you know which extra blocks I could add.",
              "The handover pack has an 'If a carer is unwell' plan: your backup adult, who calls whom, and what the school or kinder has been told.",
              "I can't promise on-call cover, so we always agree a local emergency contact too.",
            ]}
          />
          <ArrowLink href="/printables/handover-pack#if-a-carer-is-unwell" className="mt-2">
            See the plan in the handover pack
          </ArrowLink>
        </Card>
      </Section>

      <Section
        id="packages"
        tone="alt"
        title="Packages for your trip"
        intro={`Fortnight Away covers ${plans.fortnight_away.hours} hours for ${aud(plans.fortnight_away.price)}. Booked casually, the same hours would be ${aud(fortnightCasual)}.`}
      >
        <Card tone="accent" className="mb-8">
          <h3 className="text-title-3 font-semibold text-label">Example: a 4-year-old and a toddler, two weeks away</h3>
          <p className="mt-2 text-callout text-label-secondary">
            Fortnight Away as {plans.fortnight_away.hours / away.visitHoursMin} blocks of {away.visitHoursMin} hours:
            mornings while the toddler naps and the grandparents rest, or afternoons after kinder. That&apos;s{" "}
            {aud(plans.fortnight_away.price)}, or {perHour(effectiveRate(plans.fortnight_away.price, plans.fortnight_away.hours))}.
            Need more than {plans.fortnight_away.hours} hours? Add an Hour Pack ({plans.pack_10.hours} hours for{" "}
            {aud(plans.pack_10.price)}) or extra blocks at {perHour(rates.standard)}, if I&apos;m free.
          </p>
        </Card>
        <PricingTable planIds={["week_away", "pack_10", "trip_ready"]} />
        <Card tone="plain" className="mt-8">
          <h3 className="text-title-3 font-semibold text-label">Deposits and changes, in plain words</h3>
          <CheckList
            className="mt-4"
            columns={2}
            items={[
              `A ${pk.depositPct}% deposit holds your dates. The balance is due ${pk.balanceDueDaysBefore} days before the first visit.`,
              `Cancel ${pk.fullRefundDays} or more days before the first visit: full refund.`,
              `${pk.balanceDueDaysBefore}–${pk.fullRefundDays - 1} days before: I keep the deposit, or you can move your dates once within ${pk.moveDatesWithinMonths} months.`,
              `Under ${pk.balanceDueDaysBefore} days: 50% of the package. Under 48 hours: the affected days in full.`,
              `Unused hours become Hour Pack credit, valid ${away.unusedHoursCreditMonths} months.`,
              "If I can't provide the service, you get a full refund of anything not delivered.",
            ]}
          />
        </Card>
      </Section>

      <Section
        id="handover-pack"
        title="Before you fly: the handover pack"
        intro="One document, filled in together, that the carers can grab when they need it. Print it, stick it on the fridge, and take a photo of it for your phone."
      >
        <div className="grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {handoverSections.map((s) => (
              <li key={s.id} className="rounded-card bg-surface p-4 shadow-card sm:p-5">
                <h3 className="text-callout font-semibold text-label">{s.title}</h3>
                <p className="mt-1 hidden text-footnote text-label-secondary sm:block">{s.why}</p>
              </li>
            ))}
          </ul>
          <div className="space-y-5">
            <Card tone="accent">
              <h3 className="text-title-3 font-semibold text-label">Get the printable pack</h3>
              <p className="mt-2 text-callout text-label-secondary">
                Every section with space to write, ready to print at home.
              </p>
              <ButtonLink href="/printables/handover-pack" className="mt-5" chevron>
                Open the handover pack
              </ButtonLink>
            </Card>
            <div>
              <h3 className="text-callout font-semibold text-label">Official guidance on consent and authority</h3>
              <ul className="mt-3 space-y-2 text-callout">
                {consentGuidance.slice(0, 2).map((g) => (
                  <li key={g.url}>
                    <TextLink href={g.url}>{g.label}</TextLink>
                  </li>
                ))}
              </ul>
            </div>
            <Notice>
              This checklist is not legal advice, and I don&apos;t provide legal templates. If there are parenting
              orders, or you&apos;re unsure who can consent to what, get legal advice before you go.
            </Notice>
          </div>
        </div>
      </Section>

      <Section
        id="book-early"
        tone="alt"
        title="Book early for your trip dates"
        intro="Trips often land in the school holidays, and I'm one person, so earlier means more days to choose from. This is the timeline that works."
      >
        <Steps steps={timeline} columns={3} />
        <Notice tone="accent" icon="calendar" className="mt-6">
          <strong className="font-semibold">Leaving sooner? Ask anyway.</strong> What I need is the free video call
          and the handover with you and the carers before you fly. The balance is due {pk.balanceDueDaysBefore} days
          before the first visit. The sooner you ask, the more days I can offer.
        </Notice>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/book?type=booking&service=holiday_cover&plan=fortnight_away" chevron>
            Check my trip dates
          </ButtonLink>
          <ButtonLink href="/guides/leaving-kids-with-grandparents-while-you-travel#options" variant="secondary">
            Compare your options
          </ButtonLink>
        </div>
      </Section>

      <Section id="waitlist" title="Not yet: overnight and live-in care">
        <WaitlistBanner href="/book?type=waitlist" />
        <p className="mt-4 text-callout text-label-secondary">
          I don&apos;t offer overnight, live-in or travel-nanny care, and I won&apos;t until I can do it properly. The
          waitlist doesn&apos;t book anything, I never show how many people are on it, and you&apos;ll hear first if
          it opens.
        </p>
      </Section>
    </>
  );
}
