import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL
  ? new URL(process.env.NEXT_PUBLIC_SITE_URL).toString().replace(/\/$/, "")
  : undefined;

export default function sitemap(): MetadataRoute.Sitemap {
  return SITE_URL
    ? [
        {
          url: SITE_URL,
          changeFrequency: "monthly",
          priority: 1,
        },
      ]
    : [];
}
