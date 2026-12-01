import Link from "next/link";
import { Icon } from "@/components/icons";
import { IconTile } from "@/components/ui/Card";
import type { Service } from "@/site.config";

/** A whole-card link to /services/<slug>. */
export function ServiceCard({ service, headingLevel = "h3" }: { service: Service; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-card bg-surface p-6 shadow-card transition-[box-shadow,transform] duration-200 ease-standard hover:-translate-y-0.5 hover:shadow-raised sm:p-7"
    >
      <IconTile>
        <Icon name={service.icon} />
      </IconTile>
      <Heading className="mt-5 text-title-3 font-semibold text-label">{service.name}</Heading>
      <p className="mt-2 text-callout text-label-secondary">{service.short}</p>
      <p className="mt-4 text-footnote text-label-tertiary">{service.priceNote}</p>
      <span className="mt-auto inline-flex items-center gap-1 pt-5 text-callout font-semibold text-accent-text">
        Learn more
        <span className="sr-only"> about {service.name.toLowerCase()}</span>
        <Icon name="chevronRight" className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
      </span>
    </Link>
  );
}
