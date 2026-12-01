import Link from "next/link";
import { CheckList } from "@/components/content/CheckList";
import { ServiceAreas } from "@/components/content/ServiceAreas";
import { WaitlistBanner } from "@/components/content/WaitlistBanner";
import { CtaBanner } from "@/components/CtaBanner";
import { Icon } from "@/components/icons";
import { PageHeader } from "@/components/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { Card, IconTile } from "@/components/ui/Card";
import { Container, Section } from "@/components/ui/Section";
import { perHour, pricing, rates } from "@/data/pricing";
import { numberWord } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { offers, services } from "@/site.config";

export const metadata = pageMetadata({
  title: "Babysitting Services in Melbourne",
  description:
    "Date nights, after-school care, school-holiday days, hotel babysitting for visiting families and daytime help while parents travel. See what fits.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ name: "Services", path: "/services" }]}
        eyebrow="Services"
        title="Babysitting services for Melbourne families"
        intro={
          <p>
            I offer five kinds of babysitting in Melbourne: date nights, after-school care, school-holiday days,
            hotel babysitting for visiting families, and daytime support while parents travel. It&apos;s{" "}
            {perHour(rates.standard)} for up to {numberWord(pricing.childrenIncluded)} children, with plans and bundles for
            regular families. Overnight and live-in care aren&apos;t offered yet.
          </p>
        }
      >
        <nav aria-label="Jump to a service" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {services.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.slug}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-fill px-4 text-callout font-medium text-label hover:bg-fill-strong"
                >
                  <Icon name={s.icon} className="size-4.5 text-accent-text" />
                  {s.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageHeader>

      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.slug}
          aria-labelledby={`${s.slug}-title`}
          className={i % 2 === 0 ? "py-14 sm:py-20" : "bg-canvas-alt py-14 sm:py-20"}
        >
          <Container>
            <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-start">
              <div>
                <IconTile>
                  <Icon name={s.icon} />
                </IconTile>
                <h2 id={`${s.slug}-title`} className="mt-5 text-title-2 font-semibold sm:text-title-1">
                  {s.name}
                </h2>
                <p className="mt-4 text-body text-label-secondary sm:text-[1.1875rem]">{s.long}</p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <ButtonLink href={`/services/${s.slug}`} chevron>
                    How it works<span className="sr-only">: {s.name}</span>
                  </ButtonLink>
                  <ButtonLink href={`/book?type=booking&service=${s.id}`} variant="secondary">
                    Check availability<span className="sr-only"> for {s.name.toLowerCase()}</span>
                  </ButtonLink>
                </div>
              </div>
              <Card>
                <h3 className="text-callout font-semibold text-label">Good for</h3>
                <CheckList className="mt-3" items={s.idealFor} />
                <h3 className="mt-6 text-callout font-semibold text-label">Price</h3>
                <p className="mt-2 text-callout text-label-secondary">{s.priceNote}</p>
              </Card>
            </div>
          </Container>
        </section>
      ))}

      <Section
        id="not-offered"
        tone="alt"
        title="Not offered yet: overnight and live-in care"
        intro="I don't offer overnight, live-in or travel-nanny care. I'd rather say so plainly than take a booking I can't do well. If you'd use it, join the waitlist: it doesn't book anything, and you'll hear first if that changes."
      >
        <WaitlistBanner />
        <p className="mt-5 text-callout text-label-secondary">
          Going away in the meantime? My{" "}
          <Link href="/services/holiday-cover" className="font-semibold text-accent-text underline underline-offset-4">
            daytime help while you travel
          </Link>{" "}
          gives the grandparents or relatives minding your children regular breaks.
        </p>
      </Section>

      <Section
        id="areas"
        title="Where I babysit"
        intro="In family homes across my area, and in hotels, apartments and holiday rentals in central Melbourne."
      >
        <ServiceAreas />
      </Section>

      <CtaBanner
        title="Not sure which fits?"
        body="Tell me what you need and when. I'll suggest the simplest option, and you'll see the total before anything is booked."
        primary={{ label: "Check my availability", href: "/book" }}
        secondary={{
          label: offers.meetAndGreet.free ? "Free video hello first" : "Video hello first",
          href: "/book?type=meet_and_greet",
        }}
      />
    </>
  );
}
