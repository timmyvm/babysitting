/**
 * JSON-LD builders (docs/research/seo-geo.md §6.3). Everything is generated
 * from config, and only describes what is visible on the page.
 *
 * Rules:
 * - LocalBusiness, not ChildCare (that means a centre). No street, no geo.
 * - Service + Offer only for services Melody actually offers today.
 * - Credentials appear only when verified.
 * - NEVER AggregateRating, Review or HowTo.
 *
 * Usage:
 *   <JsonLd data={graph(businessNode(), websiteNode())} />
 */
import { aud, plans, pricing, rates, type PlanId } from "@/data/pricing";
import type { FaqItem } from "@/content/faqs";
import type { CredentialMap } from "@/lib/credentials";
import {
  brand,
  capabilities,
  contact,
  location,
  melody,
  reviewLinks,
  services,
  type Service,
} from "@/site.config";

type Node = Record<string, unknown>;

export const SITE_URL = brand.siteUrl.replace(/\/$/, "");

export const schemaIds = {
  business: `${SITE_URL}/#business`,
  melody: `${SITE_URL}/#melody`,
  website: `${SITE_URL}/#website`,
} as const;

export function absoluteUrl(path = "/"): string {
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/** A reference to the business that still makes sense on pages without the full node. */
export function businessRef(): Node {
  return { "@type": "LocalBusiness", "@id": schemaIds.business, name: brand.name, url: absoluteUrl("/") };
}

/** A reference to Melody (the full Person node is on /about). */
export function melodyRef(): Node {
  return { "@type": "Person", "@id": schemaIds.melody, name: melody.firstName, url: absoluteUrl("/about") };
}

export function graph(...nodes: Node[]): Node {
  return { "@context": "https://schema.org", "@graph": nodes };
}

function areaServed(): Node[] {
  const city: Node = { "@type": "City", name: location.city };
  return [city, ...location.serviceAreas.map((name) => ({ "@type": "Place", name }))];
}

function sameAs(): string[] {
  return [contact.instagram, reviewLinks.google, reviewLinks.trustpilot].filter(Boolean);
}

/* -------------------------------------------------------------------------- */
/* Core entities                                                               */
/* -------------------------------------------------------------------------- */

export function businessNode(): Node {
  const node: Node = {
    "@type": "LocalBusiness",
    "@id": schemaIds.business,
    name: brand.name,
    url: absoluteUrl("/"),
    description: brand.canonicalDescription,
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/icon.svg"),
    address: {
      "@type": "PostalAddress",
      addressLocality: location.city,
      addressRegion: location.region,
      addressCountry: location.country,
    },
    areaServed: areaServed(),
    priceRange: `${aud(rates.standard)} per hour`,
    currenciesAccepted: pricing.currency,
    paymentAccepted: pricing.paymentMethods.join(", "),
    founder: { "@id": schemaIds.melody },
    knowsAbout: [
      "Babysitting",
      "Date night babysitting",
      "After-school care at home",
      "School holiday care",
      "Hotel babysitting",
      "Childcare support while parents travel",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Babysitting services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@id": absoluteUrl(`/services/${s.slug}#service`) },
      })),
    },
  };
  if (contact.phone) node.telephone = contact.phone;
  if (contact.email) node.email = contact.email;
  const links = sameAs();
  if (links.length) node.sameAs = links;
  return node;
}

export function websiteNode(): Node {
  return {
    "@type": "WebSite",
    "@id": schemaIds.website,
    name: brand.name,
    url: absoluteUrl("/"),
    inLanguage: "en-AU",
    publisher: { "@id": schemaIds.business },
  };
}

/** Full Person node for /about. Pass credential statuses to add verified credentials only. */
export function personNode(credentialStatuses?: CredentialMap): Node {
  const node: Node = {
    "@type": "Person",
    "@id": schemaIds.melody,
    name: melody.displayLastName ? `${melody.firstName} ${melody.displayLastName}` : melody.firstName,
    jobTitle: melody.role,
    ...(melody.languages.length ? { knowsLanguage: melody.languages } : {}),
    worksFor: { "@id": schemaIds.business },
    knowsAbout: ["Babysitting", "Child safety", "Routines for children"],
  };
  if (credentialStatuses) {
    const verified = Object.values(credentialStatuses).filter(
      (c) => c.isVerified && c.key !== "abn" && c.key !== "insurance",
    );
    if (verified.length) {
      // Never put a WWC card number in markup.
      node.hasCredential = verified.map((c) => ({
        "@type": "EducationalOccupationalCredential",
        name: c.label,
        ...(c.issuer ? { recognizedBy: { "@type": "Organization", name: c.issuer } } : {}),
      }));
    }
  }
  return node;
}

/* -------------------------------------------------------------------------- */
/* Services and offers                                                         */
/* -------------------------------------------------------------------------- */

export function hourlyOffer(rate: number, minHours: number, name?: string): Node {
  return {
    "@type": "Offer",
    ...(name ? { name } : {}),
    priceCurrency: pricing.currency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: rate,
      priceCurrency: pricing.currency,
      unitCode: "HUR",
      unitText: "hour",
    },
    eligibleQuantity: { "@type": "QuantitativeValue", minValue: minHours, unitCode: "HUR" },
  };
}

