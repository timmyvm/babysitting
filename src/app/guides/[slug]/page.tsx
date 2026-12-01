import Link from "next/link";
import { notFound } from "next/navigation";
import { GuideCta } from "@/components/content/GuideCta";
import { QuickAnswer } from "@/components/content/QuickAnswer";
import { Sources } from "@/components/content/Sources";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui/Section";
import { getGuide, guides, guideTopics } from "@/content/guides";
import { formatLongDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { articleNode, graph } from "@/lib/schema";
import { melody } from "@/site.config";

/** Every guide is prerendered from the registry. Unknown slugs 404. */
export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return pageMetadata({
    title: guide.title,
    absoluteTitle: true,
    description: guide.description,
    path: `/guides/${guide.slug}`,
    article: { publishedTime: guide.datePublished, modifiedTime: guide.dateModified },
  });
}

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const path = `/guides/${guide.slug}`;
  const topic = guideTopics.find((t) => t.id === guide.topic);
  const related = guides.filter((g) => g.slug !== guide.slug);
  const Body = guide.Body;

  return (
    <>
      <JsonLd
        data={graph(
          articleNode({
            path,
            headline: guide.h1,
            description: guide.description,
            datePublished: guide.datePublished,
            dateModified: guide.dateModified,
          }),
        )}
      />

      <PageHeader
        crumbs={[
          { name: "Guides", path: "/guides" },
          { name: guide.shortTitle, path },
        ]}
        eyebrow={topic?.title ?? "Guide"}
        title={guide.h1}
        intro={<p>{guide.summary}</p>}
        meta={
          <>
            By{" "}
            <Link href="/about" rel="author" className="font-semibold text-label-secondary underline-offset-4 hover:underline">
              {melody.firstName}
            </Link>{" "}
            · Published <time dateTime={guide.datePublished}>{formatLongDate(guide.datePublished)}</time>
            {guide.dateModified !== guide.datePublished ? (
              <>
                {" "}
                · Updated <time dateTime={guide.dateModified}>{formatLongDate(guide.dateModified)}</time>
              </>
            ) : null}{" "}
            · {guide.readingMinutes} min read
          </>
        }
      />

      <Container className="py-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-16">
          <article className="min-w-0">
            <QuickAnswer className="mb-12 max-w-[44rem]">
              <p>{guide.quickAnswer}</p>
            </QuickAnswer>

            <div className="prose">
              <Body />
            </div>

            <section aria-labelledby="guide-faq" className="mt-16 max-w-[44rem]">
              <h2 id="guide-faq" className="mb-6 text-title-2 font-semibold text-label">
                Questions
              </h2>
              <Faq items={guide.faqs} schema />
            </section>

            <GuideCta
              className="mt-12 max-w-[44rem]"
              title={guide.cta.title}
              body={guide.cta.body}
              primary={guide.cta.primary}
              secondary={guide.cta.secondary}
            />

            <div className="mt-12 max-w-[44rem]">
              <Sources sources={guide.sources} headingId="guide-sources" />
              <p className="mt-4 text-footnote text-label-tertiary">
                General information only, not legal, medical or financial advice. Prices and dates change, so check
                with the source before you rely on them.
              </p>
            </div>
          </article>

          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-24">
              <p className="text-footnote font-semibold tracking-wide text-label-tertiary uppercase">On this page</p>
              <ul className="mt-3 space-y-1 border-l border-separator text-footnote">
                {guide.toc.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="-ml-px flex min-h-9 items-center border-l border-transparent pl-4 text-label-secondary hover:border-accent hover:text-label"
                    >
                      {item.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#guide-faq"
                    className="-ml-px flex min-h-9 items-center border-l border-transparent pl-4 text-label-secondary hover:border-accent hover:text-label"
                  >
                    Questions
                  </a>
                </li>
              </ul>
            </nav>
          </aside>
        </div>

        <section aria-labelledby="related-title" className="mt-20 border-t border-separator pt-12">
          <h2 id="related-title" className="text-title-2 font-semibold text-label">
            More guides
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {related.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guides/${g.slug}`}
                  className="group flex h-full flex-col rounded-card bg-surface p-6 shadow-card transition-shadow hover:shadow-raised"
                >
                  <span className="text-title-3 font-semibold text-label">{g.h1}</span>
                  <span className="mt-2 text-callout text-label-secondary">{g.summary}</span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-callout font-semibold text-accent-text">
                    Read the guide
                    <Icon name="chevronRight" className="size-4" strokeWidth={2.25} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </Container>
    </>
  );
}
