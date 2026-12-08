import type { MetadataRoute } from "next";
import { getProjects, getServices } from "@/lib/data/cms";
import { SITE_URL } from "@/lib/seo";

function localizedEntry(
  locale: "en" | "ar",
  path: string,
  priority: number,
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"]
): MetadataRoute.Sitemap[number] {
  return {
    url: `${SITE_URL}/${locale}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
    alternates: {
      languages: {
        en: `${SITE_URL}/en${path}`,
        ar: `${SITE_URL}/ar${path}`,
      },
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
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

  for (const locale of ["en", "ar"] as const) {
    for (const p of staticPaths) {
      entries.push(
        localizedEntry(locale, p, p === "" ? 1.0 : 0.8, "weekly")
      );
    }

    for (const svc of services) {
      entries.push(
        localizedEntry(locale, `/services/${svc.slug}`, 0.75, "monthly")
      );
    }

    for (const proj of projects) {
      entries.push(
        localizedEntry(locale, `/projects/${proj.slug}`, 0.75, "monthly")
      );
    }
  }

  return entries;
}
