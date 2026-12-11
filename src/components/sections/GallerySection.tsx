"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitecturalButton } from "@/components/ui/Button";
import { ALL_GALLERY_ITEMS, type GalleryPhoto } from "@/lib/data/gallery";
import type { Locale } from "@/lib/data/types";

export function GallerySection({ items = ALL_GALLERY_ITEMS }: { items?: GalleryPhoto[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("gallery");
  const featured = items.filter((item) => item.featuredInCarousel);
  const showcaseItems = (featured.length > 0 ? featured : items).slice(0, 7);

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);

  const closeLightbox = useCallback(() => setLightboxIdx(null), []);

  const prevPhoto = useCallback(() => {
    setLightboxIdx((cur) =>
      cur === null
        ? null
        : (cur - 1 + showcaseItems.length) % showcaseItems.length
    );
  }, [showcaseItems.length]);

  const nextPhoto = useCallback(() => {
    setLightboxIdx((cur) =>
      cur === null ? null : (cur + 1) % showcaseItems.length
    );
  }, [showcaseItems.length]);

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

  const activePhoto = lightboxIdx !== null ? showcaseItems[lightboxIdx] : null;

  return (
    <>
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

          {/* Animated Architectural Bento Showcase Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {showcaseItems.map((item, idx) => {
              const isLead = idx === 0;
              return (
                <motion.button
                  key={item.id}
                  type="button"
                  initial={{ opacity: 0, y: 24, scale: 0.98 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={() => setLightboxIdx(idx)}
                  className={`group relative overflow-hidden bg-[#141414] border border-[var(--border-subtle)] hover:border-[#B99A55]/80 text-start transition-colors duration-500 ${
                    isLead
                      ? "sm:col-span-2 lg:col-span-2 lg:row-span-2 aspect-[4/3] lg:aspect-auto lg:min-h-[440px]"
                      : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={item.src}
                    alt={item.alt[locale]}
                    fill
                    sizes={
                      isLead
                        ? "(max-width: 1024px) 100vw, 50vw"
                        : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    }
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Subtle architectural gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-500" />

                  {/* Expand icon */}
                  <span className="absolute top-3 end-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 backdrop-blur-sm border border-white/20 text-white opacity-80 group-hover:opacity-100 group-hover:border-[#B99A55] group-hover:text-[#B99A55] transition-all duration-300">
                    <Expand className="h-3.5 w-3.5" />
                  </span>

                  {/* Bottom caption */}
                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <span className="font-tech text-[10px] uppercase tracking-[0.2em] text-[#D8C49A] block mb-1">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <p
                        className={`font-editorial text-[#F8F6F1] truncate transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${
                          isLead ? "text-xl sm:text-2xl" : "text-base sm:text-lg"
                        }`}
                      >
                        {item.title[locale]}
                      </p>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Bottom View Full Gallery CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 sm:mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-[var(--border-subtle)]"
          >
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              <span className="font-tech text-[#B99A55] font-semibold">
                {items.length}+
              </span>{" "}
              {locale === "ar"
                ? "صورة حقيقية من مواقع مشاريعنا في المملكة العربية السعودية"
                : "real site photographs from our concrete & epoxy projects across Saudi Arabia."}
            </p>
            <ArchitecturalButton href="/gallery" variant="primary">
              {t("viewAll")}
            </ArchitecturalButton>
          </motion.div>
        </div>
      </section>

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
                    {String(showcaseItems.length).padStart(2, "0")}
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
    </>
  );
}
