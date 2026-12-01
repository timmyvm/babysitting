import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { IconTile } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { aud, plans } from "@/data/pricing";
import { getService } from "@/site.config";

interface TripCard {
  icon: IconName;
  title: string;
  body: string;
  price: string;
  href: string;
}

const cards: TripCard[] = [
  {
    icon: "plane",
    title: "Travelling without the kids",
    body: "Morning, nap-time and after-school blocks so grandparents or relatives get a break. A handover before you fly, and an update after every visit.",
    price: `Week Away ${aud(plans.week_away.price)} · Fortnight Away ${aud(plans.fortnight_away.price)}`,
    href: `/services/${getService("holiday_cover")?.slug}`,
  },
  {
    icon: "building",
    title: "Visiting Melbourne with kids",
    body: "Babysitting in your hotel, apartment or Airbnb. Video hello before you arrive.",
    price: `From ${aud(plans.hotel.ratePerHour)}/hr`,
    href: `/services/${getService("hotel_babysitting")?.slug}`,
  },
  {
    icon: "sun",
    title: "School holidays",
    body: "Holiday Days and Holiday Weeks at home.",
    price: `Holiday Day ${aud(plans.holiday_day.price)} · Holiday Week ${aud(plans.holiday_week.price)}`,
    href: `/services/${getService("school_holidays")?.slug}`,
  },
];

/** "Going away? Holiday & travel care" (future-scale.md Appendix A §2). */
export function GoingAway() {
  return (
    <Section
      id="going-away"
      tone="alt"
      eyebrow="Holiday & travel care"
      title="Going away? Help for whoever's minding the kids"
      intro="Planning a trip? I help in three ways, and I'm upfront about what I can't do yet."
    >
      <ul className="grid gap-5 md:grid-cols-3">
        {cards.map((card) => (
          <li key={card.title}>
            <Link
              href={card.href}
              className="group flex h-full flex-col rounded-card bg-surface p-6 shadow-card transition-[box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:shadow-raised sm:p-7"
            >
              <IconTile>
                <Icon name={card.icon} />
              </IconTile>
              <h3 className="mt-5 text-title-3 font-semibold text-label">{card.title}</h3>
              <p className="mt-2 text-callout text-label-secondary">{card.body}</p>
              <p className="mt-4 text-footnote font-semibold text-label">{card.price}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-callout font-semibold text-accent-text">
                See how it works
                <span className="sr-only">: {card.title}</span>
                <Icon name="chevronRight" className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-3 rounded-card border border-dashed border-separator bg-surface/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-3 text-callout text-label">
          <Icon name="bed" className="mt-0.5 size-5 shrink-0 text-label-tertiary" />
          <span>
            <strong className="font-semibold">Overnight and live-in care:</strong> not available yet. Join the
            waitlist.
          </span>
        </p>
        <Link
          href="/book?type=waitlist"
          className="inline-flex min-h-11 shrink-0 items-center gap-1 text-callout font-semibold text-accent-text underline-offset-4 hover:underline"
        >
          Join the waitlist
          <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
        </Link>
      </div>
    </Section>
  );
}
