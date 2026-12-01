import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";

const base = "font-semibold text-accent-text underline decoration-accent-text/40 underline-offset-[3px] hover:decoration-accent-text";

/** Inline link. External URLs open in a new tab and say so to screen readers. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  if (/^https?:\/\//.test(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cn(base, className)}>
        {children}
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, className)}>
      {children}
    </Link>
  );
}

/** A standalone "Do this →" link with a 44px touch target. */
export function ArrowLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  const classes = cn(
    "inline-flex min-h-11 items-center gap-1 text-callout font-semibold text-accent-text underline-offset-4 hover:underline",
    className,
  );
  const external = /^https?:\/\//.test(href);
  const inner = (
    <>
      {children}
      <Icon name={external ? "external" : "arrowRight"} className="size-4" strokeWidth={2.25} />
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
