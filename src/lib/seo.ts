import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://hazratbilalkhan.com"
).replace(/\/+$/, "");

interface PageMetadataOptions {
  locale: string;
  path: string;
  title: string;
  description: string;
  image?: string;
}

/**
 * Builds consistent SEO metadata (canonical, hreflang alternates, OpenGraph, Twitter)
 * for localized pages under /[locale].
 */
export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  image = "/images/hero-architectural.jpg",
}: PageMetadataOptions): Metadata {
  const loc = locale === "ar" ? "ar" : "en";
  const normalizedPath = path.startsWith("/") || path === "" ? path : `/${path}`;
  const canonicalPath = `/${loc}${normalizedPath}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        en: `/en${normalizedPath}`,
        ar: `/ar${normalizedPath}`,
        "x-default": `/en${normalizedPath}`,
      },
    },
    openGraph: {
      type: "website",
      locale: loc === "ar" ? "ar_SA" : "en_US",
      url: `${SITE_URL}${canonicalPath}`,
      title,
      description,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
