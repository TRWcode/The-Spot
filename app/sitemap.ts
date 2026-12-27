import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-url";
import { legal, servicePages, work } from "@/lib/content";

/**
 * Derived from the content rather than hand-listed: the four case pages were
 * already live and missing from this file, and any case added later would have
 * been missing too.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    { url: SITE_URL, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/werk`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/over-ons`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    ...servicePages.map((s) => ({
      url: `${SITE_URL}/diensten/${s.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...work.items.map((item) => ({
      url: `${SITE_URL}/werk/${item.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.8,
    })),
    // Privacy, voorwaarden en disclaimer — alle drie uit `legal`, dus een
    // vierde juridische pagina komt hier vanzelf in.
    ...legal.map((l) => ({
      url: `${SITE_URL}${l.href}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
