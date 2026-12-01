import Link from "next/link";
import { Icon } from "@/components/icons";
import { Container } from "@/components/ui/Section";
import { schoolBreaks } from "@/data/calendar";
import { aud, minimumHours, perHour, plans, pricing, rates } from "@/data/pricing";
import { formatWeekdayDate } from "@/lib/format";
import { getMelbourneToday } from "@/lib/today";
import { season } from "@/site.config";

/**
 * What parents need in the next few weeks, from real dates and prices
 * (src/data/calendar.ts, src/data/pricing.ts). Shown only between
 * season.showFrom and season.showUntil. No countdowns, no "spots left".
 */
export async function SeasonStrip() {
  const today = await getMelbourneToday();
  if (today < season.showFrom || today > season.showUntil) return null;

  const summer = schoolBreaks.find((b) => b.id.startsWith("summer") && b.to >= today);
  const year = today.slice(0, 4);
  const inDecember = today.slice(5, 7) === "12";
  const nyeRule = pricing.peakRules.find((r) => r.month === 12 && r.day === 31);

  const items = [
    summer ? `Holiday Days ${aud(plans.holiday_day.price)} (${plans.holiday_day.hours} hrs)` : null,
    inDecember && today <= `${year}-12-24` ? `Christmas party nights ${perHour(rates.standard)}` : null,
    inDecember && nyeRule && today <= `${year}-12-31`
      ? `New Year's Eve from 5pm ${perHour(rates.peak)} (${minimumHours.peak}-hr min)`
      : null,
  ].filter((x): x is string => Boolean(x));
  if (!summer && !items.length) return null;

  return (
    <section aria-label="Summer holidays" className="border-t border-separator bg-accent-soft/60">
      <Container className="flex flex-col gap-4 py-6 sm:py-7 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex gap-3">
          <Icon name="sun" className="mt-0.5 size-6 shrink-0 text-accent-text" />
          <div>
            <p className="text-callout font-semibold text-label">
              {summer
                ? `Summer holidays: ${formatWeekdayDate(summer.from)} to ${formatWeekdayDate(summer.to)}`
                : "Over the holidays"}
            </p>
            <p className="mt-0.5 text-footnote text-label-secondary">{items.join(" · ")}</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-1 text-callout">
          {summer ? (
            <Link
              href="/book?type=booking&service=school_holidays&plan=holiday_day"
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              Hold holiday days
              <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
            </Link>
          ) : null}
          <Link
            href="/book?type=booking&service=date_night"
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            {inDecember ? "Book a party night" : "Book a night out"}
            <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
          </Link>
        </div>
      </Container>
    </section>
  );
}
