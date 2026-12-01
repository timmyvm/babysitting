/**
 * Guides registry (seo-geo.md §7). Each guide lives in its own file with its
 * body, FAQ (FAQPage, verbatim), sources and soft CTA.
 */
import { grandparentsGuide } from "./leaving-kids-with-grandparents";
import type { Guide, GuideTopicId } from "./types";
import { schoolHolidaysGuide } from "./victorian-school-holidays-2027";
import { hotelGuide } from "./visiting-melbourne-hotel-babysitting";

export type { Guide, GuideTopicId } from "./types";

export const guides: Guide[] = [grandparentsGuide, hotelGuide, schoolHolidaysGuide];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

export const guideTopics: { id: GuideTopicId; title: string; intro: string }[] = [
  {
    id: "travel",
    title: "Holidays and travel",
    intro: "Going away without the kids, or visiting Melbourne with them.",
  },
  {
    id: "school-holidays",
    title: "School holidays",
    intro: "Dates, days to cover and how to mix your options.",
  },
  {
    id: "choosing",
    title: "Choosing a babysitter",
    intro: "What to check and what to ask, whoever you book.",
  },
];
