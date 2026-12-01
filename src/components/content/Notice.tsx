import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/cn";

/** A calm inline notice: "not legal advice", "not offered yet", draft markers. */
export function Notice({
  children,
  icon = "info",
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  icon?: IconName;
  tone?: "neutral" | "notice" | "accent";
  className?: string;
}) {
  const tones = {
    neutral: "border-separator bg-canvas-alt text-label-secondary",
    notice: "border-notice/30 bg-notice-soft text-label",
    accent: "border-accent/25 bg-accent-soft text-label",
  };
  return (
    <div className={cn("flex gap-3 rounded-tile border px-5 py-4 text-callout", tones[tone], className)}>
      <Icon name={icon} className={cn("mt-0.5 size-5 shrink-0", tone === "notice" ? "text-notice" : "text-accent-text")} />
      <div>{children}</div>
    </div>
  );
}

/** Marker for legal pages until a lawyer has reviewed them. */
export function DraftNotice({ updated }: { updated: string }) {
  return (
    <Notice tone="notice" icon="clipboard">
      <p>
        <strong className="font-semibold">Plain-English draft: review before launch.</strong> This page explains how
        things work in everyday language. It hasn&apos;t been reviewed by a lawyer yet. Last updated {updated}.
      </p>
    </Notice>
  );
}
