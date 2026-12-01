import { notFound } from "next/navigation";
import type { ComponentType } from "react";
import { CheckList } from "@/components/content/CheckList";
import { QuickAnswer } from "@/components/content/QuickAnswer";
import { ServiceSafety } from "@/components/content/ServiceSafety";
import { CtaBanner } from "@/components/CtaBanner";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { PageHeader } from "@/components/PageHeader";
import { ServiceCard } from "@/components/ServiceCard";
import { AfterSchoolBody } from "@/components/services/AfterSchoolBody";
import { DateNightBody } from "@/components/services/DateNightBody";
import { HolidayCoverBody } from "@/components/services/HolidayCoverBody";
import { HotelBody } from "@/components/services/HotelBody";
import { SchoolHolidaysBody } from "@/components/services/SchoolHolidaysBody";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section } from "@/components/ui/Section";
import { serviceFaqs } from "@/content/faqs";
import { servicePageCopy } from "@/content/services";
import { pageMetadata } from "@/lib/metadata";
import { graph, serviceNode } from "@/lib/schema";
import { getService, services, type ServiceId } from "@/site.config";

const bodies: Record<ServiceId, ComponentType> = {
  date_night: DateNightBody,
  after_school: AfterSchoolBody,
  school_holidays: SchoolHolidaysBody,
  hotel_babysitting: HotelBody,
  holiday_cover: HolidayCoverBody,
};

/** Every service page is prerendered from config. Unknown slugs 404. */
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

function findService(slug: string) {
  const service = getService(slug);
  return service && service.slug === slug ? service : undefined;
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.seo.title,
    description: service.seo.description,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = findService(slug);
  if (!service) notFound();

  const copy = servicePageCopy[service.id];
  const Body = bodies[service.id];
  const faqs = serviceFaqs[service.id];
  const others = services.filter((s) => s.id !== service.id);
  const flip = (t: "default" | "alt") => (t === "alt" ? "default" : "alt");
  const safetyTone = flip(copy.bodyEndTone);

  return (
    <>
      <JsonLd data={graph(serviceNode(service))} />

      <PageHeader
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.name, path: `/services/${service.slug}` },
        ]}
        eyebrow={copy.eyebrow}
        title={service.seo.h1}
        intro={copy.quickAnswerBox ? undefined : <p>{copy.answer}</p>}
        meta={copy.quickAnswerBox ? undefined : service.priceNote}
      >
        {copy.quickAnswerBox ? (
          <>
            <QuickAnswer className="mt-6">
              <p>{copy.answer}</p>
            </QuickAnswer>
            <p className="mt-4 text-footnote text-label-tertiary">{service.priceNote}</p>
          </>
        ) : null}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={copy.primaryCta.href} size="lg">
            {copy.primaryCta.label}
          </ButtonLink>
          <ButtonLink href={copy.secondaryCta.href} size="lg" variant="secondary">
            {copy.secondaryCta.label}
          </ButtonLink>
        </div>
      </PageHeader>

      {copy.included.length ? (
        <Section id="overview" tone="alt" title="Who it's for and what's included">
          <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
            <Card tone="accent">
              <h3 className="flex items-center gap-2.5 text-title-3 font-semibold text-label">
                <Icon name="users" className="size-6 text-accent-text" />
                Good for
              </h3>
              <CheckList className="mt-4" items={service.idealFor} />
            </Card>
            <Card>
              <h3 className="flex items-center gap-2.5 text-title-3 font-semibold text-label">
                <Icon name="list" className="size-6 text-accent-text" />
                What&apos;s included
              </h3>
              <CheckList className="mt-4" items={copy.included} columns={2} />
            </Card>
          </div>
        </Section>
      ) : null}

      <Body />

      <ServiceSafety extra={copy.safetyExtras} tone={safetyTone} />

      <Section id="questions" tone={flip(safetyTone)} width="narrow" title={copy.faqTitle}>
        <Faq items={faqs} schema />
      </Section>

      <Section id="more-services" tone={safetyTone} title="Other ways I can help">
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((s) => (
            <li key={s.id}>
              <ServiceCard service={s} />
            </li>
          ))}
        </ul>
      </Section>

      <CtaBanner
        title={copy.closing.title}
        body={copy.closing.body}
        primary={copy.primaryCta}
        secondary={{ label: "See all prices", href: "/pricing" }}
      />
    </>
  );
}
