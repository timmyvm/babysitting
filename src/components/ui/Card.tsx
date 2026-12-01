import type { ComponentProps, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Tone = "default" | "alt" | "accent" | "plain";

const tones: Record<Tone, string> = {
  default: "bg-surface shadow-card",
  alt: "bg-surface-alt",
  accent: "bg-accent-soft",
  plain: "border border-separator",
};

interface CardProps extends Omit<ComponentProps<"div">, "className"> {
  as?: ElementType;
  tone?: Tone;
  /** Adds padding. Default true. */
  padded?: boolean;
  className?: string;
  children: ReactNode;
}

/** A soft, layered surface with a large continuous-feeling radius. */
export function Card({ as: Tag = "div", tone = "default", padded = true, className, children, ...props }: CardProps) {
  return (
    <Tag className={cn("rounded-card", tones[tone], padded && "p-6 sm:p-7", className)} {...props}>
      {children}
    </Tag>
  );
}

/** A rounded icon tile used at the top of cards. */
export function IconTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "flex size-11 shrink-0 items-center justify-center rounded-tile bg-accent-soft text-accent-text",
        className,
      )}
    >
      {children}
    </div>
  );
}
