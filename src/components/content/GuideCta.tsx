import { ButtonLink } from "@/components/ui/Button";
import { aud, pricing } from "@/data/pricing";
import { cn } from "@/lib/cn";

export interface GuideCtaProps {
  title: string;
  body: string;
  /** Prefilled booking link. */
  primary: { label: string; href: string };
  /** The related service page. */
  secondary: { label: string; href: string };
  /** Smaller version for the middle of an article. */
  compact?: boolean;
  className?: string;
}

/**
 * The call to action inside and at the end of a guide: a prefilled booking
 * link first, the service page second, and the Founding Families offer in
 * one line (real terms, no countdown).
 */
export function GuideCta({ title, body, primary, secondary, compact = false, className }: GuideCtaProps) {
  const f = pricing.foundingOffer;
  const Heading = compact ? "p" : "h2";
  return (
    <aside
      data-print="hide"
      className={cn("not-prose rounded-card bg-accent-soft", compact ? "my-10 p-6" : "p-6 sm:p-9", className)}
    >
      <Heading className={cn("font-semibold text-label", compact ? "text-title-3" : "text-title-2")}>{title}</Heading>
      <p className="mt-2 text-callout text-label-secondary">{body}</p>
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={primary.href} chevron>
          {primary.label}
        </ButtonLink>
        <ButtonLink href={secondary.href} variant="secondary">
          {secondary.label}
        </ButtonLink>
      </div>
      {f.active ? (
        <p className="mt-4 text-footnote text-label-secondary">
          New here? The first {f.householdsCap} Founding Families get {aud(f.discount)} off their first booking of{" "}
          {f.minHours}+ hours.
        </p>
      ) : null}
    </aside>
  );
}
