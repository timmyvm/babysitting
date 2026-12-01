import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { addOns, planCards, type PlanCard } from "@/data/pricing";
import { cn } from "@/lib/cn";

/**
 * Plan cards from src/data/pricing.ts. Pass the ids to show, in order.
 * Every price comes from config.
 */
export function PricingTable({
  planIds,
  columns = 3,
  headingLevel = "h3",
  className,
}: {
  planIds: PlanCard["id"][];
  columns?: 2 | 3;
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-5 md:grid-cols-2", columns === 3 && "lg:grid-cols-3", className)}>
      {planIds.map((id) => (
        <li key={id}>
          <PlanCardView plan={planCards[id]} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}

export function PlanCardView({ plan, headingLevel = "h3" }: { plan: PlanCard; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <article
      className={cn(
        "flex h-full flex-col rounded-card p-6 sm:p-7",
        plan.comingLater ? "border border-dashed border-separator bg-canvas-alt" : "bg-surface shadow-card",
      )}
    >
      <div className="flex min-h-6 flex-wrap items-center gap-2">
        {plan.group ? <Badge tone="accent">{plan.group}</Badge> : null}
        {plan.waitlist ? <Badge tone="notice">Membership waitlist</Badge> : null}
        {plan.comingLater ? <Badge tone="neutral">Not offered yet</Badge> : null}
      </div>
      <Heading className="mt-3 text-title-3 font-semibold text-label">{plan.name}</Heading>
      {plan.price ? (
        <p className="mt-2 flex flex-wrap items-baseline gap-x-1.5">
          <span className="text-title-1 font-semibold tracking-tight text-label">{plan.price}</span>
          {plan.unit ? <span className="text-callout text-label-secondary">{plan.unit}</span> : null}
        </p>
      ) : null}
      <p className="mt-2 text-callout font-medium text-label-secondary">{plan.tagline}</p>
      {plan.features.length ? (
        <ul className="mt-5 space-y-2.5 text-callout text-label">
          {plan.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <Icon name="check" className="mt-0.5 size-4.5 shrink-0 text-accent-text" strokeWidth={2.25} />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      ) : null}
      {plan.note ? <p className="mt-4 text-footnote text-label-secondary">{plan.note}</p> : null}
      <p className="mt-5 text-footnote text-label-tertiary">
        <span className="font-semibold text-label-secondary">For: </span>
        {plan.idealFor}
      </p>
      <div className="mt-auto pt-6">
        <ButtonLink
          href={plan.cta.href}
          variant={plan.comingLater || plan.waitlist ? "secondary" : "primary"}
          className="w-full"
        >
          {plan.cta.label}
        </ButtonLink>
      </div>
    </article>
  );
}

/** Add-ons and surcharges (pricing.md §8). */
export function AddOnsTable({ caption = "Extras and surcharges" }: { caption?: string }) {
  return (
    <div className="overflow-hidden rounded-card bg-surface shadow-card">
      <table className="w-full text-left text-callout">
        <caption className="sr-only">{caption}</caption>
        <thead className="bg-fill/60 text-footnote font-semibold text-label-secondary">
          <tr>
            <th scope="col" className="px-5 py-3 sm:px-7">
              Extra
            </th>
            <th scope="col" className="px-5 py-3 text-right sm:px-7">
              Price
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-separator">
          {addOns.map((row) => (
            <tr key={row.item}>
              <th scope="row" className="px-5 py-4 font-medium text-label sm:px-7">
                {row.item}
              </th>
              <td className="px-5 py-4 text-right text-label-secondary sm:px-7">{row.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
