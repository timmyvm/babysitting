import { CheckList } from "@/components/content/CheckList";
import { ArrowLink } from "@/components/content/TextLink";
import { Section } from "@/components/ui/Section";
import { getCredentialStatuses } from "@/lib/credentials";
import { capabilities, offers } from "@/site.config";

/**
 * "Safety on every booking" for service pages. Credentials are described as
 * held only when config verifies them (BRIEF rule 2); otherwise the
 * commitment is shown. Policies are true by choice, so they always show.
 */
export async function ServiceSafety({
  extra = [],
  tone,
  id = "safety",
}: {
  /** Service-specific rules, e.g. pool rules for hotels. */
  extra?: string[];
  tone?: "default" | "alt";
  id?: string;
}) {
  const c = await getCredentialStatuses();
  const items = [
    c.wwcc.isVerified
      ? `Victorian Working with Children Clearance${c.wwcc.expires ? `, expires ${c.wwcc.expires}` : ""}. You can check it yourself on Service Victoria.`
      : "I'll hold a current Victorian Working with Children Clearance before I care for any child, and you can check it yourself.",
    c.firstAid.isVerified
      ? `Childcare first aid and CPR (HLTAID012)${c.firstAid.issued ? `, completed ${c.firstAid.issued}` : ""}. CPR refreshed every year.`
      : "I'll complete childcare first aid and CPR (HLTAID012) before my first booking, and refresh CPR every year.",
    `${offers.meetAndGreet.free ? "A free" : "A"} ${offers.meetAndGreet.minutes}-minute video hello before your first booking, or in person when I arrive early for it.`,
    ...(capabilities.soloOperator ? ["It's me every time. No stand-ins, no guests, no one else at your door."] : []),
    "Your children are never left alone, even for a minute.",
    "Photos only if you opt in, sent only to you, then deleted. Never posted online.",
    ...extra,
  ];

  return (
    <Section
      id={id}
      tone={tone}
      title="Safety on every booking"
      intro="Specifics, not adjectives. Wherever I can, I've shown you how to check it yourself."
    >
      <CheckList items={items} columns={2} icon="shield" />
      <p className="mt-6">
        <ArrowLink href="/safety">See every check and rule I work by</ArrowLink>
      </p>
    </Section>
  );
}
