/**
 * Testimonials and references render ONLY from config arrays, which are
 * empty by default (BRIEF rule 1). No stars, no Review schema, no counts.
 */
import { Icon } from "@/components/icons";
import { Card } from "@/components/ui/Card";
import { cn } from "@/lib/cn";
import { references, reviewLinks, testimonials, type Reference, type Testimonial } from "@/site.config";

const sourceLabel: Record<Testimonial["source"], string> = {
  google: "Google review",
  trustpilot: "Trustpilot review",
  direct: "Shared with permission",
};

export const hasTestimonials = testimonials.length > 0;

export function Testimonials({ items = testimonials }: { items?: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <li key={`${t.name}-${t.context}`}>
          <Card as="figure" className="flex h-full flex-col">
            <blockquote className="text-body text-label">“{t.quote}”</blockquote>
            <figcaption className="mt-auto pt-5 text-footnote text-label-secondary">
              <span className="font-semibold text-label">{t.name}</span> · {t.context}
              <br />
              {t.url ? (
                <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-accent-text hover:underline">
                  {sourceLabel[t.source]}
                </a>
              ) : (
                sourceLabel[t.source]
              )}
            </figcaption>
          </Card>
        </li>
      ))}
    </ul>
  );
}

/** "References" (not reviews), for /safety and /about. Renders nothing while empty. */
export function References({ items = references }: { items?: Reference[] }) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="text-title-3 font-semibold text-label">References</h3>
      <p className="mt-1 text-footnote text-label-tertiary">
        People who know me, shared with their written permission. Contact details after our meet-and-greet.
      </p>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {items.map((r) => (
          <li key={r.name}>
            <Card tone="plain">
              <p className="font-semibold text-label">{r.name}</p>
              <p className="mt-1 text-callout text-label-secondary">
                {r.kind === "character" ? "Character reference: " : ""}
                {r.relationship}
              </p>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * "Read my reviews on Google" as a plain link, once a profile exists. No
 * stars, no counts, no Review schema: families read them at the source.
 */
export function ReviewsLink({ className }: { className?: string }) {
  const links = [
    reviewLinks.google ? { href: reviewLinks.google, label: "Read my reviews on Google" } : null,
    reviewLinks.trustpilot ? { href: reviewLinks.trustpilot, label: "Read my reviews on Trustpilot" } : null,
  ].filter((l): l is { href: string; label: string } => Boolean(l));
  if (!links.length) return null;
  return (
    <p className={cn("flex flex-wrap gap-x-6 text-callout", className)}>
      {links.map((l) => (
        <a
          key={l.href}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
        >
          {l.label}
          <Icon name="external" className="size-4" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ))}
    </p>
  );
}
