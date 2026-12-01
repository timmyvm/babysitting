import { CheckList } from "@/components/content/CheckList";
import { ServiceAreas } from "@/components/content/ServiceAreas";
import { ArrowLink } from "@/components/content/TextLink";
import { WaitlistBanner } from "@/components/content/WaitlistBanner";
import { CtaBanner } from "@/components/CtaBanner";
import { FoundingFamilies } from "@/components/FoundingFamilies";
import { Icon, type IconName } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { MelodyFacts, Portrait } from "@/components/MeetMelody";
import { PageHeader } from "@/components/PageHeader";
import { References, ReviewsLink } from "@/components/SocialProof";
import { Card, IconTile } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { perHour, pricing, rates } from "@/data/pricing";
import { getCredentialStatuses } from "@/lib/credentials";
import { numberWord } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";
import { absoluteUrl, graph, personNode, schemaIds } from "@/lib/schema";
import {
  capabilities,
  location,
  melody,
  melodyDisplayName,
  offers,
  serviceAreaLine,
  services,
} from "@/site.config";

export const metadata = pageMetadata({
  title: "About Melody, Melbourne Babysitter",
  description:
    "Meet Melody, the person behind Melody's Babysitting: why she babysits, how she works with families and what she's building in Melbourne.",
  path: "/about",
});

const ways: { icon: IconName; title: string; body: string }[] = [
  ...(capabilities.soloOperator
    ? [{ icon: "person" as const, title: "The same face every time", body: "Every booking is me. No roster, no stand-ins, no strangers at your door." }]
    : []),
  {
    icon: "chat",
    title: offers.meetAndGreet.free ? "We meet first, free" : "We meet first",
    body: `About ${offers.meetAndGreet.minutes} minutes by video before your first booking, or in person when I arrive early for it. No obligation.`,
  },
  {
    icon: "clipboard",
    title: "Your routine, written down",
    body: "We fill in a private handover together, so I follow your rules, not mine.",
  },
  {
    icon: "phone",
    title: "Updates your way",
    body: "Every step of the evening, or only if something needs you. You choose.",
  },
  {
    icon: "tag",
    title: "Prices you can see",
    body: `${perHour(rates.standard)}, ${pricing.bookingFee === 0 ? "no booking fees, " : ""}and a calculator that shows your total before you book.`,
  },
  {
    icon: "lock",
    title: "Your children's privacy",
    body: "Ages, not names, on my forms. Photos only if you opt in, and never online.",
  },
];

export default async function AboutPage() {
  const statuses = await getCredentialStatuses();
  const verified = Object.values(statuses).filter((c) => c.isVerified);

  const aboutPage = {
    "@type": "AboutPage",
    "@id": `${absoluteUrl("/about")}#webpage`,
    url: absoluteUrl("/about"),
    name: `About ${melody.firstName}`,
    inLanguage: "en-AU",
    about: { "@id": schemaIds.business },
    mainEntity: { "@id": schemaIds.melody },
  };

  return (
    <>
      <JsonLd data={graph(personNode(statuses), aboutPage)} />

      <PageHeader
        crumbs={[{ name: "About", path: "/about" }]}
        eyebrow="About"
        title={`Hi, I'm ${melodyDisplayName}`}
        intro={<p>{melody.bio}</p>}
      >
        {melody.introVideo ? (
          <video
            src={melody.introVideo}
            controls
            preload="none"
            playsInline
            className="mt-6 w-full max-w-md rounded-card shadow-card"
            aria-label={`A short hello from ${melody.firstName}`}
          />
        ) : null}
      </PageHeader>

      <Section id="at-a-glance" tone="alt" title="Me at a glance">
        <div className="grid gap-8 md:grid-cols-[auto_1fr] md:items-center">
          <div className="flex justify-center">
            <Portrait />
          </div>
          <Card>
            <p className="text-body text-label">
              I babysit in family homes{serviceAreaLine() ? "" : ` around ${location.city}`}, and in hotels and holiday
              rentals in central {location.city}. Every booking is me, and I only offer what I can do well today.
            </p>
            <MelodyFacts className="mt-5" />
            <dl className="mt-5 grid gap-x-6 gap-y-3 text-callout sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-label">Based in</dt>
                <dd className="text-label-secondary">
                  {serviceAreaLine() || `${location.city}, ${location.regionName}`}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-label">Rate</dt>
                <dd className="text-label-secondary">
                  {perHour(rates.standard)} (AUD) for up to {numberWord(pricing.childrenIncluded)} children
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-label">Services</dt>
                <dd className="text-label-secondary">{services.map((s) => s.name).join(" · ")}</dd>
              </div>
              <div>
                <dt className="font-semibold text-label">Not offered yet</dt>
                <dd className="text-label-secondary">Overnight, live-in and travel-nanny care (waitlist)</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold text-label">Checks</dt>
                <dd className="text-label-secondary">
                  {verified.length
                    ? verified.map((c) => `${c.label}${c.expires ? ` (to ${c.expires})` : ""}`).join(" · ")
                    : "Not verified yet. My commitments on checks and first aid are on the safety page, with how to verify each one."}
                </dd>
              </div>
            </dl>
            <ReviewsLink className="mt-4" />
          </Card>
        </div>
      </Section>

      <Section id="why" width="narrow" title="Why I babysit">
        <div className="space-y-5 text-body text-label-secondary sm:text-[1.1875rem]">
          {melody.story.whyIBabysit.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="how-i-work" tone="alt" title="How I work with families">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ways.map((w) => (
            <li key={w.title} className="rounded-card bg-surface p-6 shadow-card sm:p-7">
              <IconTile>
                <Icon name={w.icon} />
              </IconTile>
              <h3 className="mt-5 text-title-3 font-semibold text-label">{w.title}</h3>
              <p className="mt-2 text-callout text-label-secondary">{w.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <ArrowLink href="/safety">See every check and rule I work by</ArrowLink>
        </p>
        <div className="mt-10">
          <References />
        </div>
      </Section>

      <Section
        id="areas"
        title="Where I'm based and where I travel"
        intro={`${serviceAreaLine() ? `${serviceAreaLine()}. ` : `I'm based in ${location.city}. `}I come to family homes in my area, and to hotels, serviced apartments and holiday rentals in central ${location.city}.`}
      >
        <ServiceAreas />
      </Section>

      <Section id="building" tone="alt" width="narrow" title="What I'm building">
        <div className="space-y-5 text-body text-label-secondary sm:text-[1.1875rem]">
          {melody.story.building.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="mt-8">
          <WaitlistBanner />
        </div>
      </Section>

      {offers.foundingFamilies.active ? (
        <Section
          id="founding-families"
          title="Be one of my Founding Families"
          intro="I'm just starting out, so there are no reviews here yet. I'd rather earn them than invent them."
        >
          <FoundingFamilies />
        </Section>
      ) : (
        <Section id="founding-families" title="Be one of my first families">
          <CheckList
            items={[
              "Tell me your dates, suburb and children's ages.",
              "We meet first, and you check my details yourself.",
              "Book when it feels right.",
            ]}
          />
        </Section>
      )}

      <CtaBanner
        title="Let's meet"
        body="Tell me a little about your family and what you need. I'll reply personally."
        primary={{
          label: offers.meetAndGreet.free ? "Free video hello" : "Video hello",
          href: "/book?type=meet_and_greet",
        }}
        secondary={{ label: "Check my dates", href: "/book?type=booking" }}
      />
    </>
  );
}
