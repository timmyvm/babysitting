import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { IconTile } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { aud, pricing, rates } from "@/data/pricing";
import { getCredentialStatuses } from "@/lib/credentials";
import { capabilities, offers } from "@/site.config";

interface Reason {
  icon: IconName;
  title: string;
  body: string;
  /** The card renders only when its gate is true. */
  gate: boolean;
  href?: string;
}

/**
 * "Why families choose Melody" (future-scale.md Appendix A §1). Honest
 * differentiators only: no stars, no family counts, no years of experience,
 * no response-time stats, no "#1", no competitor names.
 */
export async function WhyFamilies() {
  const credentials = await getCredentialStatuses();
  const wwccVerified = credentials.wwcc.isVerified;

  const reasons: Reason[] = [
    {
      icon: "person",
      title: "One familiar face",
      body: "Every booking is me. No roster, no stranger at the door.",
      gate: capabilities.soloOperator,
    },
    {
      icon: "tag",
      title: "No booking fees",
      body: `${aud(rates.standard)} an hour is the price. No booking, service or app fees.`,
      gate: pricing.bookingFee === 0,
    },
    {
      icon: "chat",
      title: "Meet me first, free",
      body: `A ${offers.meetAndGreet.minutes}-minute video hello before your first booking. No obligation.`,
      gate: capabilities.freeMeetAndGreet,
    },
    {
      icon: "plane",
      title: "Made for going away",
      body: "Week Away and Fortnight Away support for grandparents, with a handover before you fly and an update after every visit.",
      gate: true,
    },
    {
      icon: "calculator",
      title: "Know the total upfront",
      body: "The booking form and the calculator show your itemised total before you send anything. No booking fees, ever.",
      gate: true,
      href: "/pricing#calculator",
    },
    wwccVerified
      ? {
          icon: "shield",
          title: "Checks you can verify",
          body: "My Working with Children Check number, so you can look it up yourself.",
          gate: true,
          href: "/safety",
        }
      : {
          icon: "shield",
          title: "Clear commitments",
          body: "What I commit to: checks, first aid, clear policies.",
          gate: true,
          href: "/safety",
        },
  ];

  return (
    <Section
      id="why-families"
      eyebrow="Why families choose Melody"
      title="What you can count on"
      intro="Specifics, not adjectives. Here's what's true about every booking."
    >
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {reasons
          .filter((r) => r.gate)
          .map((r) => (
            <li key={r.title} className="flex flex-col rounded-card bg-surface p-6 shadow-card sm:p-7">
              <IconTile>
                <Icon name={r.icon} />
              </IconTile>
              <h3 className="mt-5 text-title-3 font-semibold text-label">{r.title}</h3>
              <p className="mt-2 text-callout text-label-secondary">{r.body}</p>
              {r.href ? (
                <Link
                  href={r.href}
                  className="mt-auto inline-flex min-h-11 items-center gap-1 pt-4 text-callout font-semibold text-accent-text underline-offset-4 hover:underline"
                >
                  {r.href === "/safety" ? "See my checks and rules" : "Try the calculator"}
                  <Icon name="chevronRight" className="size-4" strokeWidth={2.25} />
                </Link>
              ) : null}
            </li>
          ))}
      </ul>
    </Section>
  );
}
