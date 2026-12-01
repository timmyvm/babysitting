import Link from "next/link";
import { Icon } from "@/components/icons";
import { Portrait } from "@/components/MeetMelody";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { aud, effectiveRate, gstLine, noFeesLine, perHour, plans, pricing, rates } from "@/data/pricing";
import { numberWord } from "@/lib/format";
import { capabilities, homeSeo, melody, melodyDisplayName, offers, serviceArea, serviceAreaLine } from "@/site.config";

const away = pricing.away;
const fortnight = plans.fortnight_away;
const visits = fortnight.hours / away.visitHoursMin;
const casualTotal = fortnight.hours * rates.standard;

/** The hero scenario as a worked example: two weeks away, grandparents minding the kids. */
function TravelExample() {
  return (
    <div className="rounded-[1.75rem] bg-surface p-6 shadow-raised sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <p className="text-footnote font-semibold tracking-wide text-label-tertiary uppercase">Example: going away</p>
        <Icon name="plane" className="size-5 text-accent-text" />
      </div>
      <p className="mt-3 text-title-3 font-semibold text-label">Two weeks overseas, grandparents minding the kids</p>
      <p className="mt-1 text-callout text-label-secondary">
        {fortnight.name}: {visits} visits of {away.visitHoursMin} hours, mornings or after kinder
      </p>
      <dl className="mt-6 space-y-2 border-t border-separator pt-5 text-callout">
        <div className="flex justify-between gap-4">
          <dt className="text-label-secondary">
            Same {fortnight.hours} hours booked casually ({perHour(rates.standard)})
          </dt>
          <dd className="font-medium text-label-secondary tabular-nums">{aud(casualTotal)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-label-secondary">Handover with you and the carers</dt>
          <dd className="font-medium text-label tabular-nums">Free</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-label-secondary">{fortnight.depositPct}% deposit holds your dates</dt>
          <dd className="font-medium text-label tabular-nums">{aud((fortnight.price * fortnight.depositPct) / 100)}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 border-t border-separator pt-4">
          <dt className="font-semibold text-label">
            {fortnight.name}
            <span className="block text-footnote font-normal text-label-tertiary">
              {perHour(effectiveRate(fortnight.price, fortnight.hours))}
            </span>
          </dt>
          <dd className="text-title-2 font-semibold text-label tabular-nums">{aud(fortnight.price)}</dd>
        </div>
      </dl>
      <p className="mt-4 text-footnote text-label-tertiary">
        {noFeesLine} {gstLine}
      </p>
      <Link
        href="/services/holiday-cover"
        className="mt-4 inline-flex min-h-11 items-center gap-1 text-callout font-semibold text-accent-text underline-offset-4 hover:underline"
      >
        How help while you travel works
        <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
      </Link>
    </div>
  );
}

/** Once a real photo exists, the hero card introduces Melody instead. */
function MeetCard() {
  return (
    <div className="flex flex-col items-center rounded-[1.75rem] bg-surface p-6 text-center shadow-raised sm:p-8">
      <Portrait size="md" />
      <p className="mt-4 text-title-3 font-semibold text-label">{melodyDisplayName}</p>
      <p className="mt-1 text-callout text-label-secondary">{serviceAreaLine() || "Babysitter in Melbourne"}</p>
      <Link
        href="/about"
        className="mt-3 inline-flex min-h-11 items-center gap-1 text-callout font-semibold text-accent-text underline-offset-4 hover:underline"
      >
        Meet me properly
        <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
      </Link>
    </div>
  );
}

export function Hero() {
  const where = serviceArea.base ? `${serviceArea.base}, Melbourne` : "Melbourne";
  const intro = `I'm ${melody.firstName}, a ${serviceArea.base ? `${serviceArea.base}-based` : "Melbourne"} babysitter for date nights, after-school care, school holidays, families visiting on holiday, and grandparents minding the kids while parents travel. It's ${perHour(rates.standard)} for up to ${numberWord(pricing.childrenIncluded)} children${pricing.bookingFee === 0 ? ", no booking fees" : ""}${capabilities.soloOperator ? ", and it's me every time." : "."}`;
  const area = serviceAreaLine();

  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-40 h-[36rem] bg-[radial-gradient(60%_60%_at_70%_30%,var(--accent-soft),transparent_70%)]"
      />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
        <div>
          <Badge tone="accent">
            {where} · {perHour(rates.standard)}
            {pricing.bookingFee === 0 ? " · no booking fees" : ""}
          </Badge>
          <h1 className="mt-5 text-title-1 font-semibold text-label sm:text-display">{homeSeo.h1}</h1>
          <p className="mt-6 max-w-xl text-body text-label-secondary sm:text-[1.1875rem] sm:leading-relaxed">{intro}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/book?type=booking" size="lg">
              Check my dates
            </ButtonLink>
            <ButtonLink href="/book?type=meet_and_greet" size="lg" variant="secondary">
              {offers.meetAndGreet.free ? "Free video hello first" : "Video hello first"}
            </ButtonLink>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-footnote text-label-secondary">
            {[
              area || null,
              `Up to ${pricing.childrenIncluded} children included`,
              "Nothing booked until we've both confirmed",
              capabilities.soloOperator ? "No stand-ins or strangers" : null,
            ]
              .filter((x): x is string => Boolean(x))
              .map((item) => (
                <li key={item} className="flex items-center gap-1.5">
                  <Icon name={item === area ? "mapPin" : "checkCircle"} className="size-4.5 text-accent-text" />
                  {item}
                </li>
              ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {melody.photo ? <MeetCard /> : <TravelExample />}
        </div>
      </Container>
    </section>
  );
}
