import type { MetadataRoute } from "next";
import { CONTEST_PAGES_LIVE, events } from "@/lib/fest";

export const dynamic = "force-static";

const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://csefest.kuet.ac.bd";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/events`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/announcements`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE}/faq`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    // Contest pages join the sitemap once they are public (nothing links to them before that).
    ...(CONTEST_PAGES_LIVE ? events : []).map((e) => ({
      url: `${SITE}/events/${e.slug}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
