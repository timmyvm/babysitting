import type { ComponentType } from "react";
import type { Source } from "@/components/content/Sources";
import type { FaqItem } from "@/content/faqs";

export type GuideTopicId = "travel" | "school-holidays" | "choosing";

export interface Guide {
  slug: string;
  /** <title>, without the brand suffix, ≤ 60 characters. */
  title: string;
  /** Meta description, ≤ 155 characters. */
  description: string;
  h1: string;
  /** Short name for breadcrumbs and cards. */
  shortTitle: string;
  topic: GuideTopicId;
  /** 2–3 sentence answer-first summary (intro and card text). */
  summary: string;
  /** ≤ 60 words, plain text. */
  quickAnswer: string;
  /** ISO dates. */
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  /** H2s in the body, for "On this page". ids must match the body. */
  toc: { id: string; title: string }[];
  Body: ComponentType;
  /** Visible FAQ, marked up verbatim as FAQPage. */
  faqs: FaqItem[];
  sources: Source[];
  /** End-of-article call to action: a prefilled booking link, then the service page. */
  cta: {
    title: string;
    body: string;
    primary: { label: string; href: string };
    secondary: { label: string; href: string };
  };
}
