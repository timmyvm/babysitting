import type { FaqItem } from "@/content/faqs";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { graph, faqPageNode } from "@/lib/schema";
import { cn } from "@/lib/cn";

/**
 * Accessible FAQ built on native <details>/<summary> (keyboard and screen
 * reader support for free, works without JavaScript).
 *
 * `schema` adds FAQPage JSON-LD with the exact visible text. Only use it once
 * per page.
 */
export function Faq({
  items,
  schema = false,
  className,
}: {
  items: FaqItem[];
  schema?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("divide-y divide-separator overflow-hidden rounded-card bg-surface shadow-card", className)}>
      {items.map((item) => (
        <details key={item.question} className="group">
          <summary className="flex min-h-14 items-center justify-between gap-4 px-6 py-4 text-left text-body font-semibold text-label transition-colors hover:bg-fill/50 focus-visible:outline-offset-[-3px] sm:px-7">
            <span>{item.question}</span>
            <Icon
              name="chevronDown"
              className="size-5 shrink-0 text-label-tertiary transition-transform duration-200 group-open:rotate-180"
              strokeWidth={2}
            />
          </summary>
          <p className="px-6 pb-5 text-body text-label-secondary sm:px-7">{item.answer}</p>
          {item.link ? (
            <p className="-mt-2 px-6 pb-5 sm:px-7">
              <a
                href={item.link.href}
                {...(item.link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex min-h-11 items-center gap-1 text-callout font-semibold text-accent-text underline-offset-4 hover:underline"
              >
                {item.link.label}
                <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
              </a>
            </p>
          ) : null}
        </details>
      ))}
      {schema ? <JsonLd data={graph(faqPageNode(items))} /> : null}
    </div>
  );
}
