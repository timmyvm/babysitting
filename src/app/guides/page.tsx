import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/ui/Section";
import { guides, guideTopics, type Guide } from "@/content/guides";
import { formatLongDate } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { melody } from "@/site.config";

export const metadata = pageMetadata({
  title: "Guides for Melbourne Parents",
  description:
    "Plain-English guides for Melbourne parents: childcare around Victorian school holidays, travelling without the kids, and visiting the city with children.",
  path: "/guides",
});

function GuideCard({ guide }: { guide: Guide }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex h-full flex-col rounded-card bg-surface p-6 shadow-card transition-[box-shadow,transform] duration-200 ease-standard hover:-translate-y-0.5 hover:shadow-raised sm:p-7"
    >
      <span className="text-footnote text-label-tertiary">
        Updated {formatLongDate(guide.dateModified)} · {guide.readingMinutes} min read
      </span>
      <h3 className="mt-3 text-title-3 font-semibold text-label">{guide.h1}</h3>
      <p className="mt-2 text-callout text-label-secondary">{guide.summary}</p>
      <span className="mt-auto inline-flex items-center gap-1 pt-5 text-callout font-semibold text-accent-text">
        Read the guide
        <Icon name="chevronRight" className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
      </span>
    </Link>
  );
}

/** Resources for the "Choosing a babysitter" topic until it has its own guides. */
const choosingResources = [
  {
    title: "How to verify a Working with Children Check",
    body: "Four steps on Service Victoria that work for any sitter in Victoria.",
    href: "/safety#verify-wwc",
    icon: "shield" as const,
  },
  {
    title: "Questions to ask any babysitter",
    body: "Twelve questions and the red flags to watch for.",
    href: "/safety#questions-to-ask",
    icon: "list" as const,
  },
  {
    title: "Printable going-away handover pack",
    body: "Contacts, routines, food, sleep and a medical details checklist.",
    href: "/printables/handover-pack",
    icon: "printer" as const,
  },
];

export default function GuidesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Guides", path: "/guides" }]}
        eyebrow="Guides"
        title="Guides for Melbourne parents"
        intro={
          <p>
            Practical, plain-English guides on the childcare questions that come up around holidays and travel:
            leaving the kids with grandparents, finding a sitter when you&apos;re visiting Melbourne, and covering
            the Victorian school holidays. Written by {melody.firstName}, dated, and linked to official sources.
          </p>
        }
      />

      {guideTopics.map((topic, i) => {
        const items = guides.filter((g) => g.topic === topic.id);
        return (
          <Section
            key={topic.id}
            id={topic.id}
            tone={i % 2 === 1 ? "alt" : "default"}
            title={topic.title}
            intro={topic.intro}
          >
            {items.length ? (
              <ul className="grid gap-5 md:grid-cols-2">
                {items.map((g) => (
                  <li key={g.slug}>
                    <GuideCard guide={g} />
                  </li>
                ))}
              </ul>
            ) : null}
            {topic.id === "choosing" ? (
              <ul className="grid gap-5 md:grid-cols-3">
                {choosingResources.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="group flex h-full flex-col rounded-card bg-surface p-6 shadow-card transition-shadow hover:shadow-raised sm:p-7"
                    >
                      <Icon name={r.icon} className="size-6 text-accent-text" />
                      <h3 className="mt-4 text-title-3 font-semibold text-label">{r.title}</h3>
                      <p className="mt-2 text-callout text-label-secondary">{r.body}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </Section>
        );
      })}

      <CtaBanner
        title="Planning a trip or the holidays?"
        body="Tell me your dates and I'll tell you honestly what I can cover."
        primary={{ label: "Check my availability", href: "/book" }}
        secondary={{ label: "See my services", href: "/services" }}
      />
    </>
  );
}
