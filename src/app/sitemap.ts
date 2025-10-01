import type { MetadataRoute } from "next";
import { serviceCatalogue } from "@/data/services";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.guardianpestsolutions.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/services",
    "/pricing",
    "/faq",
    "/booking",
    "/resources",
    "/contact",
    "/privacy",
    "/terms",
  ];

  const servicePages = serviceCatalogue.map((service) => `/services/${service.slug}`);

  return [...staticPages, ...servicePages].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));
}
