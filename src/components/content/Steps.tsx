import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface Step {
  title: string;
  body: ReactNode;
  /** Small label above the title, e.g. "8 weeks out". */
  kicker?: string;
}

/** Numbered steps as cards (an ordered list, so screen readers announce the count). */
export function Steps({
  steps,
  columns = 3,
  headingLevel = "h3",
  className,
}: {
  steps: Step[];
  columns?: 2 | 3 | 4 | 5;
  headingLevel?: "h3" | "h4";
  className?: string;
}) {
  const Heading = headingLevel;
  const cols: Record<number, string> = {
    2: "sm:grid-cols-2",
    3: "sm:grid-cols-2 lg:grid-cols-3",
    4: "sm:grid-cols-2 lg:grid-cols-4",
    // Five narrow cards are cramped at desktop widths, so they wrap 3 + 2.
    5: "sm:grid-cols-2 lg:grid-cols-3",
  };
  return (
    <ol className={cn("grid gap-5", cols[columns], className)}>
      {steps.map((step, i) => (
        <li key={step.title} className="flex flex-col rounded-card bg-surface p-6 shadow-card">
          <span
            aria-hidden="true"
            className="flex size-9 items-center justify-center rounded-full bg-accent text-callout font-semibold text-on-accent"
          >
            {i + 1}
          </span>
          {step.kicker ? (
            <p className="mt-4 text-footnote font-semibold tracking-wide text-accent-text uppercase">{step.kicker}</p>
          ) : null}
          <Heading className={cn("text-title-3 font-semibold text-label", step.kicker ? "mt-1" : "mt-4")}>
            <span className="sr-only">Step {i + 1}: </span>
            {step.title}
          </Heading>
          <div className="mt-2 text-callout text-label-secondary">{step.body}</div>
        </li>
      ))}
    </ol>
  );
}
