"use client";

import { useLocale, useTranslations } from "next-intl";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitecturalButton } from "@/components/ui/Button";
import { CoverflowCarousel } from "@/components/ui/CoverflowCarousel";
import { CAROUSEL_GALLERY_ITEMS } from "@/lib/data/gallery";
import type { Locale } from "@/lib/data/types";

export function GallerySection() {
  const locale = useLocale() as Locale;
  const t = useTranslations("gallery");

  return (
    <section className="relative bg-[var(--bg-secondary)] py-section-lg overflow-hidden border-t border-[var(--border-subtle)]">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-16">
          <SectionHeading
            number={t("sectionNumber")}
            label={t("label")}
            title={t("heading")}
            subtitle={t("subheading")}
            outlinedText={locale === "ar" ? "المعرض" : "GALLERY"}
          />
          <ArchitecturalButton href="/gallery" variant="outline">
            {t("viewAll")}
          </ArchitecturalButton>
        </div>

        {/* Stacked Coverflow Carousel */}
        <CoverflowCarousel
          items={CAROUSEL_GALLERY_ITEMS}
          locale={locale}
          swipeHint={t("swipeHint")}
        />
      </div>
    </section>
  );
}
