import { GuideCta } from "@/components/content/GuideCta";
import { Notice } from "@/components/content/Notice";
import { PrintButton } from "@/components/content/PrintButton";
import { TextLink } from "@/components/content/TextLink";
import { PageHeader } from "@/components/PageHeader";
import { Container } from "@/components/ui/Section";
import { consentGuidance, handoverSections } from "@/content/handover";
import { pageMetadata } from "@/lib/metadata";
import { brand } from "@/site.config";

export const metadata = pageMetadata({
  title: "Going-Away Handover Pack (Printable)",
  description:
    "A free printable handover pack for parents travelling without the kids: contacts, pick-ups, routines, food, sleep, screens and a medical details checklist.",
  path: "/printables/handover-pack",
});

const printUrl = `${brand.siteUrl}/services/holiday-cover`;
const packUrl = `${brand.siteUrl}/printables/handover-pack`;

/** Printable going-away handover pack (future-scale.md §5.1, Appendix A §3.6). */
export default function HandoverPackPage() {
  return (
    <div data-print="plain">
      <PageHeader
        crumbs={[
          { name: "Guides", path: "/guides" },
          { name: "Handover pack", path: "/printables/handover-pack" },
        ]}
        eyebrow="Printable"
        title="Going-away handover pack"
        intro={
          <p>
            Fill this in with whoever is minding your children while you travel. Do it together, a week or two
            before you fly, then stick it on the fridge and keep a photo on your phone. It&apos;s free to use
            whether or not you book me.
          </p>
        }
      >
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <PrintButton label="Print the handover pack" />
          <p className="text-footnote text-label-tertiary">Tip: print double-sided. Keep it somewhere private.</p>
        </div>
      </PageHeader>

      <Container width="narrow" className="py-12 sm:py-16">
        <Notice className="mb-10">
          This is a checklist, not legal advice, and it isn&apos;t a consent form. If there are parenting orders, or
          you&apos;re unsure who can consent to medical treatment while you&apos;re away, get legal advice before you
          go. Official guidance:{" "}
          {consentGuidance.slice(0, 2).map((g, i) => (
            <span key={g.url}>
              {i > 0 ? " and " : ""}
              <TextLink href={g.url}>{g.label.split(":")[0]}</TextLink>
            </span>
          ))}
          .
        </Notice>

        <div className="space-y-10">
          {handoverSections.map((section) => (
            <section key={section.id} id={section.id} aria-labelledby={`${section.id}-title`} className="scroll-mt-24">
              <h2 id={`${section.id}-title`} className="text-title-2 font-semibold text-label">
                {section.title}
              </h2>
              <p className="mt-1 text-callout text-label-secondary">{section.why}</p>
              <ul className="mt-4 divide-y divide-separator rounded-card border border-separator">
                {section.fields.map((field) => (
                  <li key={field} className="px-5 py-4">
                    <p className="text-callout font-medium text-label">{field}</p>
                    <div aria-hidden="true" className="mt-6 border-b border-dashed border-separator" />
                    <div aria-hidden="true" className="mt-6 border-b border-dashed border-separator" />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section aria-labelledby="more-title" className="mt-12">
          <h2 id="more-title" className="text-title-3 font-semibold text-label">
            Useful official guidance
          </h2>
          <ul className="mt-3 space-y-2 text-callout">
            {consentGuidance.map((g) => (
              <li key={g.url}>
                <TextLink href={g.url}>{g.label}</TextLink>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-footnote text-label-tertiary">
            From {brand.name}. Children&apos;s details stay with your family: please don&apos;t post a filled-in copy
            online.
          </p>
        </section>

        <GuideCta
          className="mt-12"
          title="Want a hand while you're away?"
          body="Daytime, nap-time and after-school blocks so whoever's minding the children gets a proper break. A trial run before you fly, and an update after every visit."
          primary={{ label: "Check my trip dates", href: "/book?type=booking&service=holiday_cover&plan=fortnight_away" }}
          secondary={{ label: "See holiday cover", href: "/services/holiday-cover" }}
        />

        {/* Printed on the fridge copy only: where to find help (and this pack) again. */}
        <footer className="mt-12 hidden border-t border-black pt-4 text-[11pt] print:block">
          <p className="font-semibold">
            {brand.name} · {printUrl.replace(/^https?:\/\//, "")}
          </p>
          <p>Daytime help for grandparents and relatives while parents travel. This pack: {packUrl.replace(/^https?:\/\//, "")}</p>
        </footer>
      </Container>
    </div>
  );
}
