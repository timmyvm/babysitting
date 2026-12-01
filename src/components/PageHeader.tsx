import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { Container } from "@/components/ui/Section";
import { breadcrumbNode, graph, type Crumb } from "@/lib/schema";

/**
 * Top of every inner page: visible breadcrumbs (+ BreadcrumbList JSON-LD),
 * the H1 and a 40–60 word answer-first intro (seo-geo.md §6.2).
 *
 *   <PageHeader crumbs={[{ name: "Pricing", path: "/pricing" }]} title="..." intro="..." />
 */
export function PageHeader({
  crumbs,
  eyebrow,
  title,
  intro,
  meta,
  children,
}: {
  /** Trail after "Home"; the last item is the current page. */
  crumbs: Crumb[];
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Small print under the intro, e.g. "Last updated 1 December 2026". */
  meta?: ReactNode;
  children?: ReactNode;
}) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  return (
    <div className="relative overflow-hidden border-b border-separator">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-48 h-[28rem] bg-[radial-gradient(50%_60%_at_30%_30%,var(--accent-soft),transparent_70%)]"
      />
      <Container className="relative pt-8 pb-12 sm:pt-10 sm:pb-16">
        <JsonLd data={graph(breadcrumbNode(crumbs))} />
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-footnote text-label-tertiary">
            {trail.map((crumb, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-1">
                  {last ? (
                    <span aria-current="page" className="text-label-secondary">
                      {crumb.name}
                    </span>
                  ) : (
                    <>
                      <Link href={crumb.path} className="inline-flex min-h-8 items-center hover:text-label">
                        {crumb.name}
                      </Link>
                      <Icon name="chevronRight" className="size-3.5" strokeWidth={2.25} />
                    </>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
        <div className="mt-8 max-w-3xl">
          {eyebrow ? (
            <p className="mb-3 text-footnote font-semibold tracking-wide text-accent-text uppercase">{eyebrow}</p>
          ) : null}
          <h1 className="text-title-1 font-semibold text-label sm:text-display">{title}</h1>
          {intro ? (
            <div className="mt-5 text-body text-label-secondary sm:text-[1.1875rem] sm:leading-relaxed">{intro}</div>
          ) : null}
          {meta ? <p className="mt-4 text-footnote text-label-tertiary">{meta}</p> : null}
          {children}
        </div>
      </Container>
    </div>
  );
}
