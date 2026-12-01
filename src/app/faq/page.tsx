import { DataTable } from "@/components/content/DataTable";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { Section } from "@/components/ui/Section";
import { getFaqGroups } from "@/content/faqs";
import { perHour, pricing, rates } from "@/data/pricing";
import { getCredentialStatuses } from "@/lib/credentials";
import { numberWord } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { faqPageNode, graph } from "@/lib/schema";
import { offers } from "@/site.config";

export const metadata = pageMetadata({
  title: "Babysitter FAQs for Melbourne Parents",
  description:
    "Straight answers for Melbourne parents on babysitting prices, safety checks, cancellations, hotel stays, school holidays and care while you travel.",
  path: "/faq",
});

/** General categories only, no named businesses (seo-geo.md §6.2). */
const careTypes = [
  {
    header: "Babysitter",
    cells: [
      "Your home, or your hotel",
      "Casual or regular hours: evenings, afternoons, holiday days",
      "You book the sitter directly, or through an agency or app",
      "No, unless the care is through an approved service",
    ],
  },
  {
    header: "Nanny",
    cells: [
      "Your home",
      "Regular, often longer weekly hours",
      "Often employed by the family, or placed by an agency",
      "Only through an approved In Home Care service, for eligible families",
    ],
  },
  {
    header: "Au pair",
    cells: [
      "Lives in your home",
      "Part-time help in exchange for a room, meals and pay",
      "Through an agency, or directly with the family",
      "No",
    ],
  },
  {
    header: "School-holiday program",
    cells: [
      "A school or venue",
      "Set daytime hours in the school holidays",
      "Booked with the program provider",
      "Can apply if it's an approved service and you're eligible",
    ],
  },
];

export default async function FaqPage() {
  const statuses = await getCredentialStatuses();
  const groups = getFaqGroups(statuses);
  const all = groups.flatMap((g) => g.items);

  return (
    <>
      <JsonLd data={graph(faqPageNode(all))} />

      <PageHeader
        crumbs={[{ name: "FAQ", path: "/faq" }]}
        eyebrow="FAQ"
        title="Questions parents ask"
        intro={
          <p>
            Straight answers to what Melbourne parents ask most: prices, safety checks, cancellations, hotel stays,
            school holidays and care while you travel. It&apos;s {perHour(rates.standard)} for up to{" "}
            {numberWord(pricing.childrenIncluded)} children{pricing.bookingFee === 0 ? " with no booking fees" : ""}, and overnight
            and live-in care aren&apos;t offered yet.
          </p>
        }
      >
        <nav aria-label="FAQ topics" className="mt-8">
          <ul className="flex flex-wrap gap-2 text-callout">
            {groups.map((g) => (
              <li key={g.id}>
                <a
                  href={`#${g.id}`}
                  className="inline-flex min-h-11 items-center rounded-full bg-fill px-4 font-medium text-label hover:bg-fill-strong"
                >
                  {g.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {groups.map((g, i) => (
        <Section key={g.id} id={g.id} width="narrow" tone={i % 2 === 1 ? "alt" : "default"} title={g.title}>
          <Faq items={g.items} />
        </Section>
      ))}

      <Section
        id="care-types"
        tone={groups.length % 2 === 1 ? "alt" : "default"}
        title="Babysitter, nanny, au pair or holiday program?"
        intro="The main kinds of childcare at a glance. CCS means the Child Care Subsidy; check your own eligibility with Services Australia."
      >
        <DataTable
          caption="Babysitter, nanny, au pair and school-holiday program compared"
          columns={["", "Where", "Typical hours", "How it's arranged", "Child Care Subsidy"]}
          rows={careTypes}
          minWidth="48rem"
        />
      </Section>

      <CtaBanner
        title="Still have a question?"
        body="Ask me directly. Tell me your dates, suburb and children's ages, and I'll reply personally."
        primary={{ label: "Ask about your dates", href: "/book" }}
        secondary={{
          label: offers.meetAndGreet.free ? "Free video hello first" : "Video hello first",
          href: "/book?type=meet_and_greet",
        }}
      />
    </>
  );
}
