import Link from "next/link";
import { brand } from "@/site.config";
import { cn } from "@/lib/cn";

/** Brand mark: a music note (a nod to "Melody") in a soft rounded square. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false" className={cn("size-8", className)}>
      <rect width="32" height="32" rx="9" className="fill-accent" />
      <path
        d="M13.5 21.5a3 3 0 1 1-3-3c1 0 2 .5 3 1.2V9.6l9-2v10.9a3 3 0 1 1-3-3c1 0 2 .5 3 1.2v-5.2l-9 2"
        fill="none"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="stroke-on-accent"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("flex min-h-11 items-center gap-2.5 rounded-lg text-label", className)}
      aria-label={`${brand.name}, home`}
    >
      <LogoMark />
      <span className="text-[1.0625rem] font-semibold tracking-tight whitespace-nowrap">{brand.name}</span>
    </Link>
  );
}
