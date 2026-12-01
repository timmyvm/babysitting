import { Icon } from "@/components/icons";
import { Badge } from "@/components/ui/Badge";
import type { CredentialStatus } from "@/lib/credentials";
import { cn } from "@/lib/cn";

/**
 * One credential (trust.md §12.1 render logic).
 * Verified: label · issuer · "Expires {Mon YYYY}" · "Checked {Mon YYYY}" ·
 *           number (if showNumber) · "Check it yourself →".
 * Not verified: the commitment in a neutral "My commitment" style. No tick.
 */
export function CredentialCard({ credential: c, className }: { credential: CredentialStatus; className?: string }) {
  return (
    <article className={cn("flex h-full flex-col rounded-card bg-surface p-6 shadow-card sm:p-7", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-title-3 font-semibold text-label">{c.label}</h3>
        {c.isVerified ? (
          <Badge tone="success">
            <Icon name="check" className="size-3.5" strokeWidth={2.5} />
            Verified
          </Badge>
        ) : (
          <Badge tone="neutral">My commitment</Badge>
        )}
      </div>

      {c.isVerified ? (
        <dl className="mt-4 grid gap-1.5 text-callout text-label-secondary">
          {c.issuer ? (
            <div>
              <dt className="sr-only">Issued by</dt>
              <dd>{c.issuer}</dd>
            </div>
          ) : null}
          {c.coverAmount ? (
            <div>
              <dt className="sr-only">Cover</dt>
              <dd>{c.coverAmount} cover</dd>
            </div>
          ) : null}
          {c.number ? (
            <div className="flex gap-1">
              <dt>{c.key === "abn" ? "ABN:" : "Card number:"}</dt>
              <dd className="font-mono">{c.number}</dd>
            </div>
          ) : null}
          {c.holderSurname ? (
            <div className="flex gap-1">
              <dt>Surname on the card:</dt>
              <dd>{c.holderSurname}</dd>
            </div>
          ) : null}
          {c.expires ? (
            <div className="flex gap-1">
              <dt>Expires</dt>
              <dd>{c.expires}</dd>
            </div>
          ) : null}
          {c.checked ? (
            <div className="flex gap-1">
              <dt>Checked</dt>
              <dd>{c.checked}</dd>
            </div>
          ) : null}
        </dl>
      ) : (
        <p className="mt-4 text-callout text-label-secondary">{c.commitment}</p>
      )}

      <p className="mt-3 text-footnote text-label-tertiary">{c.detail}</p>

      <div className="mt-auto pt-5 text-callout">
        {c.howToVerify.url ? (
          <a
            href={c.howToVerify.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            {c.isVerified ? "Check it yourself" : "How to check this"}
            <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
            <span className="sr-only"> (opens in a new tab): {c.howToVerify.label}</span>
          </a>
        ) : (
          <p className="text-label-secondary">{c.howToVerify.label}</p>
        )}
      </div>
    </article>
  );
}
