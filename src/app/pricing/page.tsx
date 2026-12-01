import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { FoundingFamilies } from "@/components/FoundingFamilies";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ScrollArea } from "@/components/content/ScrollArea";
import { CostCalculator } from "@/components/pricing/CostCalculator";
import { WorkedExamples } from "@/components/pricing/WorkedExamples";
import { AddOnsTable, PlanCardView, PricingTable } from "@/components/PricingTable";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { pricingFaqs } from "@/content/faqs";
import {
  aud,
  isDateNightClubFull,
  minimumHours,
  perHour,
  planCards,
  plans,
  policies,
  pricing,
  rates,
} from "@/data/pricing";
import type { QuoteInput } from "@/lib/calculator";
import { formatLongDate, formatMonthYear, formatWeekdayDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { graph, pricingServiceNode } from "@/lib/schema";
import { offers } from "@/site.config";

export const metadata = pageMetadata({
  title: `Babysitting Rates Melbourne: ${perHour(rates.standard)}`,
  description: `Clear babysitting prices in Melbourne: ${aud(rates.standard)} an hour, regular-family plans and holiday bundles, with worked examples so you know the total before you book.`,
  path: "/pricing",
});

/* Worked examples, priced live by the calculator so they never drift. */
const base: QuoteInput = {
  date: "",
  start: "19:00",
  end: "23:00",
  children: 2,
  secondFamily: false,
  setting: "home",
  shortNotice: false,
  member: false,
  foundingFirstBooking: false,
  outsideArea: false,
};

const examples: { label: string; input: QuoteInput }[] = [
  { label: "Saturday date night, 7–11pm, 2 children", input: { ...base, date: "2027-02-13" } },
  { label: "Friday 7pm to 12:30am, 3 children", input: { ...base, end: "00:30", children: 3 } },
  { label: "New Year's Eve, 6pm to 12:30am", input: { ...base, date: "2027-12-31", start: "18:00", end: "00:30" } },
  {
    label: "Hotel, Tuesday 6–9pm, 1 child",
    input: { ...base, start: "18:00", end: "21:00", setting: "hotel", children: 1 },
  },
  {
    label: "Sunday 2–4pm, booked the same morning",
    input: { ...base, start: "14:00", end: "16:00", shortNotice: true },
  },
  ...(pricing.foundingOffer.active
    ? [
        {
          label: "Founding Family first booking, Saturday 6–10pm",
          input: { ...base, start: "18:00", end: "22:00", foundingFirstBooking: true },
        },
      ]
    : []),
];

const m = pricing.market;
const comparisonRows = [
  {
    who: "Melody's Babysitting",
    comes: "Melody, every time",
    hourly: `${aud(rates.standard)} (up to ${pricing.childrenIncluded} children)`,
    fees: pricing.bookingFee === 0 ? "None" : aud(pricing.bookingFee),
    minimum: `${minimumHours.standard} hours (${pricing.weekendEvening.minHours} on Fri and Sat evenings)`,
    meet: offers.meetAndGreet.free ? `Free ${offers.meetAndGreet.minutes}-minute meet-and-greet` : "Meet-and-greet",
  },
  {
    who: "A Melbourne babysitting agency (typical)",
    comes: "A sitter from the agency's pool; may differ each time",
    hourly: `About ${aud(m.agencyHourly.min)}–${aud(m.agencyHourly.max)}`,
    fees: `About ${aud(m.agencyBookingFee.min)}–${aud(m.agencyBookingFee.max)} per booking`,
    minimum: "Usually 3 hours",
    meet: "Varies by agency",
  },
  {
    who: "An app or directory (typical)",
    comes: "Whoever you find and check yourself",
    hourly: `Often ${aud(m.independentHourly.min)}–${aud(m.independentHourly.max)}`,
    fees: `Membership or access fees, roughly ${aud(m.platformAccessFee.min)}–${aud(m.platformAccessFee.max)} to start`,
    minimum: "Set by each sitter",
    meet: "Up to you to arrange",
  },
];

const dncPerks = [
  `Priority Friday and Saturday nights: book up to ${pricing.memberships.priorityWeeksAhead} weeks ahead (everyone else ${pricing.memberships.standardWeeksAhead})`,
  "No short-notice fee",
  `Extra hours ${perHour(rates.member)}`,
  `Price locked for ${pricing.memberships.priceLockMonths} months`,
  `Unused hours roll over ${pricing.memberships.rolloverMonths} month`,
  "Pause once a year for up to a month, for example while you travel",
  "Use your hours any day, 7am to midnight, not only at night",
  "If I can't offer you a suitable time, your hours roll over or I refund them, your choice",
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={graph(pricingServiceNode())} />

      <PageHeader
        crumbs={[{ name: "Pricing", path: "/pricing" }]}
        eyebrow="Pricing"
        title="Babysitting prices, clearly laid out"
        intro={
          <>
            <strong className="font-semibold text-label">Simple, honest pricing.</strong> {aud(rates.standard)} an
            hour for up to {pricing.childrenIncluded === 2 ? "two" : pricing.childrenIncluded} children. No booking
            fees, no agency fees, no surprises. Want a regular night out, after-school help or cover while you
            travel? A plan gets you a better rate and first pick of dates.
          </>
        }
        meta={`Prices in AUD. Last updated ${formatLongDate(pricing.effectiveFrom)}.`}
      />

      <Section
        id="hourly"
        title="Hourly rate"
        intro={`${aud(rates.standard)} an hour, any day from 7am to midnight, for up to ${pricing.childrenIncluded} children from one family. A ${minimumHours.standard}-hour date night is ${minimumHours.standard} × ${aud(rates.standard)} = ${aud(minimumHours.standard * rates.standard)}.`}
      >
        <PricingTable planIds={["casual", "hotel", "trip_ready"]} />
      </Section>

      <Section
        id="holidays"
        tone="alt"
        title="Going away and school-holiday packages"
        intro={`Full days through the Victorian school holidays, and daytime help for the grandparents while you travel. A ${pricing.packages.depositPct}% deposit holds your dates.`}
      >
        <PricingTable planIds={["holiday_day", "week_away", "overnight"]} />
      </Section>

      <Section
        id="gift"
        title="Gift a Date Night"
        intro="For grandparents, friends and Christmas: a real voucher with real terms."
      >
        <div className="grid gap-8 md:grid-cols-[minmax(0,26rem)_1fr] md:items-start">
          <PlanCardView plan={planCards.gift_date_night} />
          <Card tone="plain">
            <h3 className="text-title-3 font-semibold text-label">How it works</h3>
            <ol className="mt-4 list-decimal space-y-2.5 pl-5 text-callout text-label-secondary marker:text-label-tertiary">
              <li>Request a voucher and tell me who it&apos;s for.</li>
              <li>I confirm and send payment details. It&apos;s paid up front.</li>
              <li>
                I email you the voucher with its {pricing.giftVoucher.expiryYears}-year expiry date printed on it, ready
                to print or forward.
              </li>
              <li>The family books with me like anyone else, after a free video hello.</li>
            </ol>
          </Card>
        </div>
      </Section>

      <Section
        id="plans"
        tone="alt"
        title="For regular families, once we've met"
        intro="Regular nights out, weekly after-school care or prepaid hours. Try a booking or two first, then save with a plan. Plans cost a little less per hour and get you first pick of dates."
      >
        <PricingTable planIds={["dnc_monthly", "dnc_fortnightly", "after_school", "pack_10"]} columns={2} />
        <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <Card>
            <h3 className="text-title-3 font-semibold text-label">Date Night Club perks</h3>
            <ul className="mt-4 grid gap-2.5 text-callout text-label sm:grid-cols-2">
              {dncPerks.map((perk) => (
                <li key={perk} className="flex gap-2.5">
                  <Icon name="check" className="mt-0.5 size-4.5 shrink-0 text-accent-text" strokeWidth={2.25} />
                  {perk}
                </li>
              ))}
            </ul>
          </Card>
          <Card tone="plain" className="self-start">
            <h3 className="text-title-3 font-semibold text-label">Why memberships are capped</h3>
            <p className="mt-3 text-callout text-label-secondary">
              There are only so many Friday and Saturday nights in a month, so I keep the Date Night Club to{" "}
              {pricing.memberships.dateNightClubCap} families. That way I can always honour member priority.
            </p>
            {isDateNightClubFull ? (
              <p className="mt-3 text-callout font-semibold text-notice">
                Memberships are full right now. Join the membership waitlist and I&apos;ll tell you when a place
                opens.
              </p>
            ) : null}
          </Card>
        </div>
      </Section>

      <Section
        id="calculator"
        title="What a typical booking costs"
        intro="Real totals from my price list, so you know what you'll pay before you book."
      >
        <WorkedExamples caption="Worked examples" examples={examples} />

        <div className="mt-10">
          <h3 className="mb-4 text-title-3 font-semibold text-label">Work out your own total</h3>
          <CostCalculator />
        </div>
      </Section>

      <Section
        id="compare"
        tone="alt"
        title="How independent and agency pricing compare"
        intro={`General categories, not named businesses. Ranges come from published Melbourne agency and platform prices I checked in ${formatMonthYear(m.checkedOn)}. Prices change, so always check with any provider.`}
      >
        <ScrollArea label="Independent babysitter, agency and app pricing compared">
          <table className="w-full min-w-[48rem] text-left text-callout">
            <caption className="sr-only">Independent babysitter, agency and app pricing compared</caption>
            <thead className="bg-fill/60 text-footnote font-semibold text-label-secondary">
              <tr>
                <th scope="col" className="px-5 py-3 sm:px-7">
                  &nbsp;
                </th>
                <th scope="col" className="px-5 py-3">
                  Who comes
                </th>
                <th scope="col" className="px-5 py-3">
                  Hourly
                </th>
                <th scope="col" className="px-5 py-3">
                  Booking fees
                </th>
                <th scope="col" className="px-5 py-3">
                  Minimum
                </th>
                <th scope="col" className="px-5 py-3 sm:pr-7">
                  Meeting first
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-separator">
              {comparisonRows.map((row, i) => (
                <tr key={row.who} className={i === 0 ? "bg-accent-soft/60" : undefined}>
                  <th scope="row" className="px-5 py-4 font-semibold text-label sm:px-7">
                    {row.who}
                  </th>
                  <td className="px-5 py-4 text-label-secondary">{row.comes}</td>
                  <td className="px-5 py-4 text-label-secondary">{row.hourly}</td>
                  <td className="px-5 py-4 text-label-secondary">{row.fees}</td>
                  <td className="px-5 py-4 text-label-secondary">{row.minimum}</td>
                  <td className="px-5 py-4 text-label-secondary sm:pr-7">{row.meet}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
      </Section>

      <Section
        id="extras"
        title="Extras, public holidays and cancellations"
        intro={`Two children are included. Everything else is listed here, and the calculator adds it up for you.`}
      >
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <AddOnsTable />
            <details className="group mt-5 rounded-card bg-surface p-6 shadow-card">
              <summary className="flex min-h-11 items-center justify-between gap-3 text-callout font-semibold text-label">
                Victorian public holidays I charge {perHour(rates.publicHoliday)} on
                <Icon
                  name="chevronDown"
                  className="size-5 text-label-tertiary transition-transform group-open:rotate-180"
                  strokeWidth={2}
                />
              </summary>
              <ul className="mt-3 grid gap-1.5 text-footnote text-label-secondary sm:grid-cols-2">
                {pricing.publicHolidays.map((h) => (
                  <li key={h.date}>
                    <span className="font-medium text-label">{formatWeekdayDate(h.date)}</span>{" "}
                    {h.date.slice(0, 4)}: {h.name}
                    {"tbc" in h && h.tbc ? " (to be confirmed)" : ""}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-footnote text-label-tertiary">
                New Year&apos;s Eve from 5pm and Christmas Day are {perHour(rates.peak)}. Metro Melbourne dates.
              </p>
            </details>
          </div>
          <dl className="space-y-5">
            {policies.map((p) => (
              <div key={p.title} className="rounded-card bg-surface p-6 shadow-card">
                <dt className="text-callout font-semibold text-label">{p.title}</dt>
                <dd className="mt-1.5 text-callout text-label-secondary">{p.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {offers.foundingFamilies.active ? (
        <Section id="founding-families" tone="alt" title="Founding Families offer">
          <FoundingFamilies />
        </Section>
      ) : null}

      <Section id="pricing-faq" width="narrow" title="Pricing questions">
        <Faq items={pricingFaqs} schema />
      </Section>

      <CtaBanner
        title="Know your total, then check my availability"
        body={`Tell me your dates and I'll confirm the price before anything is booked. Packages need a ${plans.week_away.depositPct}% deposit; casual bookings are paid afterwards.`}
        primary={{ label: "Check my dates", href: "/book?type=booking" }}
        secondary={{
          label: offers.meetAndGreet.free ? "Free video hello first" : "Video hello first",
          href: "/book?type=meet_and_greet",
        }}
      />
    </>
  );
}
