"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Expand } from "lucide-react";
import type { GalleryPhoto } from "@/lib/data/gallery";
import type { Locale } from "@/lib/data/types";

interface CoverflowCarouselProps {
  items: GalleryPhoto[];
  locale: Locale;
  swipeHint?: string;
}

export function CoverflowCarousel({
  items,
  locale,
  swipeHint,
}: CoverflowCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const didSwipe = useRef(false);

  const total = items.length;

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const goTo = useCallback(
    (index: number) => {
      if (total === 0) return;
      setActiveIndex(((index % total) + total) % total);
    },
    [total]
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  // Quick auto-advance when not paused or in lightbox
  useEffect(() => {
    if (total <= 1 || isPaused || lightboxOpen) return;
    const timer = setInterval(() => {
      setActiveIndex((cur) => (cur + 1) % total);
    }, 2500);
    return () => clearInterval(timer);
  }, [total, isPaused, lightboxOpen]);

  // Keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
  };

  // Pointer / Touch swipe gestures for both phone & PC
  const handlePointerDown = (e: React.PointerEvent) => {
    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
    didSwipe.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (pointerStartX.current === null || pointerStartY.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    const dy = e.clientY - pointerStartY.current;
    pointerStartX.current = null;
    pointerStartY.current = null;

    // Trigger swipe only if horizontal movement dominates and exceeds threshold
    if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy) * 0.9) {
      didSwipe.current = true;
      if (dx < 0) {
        next();
      } else {
        prev();
      }
    }
  };

  // Lightbox keyboard controls
  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, next, prev]);

  if (total === 0) return null;

  // Compute circular shortest offset in [-floor(total/2), +floor(total/2)]
  const getOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const maxVisible = isMobile ? 2 : 3;
  const activeItem = items[activeIndex];

  return (
    <>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={locale === "ar" ? "معرض الصور" : "Project gallery carousel"}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className="relative w-full select-none focus:outline-none"
      >
        {/* Carousel Stage */}
        <div
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          className="relative mx-auto flex items-center justify-center h-[335px] sm:h-[400px] md:h-[450px] lg:h-[490px] touch-pan-y cursor-grab active:cursor-grabbing overflow-hidden"
        >
          {/* Left Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prev();
            }}
            aria-label={locale === "ar" ? "الصورة السابقة" : "Previous image"}
            className="absolute start-1 sm:start-4 md:start-8 z-50 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[var(--bg-primary)]/85 backdrop-blur-sm border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#B99A55] hover:text-[#B99A55] shadow-lg transition-all duration-300"
          >
            <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>

          {/* Stacked Fanned Cards */}
          <div className="relative w-full h-full flex items-center justify-center">
            {items.map((item, idx) => {
              const offset = getOffset(idx);
              const absOffset = Math.abs(offset);
              if (absOffset > maxVisible) return null;

              const isCenter = offset === 0;
              // Scale & horizontal fan spacing matching the stacked frame layout
              const scale =
                absOffset === 0
                  ? 1
                  : absOffset === 1
                  ? 0.84
                  : absOffset === 2
                  ? 0.70
                  : 0.56;

              const stepX = isMobile ? 54 : 112;
              const translateX = offset * stepX;
              const zIndex = 40 - absOffset * 10;
              const opacity =
                absOffset === 0
                  ? 1
                  : absOffset === 1
                  ? 0.96
                  : absOffset === 2
                  ? 0.88
                  : 0.78;

              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={{
                    x: translateX,
                    scale,
                    zIndex,
                    opacity,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 26,
                    mass: 0.8,
                  }}
                  onClick={() => {
                    if (didSwipe.current) return;
                    if (isCenter) {
                      setLightboxOpen(true);
                    } else {
                      goTo(idx);
                    }
                  }}
                  style={{ zIndex }}
                  className={`absolute origin-center transition-shadow duration-300 ${
                    isCenter
                      ? "w-[292px] sm:w-[390px] md:w-[450px] lg:w-[510px] cursor-pointer"
                      : "w-[260px] sm:w-[355px] md:w-[415px] lg:w-[470px] cursor-pointer"
                  }`}
                >
                  {/* Crisp White Framed Card (matching reference carousel) */}
                  <div
                    className={`bg-white p-1.5 sm:p-2.5 transition-all duration-300 ${
                      isCenter
                        ? "shadow-[0_22px_55px_rgba(0,0,0,0.28)] ring-1 ring-black/5"
                        : "shadow-[0_12px_30px_rgba(0,0,0,0.18)] ring-1 ring-black/5 hover:brightness-105"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#1e1e1e]">
                      <Image
                        src={item.src}
                        alt={item.alt[locale]}
                        fill
                        sizes="(max-width: 640px) 260px, (max-width: 1024px) 440px, 500px"
                        className="object-cover pointer-events-none"
                        priority={absOffset <= 1}
                      />
                      {isCenter && (
                        <div className="absolute top-2.5 end-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/45 text-white opacity-0 hover:opacity-100 sm:opacity-75 transition-opacity">
                          <Expand className="h-3.5 w-3.5" />
                        </div>
                      )}
                    </div>

                    {/* Caption strip inside white frame on active center card */}
                    {isCenter ? (
                      <div className="pt-2 sm:pt-2.5 pb-0.5 px-2 text-center">
                        <p className="font-editorial text-sm sm:text-base text-[#141414] font-medium truncate">
                          {item.title[locale]}
                        </p>
                      </div>
                    ) : (
                      <div className="h-3 sm:h-4" />
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              next();
            }}
            aria-label={locale === "ar" ? "الصورة التالية" : "Next image"}
            className="absolute end-1 sm:end-4 md:end-8 z-50 flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[var(--bg-primary)]/85 backdrop-blur-sm border border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[#B99A55] hover:text-[#B99A55] shadow-lg transition-all duration-300"
          >
            <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" />
          </button>
        </div>

        {/* Dots + Counter + Swipe Hint */}
        <div className="mt-4 flex flex-col items-center gap-3">
          <div className="flex items-center gap-1.5 flex-wrap justify-center px-4">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? "w-6 bg-[#B99A55]"
                    : "w-1.5 bg-[var(--border-subtle)] hover:bg-[#B99A55]/60"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
            <span className="font-tech text-[#B99A55]">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            {swipeHint && (
              <>
                <span className="h-3 w-px bg-[var(--border-subtle)]" />
                <span>{swipeHint}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <AnimatePresence>
        {lightboxOpen && activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[100] bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={locale === "ar" ? "إغلاق" : "Close"}
              className="absolute top-5 end-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 text-white hover:border-[#B99A55] hover:text-[#B99A55] transition-colors"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label={locale === "ar" ? "الصورة السابقة" : "Previous image"}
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
                    src={activeItem.src}
                    alt={activeItem.alt[locale]}
                    fill
                    sizes="95vw"
                    className="object-contain"
                  />
                </div>
                <div className="pt-2.5 pb-1 px-3 flex items-center justify-between text-[#141414]">
                  <span className="font-editorial text-sm sm:text-base font-medium">
                    {activeItem.title[locale]}
                  </span>
                  <span className="font-tech text-xs text-[#666]">
                    {String(activeIndex + 1).padStart(2, "0")} /{" "}
                    {String(total).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label={locale === "ar" ? "الصورة التالية" : "Next image"}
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
