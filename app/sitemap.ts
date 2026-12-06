import type { MetadataRoute } from "next";
import { GUIDES } from "@/lib/guides";

const SITE = "https://rangautiles.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: `${SITE}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/sanitaryware`, lastModified, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/about`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/contactus`, lastModified, changeFrequency: "yearly", priority: 0.6 },
    { url: `${SITE}/guides`, lastModified, changeFrequency: "monthly", priority: 0.7 },
    ...GUIDES.map((guide) => ({
      url: `${SITE}/guides/${guide.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