type PricedPlanId = Exclude<PlanId, "casual" | "hotel" | "trip_ready" | "after_school" | "gift_date_night">;

/** A fixed-price plan or bundle as an Offer. */
export function planOffer(id: PricedPlanId): Node {
  const plan = plans[id];
  return {
    "@type": "Offer",
    name: plan.name,
    price: plan.price,
    priceCurrency: pricing.currency,
    description: `${plan.hours} hours`,
  };
}

export function afterSchoolOffer(): Node {
  const p = plans.after_school;
  return {
    "@type": "Offer",
    name: p.name,
    price: p.pricePerAfternoon,
    priceCurrency: pricing.currency,
    description: `${p.hoursPerAfternoon} hours per afternoon, ${p.minAfternoons}–${p.maxAfternoons} afternoons a week, term time`,
  };
}

/** Default offers per service, from the pricing config. */
export function offersForService(id: Service["id"]): Node[] {
  switch (id) {
    case "date_night":
      return [
        hourlyOffer(rates.standard, pricing.minimumHours.standard, "Casual"),
        planOffer("dnc_monthly"),
        planOffer("dnc_fortnightly"),
      ];
    case "after_school":
      return [hourlyOffer(rates.standard, pricing.minimumHours.standard, "Casual"), afterSchoolOffer()];
    case "school_holidays":
      return [
        hourlyOffer(rates.standard, pricing.minimumHours.standard, "Casual"),
        planOffer("holiday_day"),
        planOffer("holiday_week"),
      ];
    case "hotel_babysitting":
      return [hourlyOffer(plans.hotel.ratePerHour, plans.hotel.minHours, plans.hotel.name)];
    case "holiday_cover":
      return [
        hourlyOffer(rates.standard, pricing.minimumHours.standard, "Trip-Ready Session"),
        planOffer("week_away"),
        planOffer("fortnight_away"),
        planOffer("pack_10"),
        planOffer("pack_20"),
        planOffer("pack_40"),
      ];
  }
}

const audienceFor: Record<Service["id"], string> = {
  date_night: "Parents in Melbourne",
  after_school: "Working parents in Melbourne",
  school_holidays: "Parents in Melbourne during school holidays",
  hotel_babysitting: "Families visiting Melbourne",
  holiday_cover: "Parents travelling while relatives mind their children",
};

/** Service node for /services/<slug>. */
export function serviceNode(service: Service, offers: Node[] = offersForService(service.id)): Node {
  return {
    "@type": "Service",
    "@id": absoluteUrl(`/services/${service.slug}#service`),
    name: service.seo.h1,
    description: service.long,
    serviceType: "Babysitting",
    url: absoluteUrl(`/services/${service.slug}`),
    provider: businessRef(),
    areaServed: areaServed(),
    audience: { "@type": "PeopleAudience", audienceType: audienceFor[service.id] },
    offers: offers.length === 1 ? offers[0] : offers,
  };
}

/** Service node for /pricing: babysitting at the standard rate plus every priced plan. */
export function pricingServiceNode(): Node {
  const offers: Node[] = [
    hourlyOffer(rates.standard, pricing.minimumHours.standard, "Casual babysitting"),
    hourlyOffer(plans.hotel.ratePerHour, plans.hotel.minHours, plans.hotel.name),
    planOffer("dnc_monthly"),
    planOffer("dnc_fortnightly"),
    afterSchoolOffer(),
    planOffer("pack_10"),
    planOffer("pack_20"),
    planOffer("pack_40"),
    planOffer("holiday_day"),
    planOffer("holiday_week"),
    planOffer("week_away"),
    planOffer("fortnight_away"),
  ];
  return {
    "@type": "Service",
    "@id": absoluteUrl("/pricing#service"),
    name: "Babysitting in Melbourne",
    serviceType: "Babysitting",
    provider: businessRef(),
    areaServed: areaServed(),
    offers,
  };
}

// Overnight, live-in and travel-nanny care get no Service node while the
// capability flags are false. Keep it that way: waitlist only.
export const offersOvernightCare =
  capabilities.overnight || capabilities.liveIn || capabilities.travelNanny;

/* -------------------------------------------------------------------------- */
/* Page-level helpers                                                          */
/* -------------------------------------------------------------------------- */

export interface Crumb {
  name: string;
  path: string;
}

/** BreadcrumbList for every page except "/". "Home" is added for you. */
export function breadcrumbNode(crumbs: Crumb[]): Node {
  const items = [{ name: "Home", path: "/" }, ...crumbs];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  };
}

/** FAQPage, verbatim from the visible FAQ. */
export function faqPageNode(faqs: FaqItem[]): Node {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export interface ArticleInput {
  path: string;
  headline: string;
  description: string;
  /** ISO dates */
  datePublished: string;
  dateModified: string;
  image?: string;
}

/** Article for /guides/<slug>. */
export function articleNode(a: ArticleInput): Node {
  return {
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    author: melodyRef(),
    publisher: businessRef(),
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    inLanguage: "en-AU",
    mainEntityOfPage: absoluteUrl(a.path),
    image: a.image ?? absoluteUrl("/opengraph-image"),
  };
}
