/**
 * Form primitives: labelled fields with hints and errors wired up for screen
 * readers (aria-describedby / aria-invalid). Inputs are 44px+ tall for touch.
 */
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";

export const fieldClasses =
  "block w-full min-h-12 rounded-field border border-separator bg-surface px-4 py-2.5 text-body text-label placeholder:text-label-tertiary transition-colors duration-150 hover:border-fill-strong focus:border-accent focus:outline-none focus-visible:outline-3 focus-visible:outline-offset-0 focus-visible:outline-(--focus-ring) aria-invalid:border-danger";

interface FieldProps {
  id: string;
  label: ReactNode;
  hint?: ReactNode;
  error?: string;
  required?: boolean;
  /** "(optional)" after the label. */
  optional?: boolean;
  className?: string;
  children: ReactNode;
}

/** Label + control + hint + error. The control must use the same `id`. */
export function Field({ id, label, hint, error, required, optional, className, children }: FieldProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <label htmlFor={id} className="block text-callout font-semibold text-label">
        {label}
        {required ? (
          <span className="text-danger" aria-hidden="true">
            {" "}
            *
          </span>
        ) : null}
        {optional ? <span className="font-normal text-label-tertiary"> (optional)</span> : null}
      </label>
      {children}
      {hint ? (
        <p id={`${id}-hint`} className="text-footnote text-label-tertiary">
          {hint}
        </p>
      ) : null}
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="flex items-center gap-1.5 text-footnote font-medium text-danger">
      <Icon name="info" className="size-4 shrink-0" />
      {message}
    </p>
  );
}

/** aria props for a control inside <Field>. */
export function describedBy(id: string, { hint, error }: { hint?: unknown; error?: string }) {
  const ids = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean);
  return {
    "aria-describedby": ids.length ? ids.join(" ") : undefined,
    "aria-invalid": error ? true : undefined,
  } as const;
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(fieldClasses, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(fieldClasses, "min-h-28 resize-y", className)} {...props} />;
}

export function Select({ className, children, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(fieldClasses, "appearance-none pr-10", className)} {...props}>
        {children}
      </select>
      <Icon
        name="chevronDown"
        className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-label-tertiary"
        strokeWidth={2.25}
      />
    </div>
  );
}

/** Checkbox or radio with a large tap target and a label. */
export function Choice({
  type = "checkbox",
  label,
  hint,
  className,
  ...props
}: Omit<ComponentProps<"input">, "type"> & {
  type?: "checkbox" | "radio";
  label: ReactNode;
  hint?: ReactNode;
}) {
  return (
    <label
      className={cn(
        "flex min-h-11 cursor-pointer items-start gap-3 rounded-field py-2 text-callout text-label",
        className,
      )}
    >
      <input
        type={type}
        className="mt-0.5 size-5 shrink-0 cursor-pointer accent-(--accent) focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-(--focus-ring)"
        {...props}
      />
      <span>
        {label}
        {hint ? <span className="mt-0.5 block text-footnote text-label-tertiary">{hint}</span> : null}
      </span>
    </label>
  );
}

export interface SegmentOption<T extends string> {
  value: T;
  label: ReactNode;
}

/**
 * iOS-style segmented control built from native radio inputs, so keyboard
 * (arrow keys) and screen readers work without extra code.
 */
export function SegmentedControl<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
  className,
  hideLegend = false,
}: {
  name: string;
  legend: string;
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
  hideLegend?: boolean;
}) {
  return (
    <fieldset className={className}>
      <legend className={hideLegend ? "sr-only" : "mb-2 text-callout font-semibold text-label"}>{legend}</legend>
      <div className="flex flex-wrap gap-1 rounded-[0.875rem] bg-fill p-1">
        {options.map((option) => (
          <label key={option.value} className="relative min-w-0 flex-1 basis-36 sm:basis-0">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span className="flex min-h-11 cursor-pointer items-center justify-center rounded-[0.625rem] px-3 py-2 text-center text-footnote font-semibold text-label-secondary transition-colors duration-150 peer-checked:bg-surface peer-checked:text-label peer-checked:shadow-card peer-focus-visible:outline-3 peer-focus-visible:outline-(--focus-ring) hover:text-label sm:text-callout">
              {option.label}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
