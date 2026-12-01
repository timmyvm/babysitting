import Link from "next/link";
import { Icon, type IconName } from "@/components/icons";
import { Container } from "@/components/ui/Section";
import { getCredentialStatuses } from "@/lib/credentials";
import { capabilities, offers } from "@/site.config";

interface Tile {
  icon: IconName;
  title: string;
  body: string;
  verified?: boolean;
}

/**
 * Homepage trust strip (trust.md §12.2). Commitments and policies always
 * show; a credential is described as held only when config verifies it.
 */
export async function TrustStrip() {
  const c = await getCredentialStatuses();

  const wwccBody = c.wwcc.isVerified
    ? [
        "Victorian WWC Clearance",
        c.wwcc.number ? ` ${c.wwcc.number}` : "",
        c.wwcc.holderSurname ? ` (${c.wwcc.holderSurname})` : "",
        c.wwcc.expires ? `, expires ${c.wwcc.expires}` : "",
        ". Look it up on Service Victoria.",
      ].join("")
    : "A current Victorian WWC Clearance before I care for any child. You'll check it yourself.";

  const tiles: Tile[] = [
    {
      icon: "shield",
      // Titles are what a skimming parent reads, so they follow verification too (BRIEF rule 2).
      title: c.wwcc.isVerified ? "Check my WWC card yourself." : "WWC Check before any booking.",
      body: wwccBody,
      verified: c.wwcc.isVerified,
    },
    {
      icon: "heartPulse",
      title: c.firstAid.isVerified ? "Childcare first aid & CPR." : "First aid & CPR before my first booking.",
      body: c.firstAid.isVerified
        ? `HLTAID012${c.firstAid.issued ? `, completed ${c.firstAid.issued}` : ""}. I'll refresh CPR every year.`
        : "HLTAID012 childcare first aid, with CPR refreshed every year.",
      verified: c.firstAid.isVerified,
    },
    {
      icon: "chat",
      title: `${offers.meetAndGreet.title}.`,
      body: `${offers.meetAndGreet.minutes} minutes by video, before any booking.`,
    },
  ];

  if (capabilities.soloOperator) {
    tiles.push({
      icon: "person",
      title: "The same face every time.",
      body: "No stand-ins, no strangers, no guests.",
    });
  }

  return (
    <section aria-label="Checks and commitments" className="border-y border-separator bg-canvas-alt">
      <Container className="py-8 sm:py-10">
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((tile) => (
            <li key={tile.title} className="flex gap-3.5">
              <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-tile bg-surface text-accent-text shadow-card">
                <Icon name={tile.icon} className="size-5.5" />
              </span>
              <div>
                <p className="text-callout font-semibold text-label">
                  {tile.title}
                  {tile.verified ? <span className="sr-only"> Verified.</span> : null}
                </p>
                <p className="mt-0.5 text-footnote text-label-secondary">{tile.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-callout">
          <Link
            href="/safety"
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            See every check and rule I work by
            <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
          </Link>
        </p>
      </Container>
    </section>
  );
}
