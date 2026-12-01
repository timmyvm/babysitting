/**
 * Every indexable page, generated from config. Feeds the sitemap and
 * llms.txt so neither can drift from the real routes.
 * Not listed: /book/thanks (noindex) and /api/*.
 */
import { guides } from "@/content/guides";
import { schoolCalendar } from "@/data/calendar";
import { pricing } from "@/data/pricing";
import { seo, services } from "@/site.config";

export interface SitePage {
  path: string;
  title: string;
  /** ISO date */
  lastModified: string;
  changeFrequency: "daily" | "weekly" | "monthly" | "yearly";
  priority: number;
}

const latest = (...dates: string[]) => dates.sort().at(-1) ?? seo.contentUpdated;

export function sitePages(): SitePage[] {
  const content = seo.contentUpdated;
  const prices = pricing.effectiveFrom;
  return [
    { path: "/", title: "Home", lastModified: latest(content, prices), changeFrequency: "weekly", priority: 1 },
    { path: "/services", title: "Services", lastModified: latest(content, prices), changeFrequency: "monthly", priority: 0.9 },
    ...services.map((s) => ({
      path: `/services/${s.slug}`,
      title: s.name,
      lastModified:
        s.id === "school_holidays" ? latest(content, prices, schoolCalendar.checkedOn) : latest(content, prices),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    { path: "/pricing", title: "Pricing", lastModified: prices, changeFrequency: "monthly", priority: 0.9 },
    { path: "/book", title: "Book", lastModified: content, changeFrequency: "monthly", priority: 0.8 },
    { path: "/safety", title: "Safety", lastModified: content, changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", title: "About Melody", lastModified: content, changeFrequency: "monthly", priority: 0.7 },
    { path: "/faq", title: "FAQ", lastModified: latest(content, prices), changeFrequency: "monthly", priority: 0.7 },
    {
      path: "/guides",
      title: "Guides",
      lastModified: latest(content, ...guides.map((g) => g.dateModified)),
      changeFrequency: "weekly",
      priority: 0.7,
    },
    ...guides.map((g) => ({
      path: `/guides/${g.slug}`,
      title: g.h1,
      lastModified: g.dateModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      path: "/printables/handover-pack",
      title: "Going-away handover pack",
      lastModified: content,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    { path: "/privacy", title: "Privacy", lastModified: content, changeFrequency: "yearly", priority: 0.3 },
    { path: "/terms", title: "Terms", lastModified: latest(content, prices), changeFrequency: "yearly", priority: 0.3 },
  ];
}
