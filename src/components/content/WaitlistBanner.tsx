import Link from "next/link";
import { Icon } from "@/components/icons";
import { getService } from "@/site.config";

const waitlistHref = `/services/${getService("holiday_cover")?.slug ?? "holiday-cover"}#waitlist`;

/** Slim "not available yet" banner for overnight and live-in care. Never shows counts. */
export function WaitlistBanner({ href = waitlistHref }: { href?: string }) {
  return (
    <div className="flex flex-col gap-3 rounded-card border border-dashed border-separator bg-surface/60 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
      <p className="flex items-start gap-3 text-callout text-label">
        <Icon name="bed" className="mt-0.5 size-5 shrink-0 text-label-tertiary" />
        <span>
          <strong className="font-semibold">Overnight and live-in care:</strong> not available yet. Join the waitlist.
        </span>
      </p>
      <Link
        href={href}
        className="inline-flex min-h-11 shrink-0 items-center gap-1 text-callout font-semibold text-accent-text underline-offset-4 hover:underline"
      >
        Join the waitlist
        <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
      </Link>
    </div>
  );
}
