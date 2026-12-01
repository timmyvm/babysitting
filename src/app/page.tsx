import Link from "next/link";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { FoundingFamilies } from "@/components/FoundingFamilies";
import { GoingAway } from "@/components/home/GoingAway";
import { Hero } from "@/components/home/Hero";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PricingTeaser } from "@/components/home/PricingTeaser";
import { SeasonStrip } from "@/components/home/SeasonStrip";
import { WhyFamilies } from "@/components/home/WhyFamilies";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { MeetMelody } from "@/components/MeetMelody";
import { ServiceCard } from "@/components/ServiceCard";
import { hasTestimonials, Testimonials } from "@/components/SocialProof";
import { TrustStrip } from "@/components/TrustStrip";
import { Section } from "@/components/ui/Section";
import { homeFaqs } from "@/content/faqs";
import { pageMetadata } from "@/lib/metadata";
import { businessNode, graph, websiteNode } from "@/lib/schema";
import { brand, homeSeo, offers, services } from "@/site.config";

export const metadata = pageMetadata({
  // The root page shares a segment with the root layout, so the title
  // template doesn't apply here: pass the full title.
  title: `${homeSeo.title}${brand.titleSuffix}`,
  absoluteTitle: true,
  description: homeSeo.description,
  path: "/",
});

/** The travel-related services are in "Going away?" above, so the grid shows the rest. */
const travelIds = new Set(["hotel_babysitting", "holiday_cover", "school_holidays"]);
const regular = services.filter((s) => !travelIds.has(s.id));

export default function HomePage() {
  return (
    <>
      <JsonLd data={graph(websiteNode(), businessNode())} />

      <Hero />
      <SeasonStrip />
      <TrustStrip />

      <Section id="meet-melody" eyebrow="Who you're booking" title="Meet Melody">
        <MeetMelody />
      </Section>

      <GoingAway />

      <Section
        id="services"
        eyebrow="Services"
        title="Regular babysitting at home"
        intro="Nights out and weekly afternoons, with the same familiar face every time."
      >
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {regular.map((service) => (
            <li key={service.id}>
              <ServiceCard service={service} />
            </li>
          ))}
          <li>
            <Link
              href="/services"
              className="group flex h-full min-h-44 flex-col justify-between rounded-card border border-dashed border-separator p-6 transition-colors hover:bg-fill/40 sm:p-7"
            >
              <span className="text-title-3 font-semibold text-label">Not sure which fits?</span>
              <span className="mt-2 text-callout text-label-secondary">
                Compare all five services, including hotel babysitting and school holidays, and see what I don&apos;t
                offer yet.
              </span>
              <span className="mt-5 inline-flex items-center gap-1 text-callout font-semibold text-accent-text">
                All services
                <Icon name="chevronRight" className="size-4 transition-transform group-hover:translate-x-0.5" strokeWidth={2.25} />
              </span>
            </Link>
          </li>
        </ul>
      </Section>

      <HowItWorks />
      <PricingTeaser />
      <WhyFamilies />

      {hasTestimonials ? (
        <Section id="families" tone="alt" eyebrow="In their words" title="What families say">
          <Testimonials />
        </Section>
      ) : offers.foundingFamilies.active ? (
        <Section
          id="founding-families"
          tone="alt"
          eyebrow="Launch offer"
          title="Founding Families"
          intro="I'm just starting out, so there are no reviews here yet. I'd rather earn them than invent them. Here's my thank-you to the families who trust me first."
        >
          <FoundingFamilies />
        </Section>
      ) : null}

      <Section id="faq" width="narrow" eyebrow="FAQ" title="Questions parents ask">
        <Faq items={homeFaqs} schema />
        <p className="mt-6 text-callout">
          <Link
            href="/faq"
            className="inline-flex min-h-11 items-center gap-1 font-semibold text-accent-text underline-offset-4 hover:underline"
          >
            More answers for Melbourne parents
            <Icon name="arrowRight" className="size-4" strokeWidth={2.25} />
          </Link>
        </p>
      </Section>

      <CtaBanner
        title="Tell me your dates"
        body={`Your dates, suburb and children's ages. You'll see an estimate straight away, I'll reply personally, and we meet before anything is booked${offers.meetAndGreet.free ? " (the video hello is free)" : ""}.`}
        primary={{ label: "Check my dates", href: "/book?type=booking" }}
        secondary={{
          label: offers.meetAndGreet.free ? "Free video hello first" : "Video hello first",
          href: "/book?type=meet_and_greet",
        }}
      />
    </>
  );
}
