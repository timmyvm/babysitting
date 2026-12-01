import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "neutral" | "accent" | "success" | "notice";

const tones: Record<Tone, string> = {
  neutral: "bg-fill text-label-secondary",
  accent: "bg-accent-soft text-accent-text",
  success: "bg-success-soft text-success",
  notice: "bg-notice-soft text-notice",
};

/** A small pill label. Use `success` only for genuinely verified facts. */
export function Badge({
  tone = "neutral",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-footnote leading-tight font-semibold",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
