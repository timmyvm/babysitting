import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Width = "narrow" | "default" | "wide";

const widths: Record<Width, string> = {
  narrow: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

/** Page-width container with the standard side padding. */
export function Container({
  width = "default",
  className,
  children,
}: {
  width?: Width;
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("mx-auto w-full px-5 sm:px-8", widths[width], className)}>{children}</div>;
}

interface SectionProps extends Omit<ComponentProps<"section">, "title" | "className"> {
  /** Alternate background for rhythm between sections. */
  tone?: "default" | "alt";
  width?: Width;
  eyebrow?: string;
  /** Rendered as the section's h2. */
  title?: ReactNode;
  intro?: ReactNode;
  /** Centre the header text. */
  centered?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * A page section on the 8pt grid: generous vertical rhythm, optional eyebrow,
 * h2 title and intro. Pass `id` to make it linkable.
 */
export function Section({
  tone = "default",
  width = "default",
  eyebrow,
  title,
  intro,
  centered = false,
  className,
  children,
  id,
  ...props
}: SectionProps) {
  const headingId = id && title ? `${id}-title` : undefined;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-16 sm:py-24", tone === "alt" && "bg-canvas-alt", className)}
      {...props}
    >
      <Container width={width}>
        {title || eyebrow || intro ? (
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            intro={intro}
            centered={centered}
            headingId={headingId}
          />
        ) : null}
        {children}
      </Container>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  centered,
  headingId,
  className,
}: {
  eyebrow?: string;
  title?: ReactNode;
  intro?: ReactNode;
  centered?: boolean;
  headingId?: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-10 max-w-3xl sm:mb-12", centered && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p className="mb-3 text-footnote font-semibold tracking-wide text-accent-text uppercase">{eyebrow}</p>
      ) : null}
      {title ? (
        <h2 id={headingId} className="text-title-2 font-semibold sm:text-title-1">
          {title}
        </h2>
      ) : null}
      {intro ? <div className="mt-4 text-body text-label-secondary sm:text-[1.1875rem]">{intro}</div> : null}
    </header>
  );
}
