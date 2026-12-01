import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { Icon } from "@/components/icons";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "tertiary" | "inverse" | "inverseGhost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-[background-color,color,box-shadow,transform] duration-200 ease-standard active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-accent-strong shadow-sm",
  secondary: "bg-fill text-label hover:bg-fill-strong",
  tertiary: "text-accent-text hover:underline underline-offset-4 px-0!",
  /** For use on the deep-teal CtaBanner, in both colour schemes. */
  inverse: "bg-white text-[#0a5c53] hover:bg-white/90",
  inverseGhost: "bg-white/12 text-white hover:bg-white/20",
};

const sizes: Record<Size, string> = {
  md: "min-h-11 px-5 text-callout",
  lg: "min-h-13 px-7 text-body",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  /** Adds a trailing chevron, Apple-style. */
  chevron?: boolean;
  className?: string;
  children: ReactNode;
}

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = CommonProps & Omit<ComponentProps<typeof Link>, "className" | "children">;

/** A link styled as a button. Use for navigation (most CTAs). */
export function ButtonLink({ variant, size, chevron, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {chevron ? <Icon name="chevronRight" className="size-4" strokeWidth={2.25} /> : null}
    </Link>
  );
}

type ButtonProps = CommonProps & Omit<ComponentProps<"button">, "className" | "children">;

/** A real <button>. Use for actions (submit, toggle). */
export function Button({ variant, size, chevron, className, children, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses({ variant, size, className })} {...props}>
      {children}
      {chevron ? <Icon name="chevronRight" className="size-4" strokeWidth={2.25} /> : null}
    </button>
  );
}
