import type { MetadataRoute } from "next";
import { getProjects, getServices } from "@/lib/data/cms";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const [services, projects] = await Promise.all([getServices(), getProjects()]);

  const staticPaths = [
    "",
    "/about",
    "/services",
    "/projects",
    "/gallery",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const locale of ["en", "ar"]) {
    for (const p of staticPaths) {
      entries.push({
        url: `${baseUrl}/${locale}${p}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: p === "" ? 1.0 : 0.8,
      });
    }

    for (const svc of services) {
      entries.push({
        url: `${baseUrl}/${locale}/services/${svc.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }

    for (const proj of projects) {
      entries.push({
        url: `${baseUrl}/${locale}/projects/${proj.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }
  }

  return entries;
}
