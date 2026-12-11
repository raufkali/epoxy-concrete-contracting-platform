"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  ALL_GALLERY_ITEMS,
  type GalleryCategory,
  type GalleryPhoto,
} from "@/lib/data/gallery";
import type { Locale } from "@/lib/data/types";

type FilterValue = "all" | GalleryCategory;

export function GalleryPageClient({ items = ALL_GALLERY_ITEMS }: { items?: GalleryPhoto[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("gallery");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  const filtered =
    filter === "all"
      ? items
      : items.filter((item) => item.category === filter);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const prevPhoto = useCallback(() => {
    setLightboxIdx((cur) =>
      cur === null ? null : (cur - 1 + filtered.length) % filtered.length
    );
  }, [filtered.length]);

  const nextPhoto = useCallback(() => {
    setLightboxIdx((cur) =>
      cur === null ? null : (cur + 1) % filtered.length
    );
  }, [filtered.length]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prevPhoto();
      if (e.key === "ArrowRight") nextPhoto();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, closeLightbox, prevPhoto, nextPhoto]);

  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    const dy = e.clientY - pointerStartY.current;
    pointerStartX.current = null;
    pointerStartY.current = null;

    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 0.9) {
      if (dx < 0) nextPhoto();
      else prevPhoto();
    }
  };

  const filters: { key: FilterValue; label: string }[] = [
    { key: "all", label: t("allPhotos") },
    { key: "concrete", label: t("filterConcrete") },
    { key: "epoxy", label: t("filterEpoxy") },
    { key: "industrial", label: t("filterIndustrial") },
  ];

  const activePhoto = lightboxIdx !== null ? filtered[lightboxIdx] : null;

  return (
    <section className="pt-32 sm:pt-40 pb-24 bg-[var(--bg-primary)] min-h-screen">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <SectionHeading
            number={t("sectionNumber")}
            label={t("label")}
            title={t("heading")}
            subtitle={t("subheading")}
            outlinedText={locale === "ar" ? "المعرض" : "GALLERY"}
          />
          <div className="font-tech text-xs uppercase tracking-[0.2em] text-[#B99A55]">
            {filtered.length} {t("photoCount")}
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-2.5 mb-12 pb-6 border-b border-[var(--border-subtle)]">
          {filters.map((f) => {
            const active = filter === f.key;
            return (
              <button
                key={f.key}
                type="button"
                onClick={() => {
                  setFilter(f.key);
                  setLightboxIdx(null);
                }}
                className={`px-4 py-2 text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 border ${
                  active
                    ? "bg-[#B99A55] text-[#141414] border-[#B99A55]"
                    : "bg-transparent text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[#B99A55] hover:text-[var(--text-primary)]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Responsive Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.45, delay: Math.min((idx % 8) * 0.04, 0.28) }}
              onClick={() => setLightboxIdx(idx)}
              className="group relative text-start bg-[var(--bg-secondary)] border border-[var(--border-subtle)] hover:border-[#B99A55]/70 overflow-hidden transition-colors"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1a1a1a]">
                <Image
                  src={item.src}
                  alt={item.alt[locale]}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#141414] opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    <Expand className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--text-primary)] truncate">
                  {item.title[locale]}
                </span>
                <span className="font-tech text-[10px] text-[#B99A55] shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {activePhoto && lightboxIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t("close")}
              className="absolute top-5 end-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#B99A55] hover:text-[#B99A55] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prevPhoto();
              }}
              aria-label={locale === "ar" ? "السابق" : "Previous"}
              className="absolute start-3 sm:start-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white hover:border-[#B99A55] hover:text-[#B99A55] transition-colors"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              className="relative max-w-5xl w-full flex flex-col items-center touch-pan-y"
            >
              <div className="bg-white p-2 sm:p-3 shadow-2xl w-full max-w-4xl">
                <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full bg-[#141414]">
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt[locale]}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
                <div className="pt-2.5 pb-1 px-3 flex items-center justify-between text-[#141414]">
                  <span className="font-editorial text-sm sm:text-base font-medium">
                    {activePhoto.title[locale]}
                  </span>
                  <span className="font-tech text-xs text-[#666]">
                    {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                    {String(filtered.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                nextPhoto();
              }}
              aria-label={locale === "ar" ? "التالي" : "Next"}
              className="absolute end-3 sm:end-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white hover:border-[#B99A55] hover:text-[#B99A55] transition-colors"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
