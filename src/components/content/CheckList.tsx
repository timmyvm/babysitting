import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/icons";
import { cn } from "@/lib/cn";

/** A list with leading icons (tick by default). */
export function CheckList({
  items,
  icon = "check",
  columns = 1,
  className,
  tone = "accent",
}: {
  items: ReactNode[];
  icon?: IconName;
  columns?: 1 | 2;
  className?: string;
  tone?: "accent" | "muted";
}) {
  return (
    <ul className={cn("grid gap-3 text-callout text-label", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((item, i) => (
        <li key={i} className="flex gap-2.5">
          <Icon
            name={icon}
            className={cn("mt-0.5 size-4.5 shrink-0", tone === "accent" ? "text-accent-text" : "text-label-tertiary")}
            strokeWidth={2.25}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
