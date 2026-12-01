import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";

/**
 * The "Quick answer" box: a 40–60 word direct answer near the top of a page
 * (seo-geo.md §6.2). Plain, quotable sentences that AI answers can lift.
 */
export function QuickAnswer({
  children,
  title = "Quick answer",
  className,
}: {
  children: ReactNode;
  title?: string;
  className?: string;
}) {
  return (
    <aside
      aria-label={title}
      className={cn("rounded-card border border-accent/25 bg-accent-soft p-6 sm:p-7", className)}
    >
      <p className="flex items-center gap-2 text-footnote font-semibold tracking-wide text-accent-text uppercase">
        <Icon name="sparkle" className="size-4" />
        {title}
      </p>
      <div className="mt-2 text-body text-label">{children}</div>
    </aside>
  );
}
