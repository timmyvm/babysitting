import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ReviewsLink } from "@/components/SocialProof";
import { aud, foundingPlacesLeft, pricing, rates } from "@/data/pricing";
import { formatLongDate as formatLong } from "@/lib/format";
import { offers } from "@/site.config";

/**
 * The Founding Families launch offer (pricing.md §4). Renders only while
 * foundingOffer.active. Real terms, no countdowns, no invented scarcity.
 */
export function FoundingFamilies({ showReferral = true }: { showReferral?: boolean }) {
  const f = offers.foundingFamilies;
  if (!f.active) return null;

  const lockYear = f.lockUntil.slice(0, 4);
  const exampleHours = f.minHours;
  const exampleTotal = exampleHours * rates.standard;

  return (
    <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
      <Card tone="accent" className="sm:p-9">
        <Badge tone="accent">
          <Icon name="sparkle" className="size-3.5" />
          {f.showPlacesLeft ? `${foundingPlacesLeft} of ${f.householdsCap} places left` : `Limited to ${f.householdsCap} families`}
        </Badge>
        <h3 className="mt-4 text-title-2 font-semibold text-label">{f.title}</h3>
        <p className="mt-3 text-body text-label-secondary">
          I&apos;m new, and I&apos;d love to earn your trust. The first {f.householdsCap} families to book (by{" "}
          {formatLong(f.closesOn)}) get{" "}
          <strong className="text-label">
            {aud(f.discount)} off their first booking of {f.minHours} hours or more
          </strong>
          , including Holiday Days, Holiday Weeks and While You&apos;re Away packages, and{" "}
          <strong className="text-label">
            {aud(f.lockedRate)}/hr locked in until the end of {lockYear}
          </strong>
          .
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/book?type=booking&offer=founding" size="lg">
            Become a Founding Family
          </ButtonLink>
          <ButtonLink href="/book?type=meet_and_greet&offer=founding" size="lg" variant="secondary">
            {offers.meetAndGreet.free ? "Free video hello first" : "Video hello first"}
          </ButtonLink>
        </div>

        <details className="group mt-6">
          <summary className="inline-flex min-h-11 items-center gap-1 text-callout font-semibold text-accent-text">
            Offer terms
            <Icon name="chevronDown" className="size-4 transition-transform group-open:rotate-180" strokeWidth={2.25} />
          </summary>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-footnote text-label-secondary">
            <li>
              For the first {f.householdsCap} households to complete a paid booking made by {formatLong(f.closesOn)},
              whichever comes first.
            </li>
            <li>New families only, one per household.</li>
            <li>
              {aud(f.discount)} off your first booking of {f.minHours} hours or more, including Holiday Days, Holiday
              Weeks and While You&apos;re Away packages. For example, a Saturday 6–10pm date night is{" "}
              {aud(exampleTotal)} − {aud(f.discount)} = {aud(exampleTotal - f.discount)}. Not hotel, public holiday or
              peak rates.
            </li>
            <li>
              The lock covers the {aud(rates.standard)} standard rate and listed add-ons until{" "}
              {formatLong(f.lockUntil)}; not public holiday, peak or hotel rates.
            </li>
            <li>It doesn&apos;t stack with referral credit on the same booking.</li>
            <li>It never depends on leaving a review, sharing or referring anyone.</li>
          </ul>
        </details>
        <ReviewsLink className="mt-2" />
      </Card>

      <div className="grid gap-5">
        {showReferral ? (
          <Card>
            <div className="flex items-center gap-3">
              <Icon name="gift" className="size-6 text-accent-text" />
              <h3 className="text-title-3 font-semibold text-label">{offers.referral.title}</h3>
            </div>
            <p className="mt-3 text-callout text-label-secondary">{offers.referral.body}</p>
          </Card>
        ) : null}
        <Card>
          <div className="flex items-center gap-3">
            <Icon name="chat" className="size-6 text-accent-text" />
            <h3 className="text-title-3 font-semibold text-label">{offers.meetAndGreet.title}</h3>
          </div>
          <p className="mt-3 text-callout text-label-secondary">{offers.meetAndGreet.body}</p>
          {pricing.bookingFee === 0 ? (
            <p className="mt-3 text-footnote text-label-tertiary">No booking fees.</p>
          ) : null}
        </Card>
      </div>
    </div>
  );
}
