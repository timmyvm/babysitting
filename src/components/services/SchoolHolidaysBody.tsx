import { DataTable } from "@/components/content/DataTable";
import { Steps } from "@/components/content/Steps";
import { ArrowLink, TextLink } from "@/components/content/TextLink";
import { PricingTable } from "@/components/PricingTable";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { breakStats, schoolBreaks, schoolCalendar } from "@/data/calendar";
import { aud, minimumHours, perHour, plans, pricing, rates } from "@/data/pricing";
import { formatLongDate, formatWeekdayDate } from "@/lib/format";
import { capabilities } from "@/site.config";

const dayPlan = [
  { kicker: "8:30am", title: "Arrive and plan", body: "A quick handover, then I send you the plan for the day." },
  {
    kicker: "Morning",
    title: capabilities.localOutings ? "Active play or an outing" : "Active play",
    body: capabilities.localOutings
      ? "Backyard games, a dance-off, or a walk to the park or library if you've said yes."
      : "Backyard games, a dance-off, an obstacle course in the hallway.",
  },
  { kicker: "Midday", title: "Lunch and a check-in", body: "Lunch from what you've left, and a short message to you." },
  { kicker: "Early afternoon", title: "Quiet time", body: "Books, puzzles, drawing or a rest. Screens only as you've agreed." },
  { kicker: "Afternoon", title: "A small project", body: "Baking, a craft, a cubby, a play to perform when you're home." },
  { kicker: "4:30pm", title: "Tidy-up and summary", body: "Kids' mess sorted and a short note on the day." },
];

/** /services/school-holidays: the H2s from seo-geo.md §3. */
export function SchoolHolidaysBody() {
  const rows = schoolBreaks.map((b) => {
    const stats = breakStats(b);
    return {
      key: b.id,
      header: b.name,
      cells: [
        b.tbc ? `From ${formatLongDate(b.from)} (end date to be confirmed)` : `${formatWeekdayDate(b.from)} ${b.from.slice(0, 4)} to ${formatWeekdayDate(b.to)} ${b.to.slice(0, 4)}`,
        b.tbc ? "–" : String(stats.weekdays),
        [
          stats.publicHolidays.length
            ? stats.publicHolidays
                .map((h) => `${h.name} (${formatWeekdayDate(h.date)}${h.tbc ? ", to be confirmed" : ""})`)
                .join("; ")
            : "None",
          b.tbc ? "; next year's holidays to be confirmed" : "",
        ].join(""),
      ],
    };
  });

  return (
    <>
      <Section
        id="dates"
        title="2027 Victorian school holiday dates"
        intro={
          <>
            Checked against{" "}
            <TextLink href={schoolCalendar.sourceUrl}>{schoolCalendar.sourceLabel}</TextLink> on{" "}
            {formatLongDate(schoolCalendar.checkedOn)}. {schoolCalendar.note}
          </>
        }
      >
        <DataTable
          caption="Victorian government school holidays, 2026–27 to 2027–28"
          columns={["Holidays", "Dates", "Weekdays", "Public holidays inside"]}
          rows={rows}
          minWidth="40rem"
        />
        <p className="mt-4 text-footnote text-label-tertiary">
          Public holidays are {perHour(rates.publicHoliday)} with a {minimumHours.publicHoliday}-hour minimum.
        </p>
      </Section>

      <Section
        id="half-and-full-days"
        tone="alt"
        title="Half days and full days"
        intro="Book a few hours so you can get through a meeting, or full days so you can work the whole week."
      >
        <ul className="grid gap-5 md:grid-cols-3">
          <li>
            <Card className="h-full">
              <h3 className="text-title-3 font-semibold text-label">Half day</h3>
              <p className="mt-2 text-title-2 font-semibold text-label">{perHour(rates.standard)}</p>
              <p className="mt-2 text-callout text-label-secondary">
                {minimumHours.standard} or 4 hours at the standard rate: {aud(minimumHours.standard * rates.standard)} to{" "}
                {aud(4 * rates.standard)}.
              </p>
            </Card>
          </li>
          <li>
            <Card className="h-full">
              <h3 className="text-title-3 font-semibold text-label">{plans.holiday_day.name}</h3>
              <p className="mt-2 text-title-2 font-semibold text-label">{aud(plans.holiday_day.price)}</p>
              <p className="mt-2 text-callout text-label-secondary">
                {plans.holiday_day.hours} hours, for example 8:30am to 4:30pm. That&apos;s{" "}
                {aud(plans.holiday_day.price / plans.holiday_day.hours)} an hour.
              </p>
            </Card>
          </li>
          <li>
            <Card className="h-full">
              <h3 className="text-title-3 font-semibold text-label">{plans.holiday_week.name}</h3>
              <p className="mt-2 text-title-2 font-semibold text-label">{aud(plans.holiday_week.price)}</p>
              <p className="mt-2 text-callout text-label-secondary">
                {plans.holiday_week.days} full days, Monday to Friday. That&apos;s{" "}
                {aud(plans.holiday_week.price / plans.holiday_week.hours)} an hour.
              </p>
            </Card>
          </li>
        </ul>
      </Section>

      <Section
        id="what-well-do"
        title="What we'll do"
        intro="Long holidays go better broken into good days. Here's a typical Holiday Day; we shape yours around your children's ages and your house rules."
      >
        <Steps steps={dayPlan} columns={3} />
        <p className="mt-6 text-callout text-label-secondary">
          You get the plan in the morning, a midday check-in and a summary at the end of the day.
          {capabilities.localOutings
            ? " Outings happen only if you've said yes in the handover; entry fees and fares are paid at cost."
            : ""}
        </p>
      </Section>

      <Section
        id="bundles"
        tone="alt"
        title="Holiday bundles"
        intro={`Holiday Days and Weeks cost less per hour than casual bookings. A ${pricing.packages.depositPct}% deposit holds your dates and the balance is due ${pricing.packages.balanceDueDaysBefore} days before the first day.`}
      >
        <PricingTable planIds={["holiday_day", "pack_10"]} columns={2} />
        <p className="mt-6 text-footnote text-label-tertiary">
          Cancel {pricing.packages.fullRefundDays}+ days before the first day for a full refund. From{" "}
          {pricing.packages.balanceDueDaysBefore} to {pricing.packages.fullRefundDays - 1} days, the deposit is kept or
          you can move your dates once within {pricing.packages.moveDatesWithinMonths} months.
        </p>
        <ArrowLink href="/pricing#extras" className="mt-2">
          All package terms
        </ArrowLink>
      </Section>

      <Section
        id="booking-early"
        title="Booking early"
        intro={`I look after one family per day, so holiday days go first-come. Once your leave is sorted, hold yours with a ${pricing.packages.depositPct}% deposit.`}
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="text-title-3 font-semibold text-label">Which breaks to plan first</h3>
            <p className="mt-3 text-callout text-label-secondary">
              The autumn break includes the Easter long weekend, and the spring break includes the AFL Grand Final
              Friday public holiday (date to be confirmed). Fewer working days to cover, but more families
              competing for the rest.
            </p>
          </Card>
          <Card>
            <h3 className="text-title-3 font-semibold text-label">Mixing your cover</h3>
            <p className="mt-3 text-callout text-label-secondary">
              Lots of families mix a holiday program, grandparents and a few days at home. My{" "}
              <TextLink href="/guides/victorian-school-holidays-2027-childcare">2027 holiday planner</TextLink>{" "}
              helps you count the days and compare options.
            </p>
          </Card>
        </div>
      </Section>
    </>
  );
}
