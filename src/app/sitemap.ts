import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/schema";
import { sitePages } from "@/lib/site-pages";

/** /sitemap.xml, generated from config (dates come from content, not the build clock). */
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages().map((p) => ({
    url: absoluteUrl(p.path),
    lastModified: p.lastModified,
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
