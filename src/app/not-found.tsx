import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";

export const metadata: Metadata = {
  title: "Page not found",
  description: "That page doesn't exist. Find babysitting services, prices and booking for Melody's Babysitting in Melbourne.",
  robots: { index: false, follow: true },
};

const links = [
  { href: "/services/holiday-cover", label: "Help while you travel" },
  { href: "/services", label: "All services" },
  { href: "/pricing", label: "Prices" },
  { href: "/safety", label: "Safety and checks" },
];

/** Friendly 404: the most useful next steps, not a dead end. */
export default function NotFound() {
  return (
    <Container width="narrow" className="py-20 sm:py-28">
      <p className="text-footnote font-semibold tracking-wide text-accent-text uppercase">Page not found</p>
      <h1 className="mt-3 text-title-1 font-semibold text-label sm:text-display">That page isn&apos;t here</h1>
      <p className="mt-5 text-body text-label-secondary sm:text-[1.1875rem]">
        The link may be old, or there may be a typo. Here&apos;s where most families are heading:
      </p>
      <ul className="mt-6 space-y-1 text-callout">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
            >
              {l.label}
              <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href="/book?type=booking" size="lg">
          Check my dates
        </ButtonLink>
        <ButtonLink href="/" size="lg" variant="secondary">
          Home
        </ButtonLink>
      </div>
    </Container>
  );
}
