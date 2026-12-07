import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { GalleryPageClient } from "@/components/sections/GalleryPageClient";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";
  return {
    title: isAr ? "معرض الصور والأعمال" : "Project & Site Gallery",
    description: isAr
      ? "تصفّح صوراً حقيقية لمشاريع تشطيب الأرضيات الخرسانية، والمروحة الميكانيكية، وأنظمة الإيبوكسي من بلال لتشطيب الأرضيات في السعودية."
      : "Browse real site photographs of Saudia concrete floor finishing, power-troweled slabs, polished concrete, and epoxy flooring by Bilal Floors Finishing.",
    alternates: {
      canonical: `/${locale}/gallery`,
      languages: {
        en: "/en/gallery",
        ar: "/ar/gallery",
      },
    },
  };
}

export default async function GalleryPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <GalleryPageClient />;
}
