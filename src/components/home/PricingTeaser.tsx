import Link from "next/link";
import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { aud, gstLine, noFeesLine, planCards, pricing, rates, type PlanCard } from "@/data/pricing";
import { cn } from "@/lib/cn";
import { getMelbourneToday } from "@/lib/today";
import { offers, season } from "@/site.config";

/** Joining a club before meeting reads salesy, so the teaser starts with a hello. */
const dncTeaser: PlanCard = {
  ...planCards.dnc_monthly,
  cta: {
    label: offers.meetAndGreet.free ? "Free video hello first" : "Video hello first",
    href: "/book?type=meet_and_greet&plan=dnc_monthly",
  },
};

/** "Simple, upfront pricing" with the membership teaser (and the gift card before Christmas). */
export async function PricingTeaser() {
  const today = await getMelbourneToday();
  const showGift = today <= season.giftUntil;
  const teaser: PlanCard[] = [
    planCards.casual,
    planCards.week_away,
    dncTeaser,
    ...(showGift ? [planCards.gift_date_night] : []),
  ];

  return (
    <Section
      id="pricing"
      tone="alt"
      eyebrow="Pricing"
      title="Simple, upfront pricing"
      intro={`${aud(rates.standard)} an hour for up to ${pricing.childrenIncluded} children. No booking fees, no agency fees, no surprises. Regular families save with a plan and get first pick of dates.`}
    >
      <ul className={cn("grid gap-5 md:grid-cols-2", teaser.length === 4 ? "xl:grid-cols-4" : "lg:grid-cols-3")}>
        {teaser.map((plan) => (
          <li key={plan.id}>
            <article className="flex h-full flex-col rounded-card bg-surface p-6 shadow-card sm:p-7">
              <div className="flex min-h-6 flex-wrap gap-2">
                {plan.group ? <Badge tone="accent">{plan.group}</Badge> : null}
                {plan.waitlist ? <Badge tone="notice">Membership waitlist</Badge> : null}
              </div>
              <h3 className="mt-3 text-title-3 font-semibold text-label">
                {plan.id === "week_away" ? "While You're Away" : plan.name}
              </h3>
              <p className="mt-2 flex items-baseline gap-1.5">
                <span className="text-title-1 font-semibold tracking-tight text-label">{plan.price}</span>
                {plan.unit ? <span className="text-callout text-label-secondary">{plan.unit}</span> : null}
              </p>
              <p className="mt-2 text-callout text-label-secondary">{plan.tagline}</p>
              <ul className="mt-4 space-y-2 text-footnote text-label">
                {plan.features.slice(0, 3).map((f) => (
                  <li key={f} className="flex gap-2">
                    <Icon name="check" className="mt-0.5 size-4 shrink-0 text-accent-text" strokeWidth={2.25} />
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href={plan.cta.href}
                className="mt-auto inline-flex min-h-11 items-center gap-1 pt-5 text-callout font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                {plan.cta.label}
                <Icon name="chevronRight" className="size-4" strokeWidth={2.25} />
              </Link>
            </article>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-footnote text-label-tertiary">
          {noFeesLine} {gstLine}
        </p>
        <ButtonLink href="/pricing" variant="secondary" chevron>
          See all prices and the cost calculator
        </ButtonLink>
      </div>
    </Section>
  );
}
