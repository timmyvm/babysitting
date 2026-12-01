import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/schema";
import { seo } from "@/site.config";

/** Search engines and AI search/answer crawlers: always allowed (seo-geo.md §6.2). */
const searchBots = [
  "Googlebot",
  "Bingbot",
  "Applebot",
  "DuckDuckBot",
  "DuckAssistBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "PerplexityBot",
  "Perplexity-User",
  "Claude-SearchBot",
  "Claude-User",
];

/** Model-training crawlers: an owner decision (site.config.ts seo.allowAiTraining). */
const trainingBots = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended", "CCBot"];

const disallow = ["/api/"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow },
      // A bot with its own group ignores "*", so each group repeats the disallow list.
      { userAgent: searchBots, allow: "/", disallow },
      seo.allowAiTraining
        ? { userAgent: trainingBots, allow: "/", disallow }
        : { userAgent: trainingBots, disallow: "/" },
    ],
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
