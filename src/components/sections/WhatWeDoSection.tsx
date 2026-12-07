"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitecturalButton } from "@/components/ui/Button";
import type { Locale, ServiceItem } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export function WhatWeDoSection({ services }: { services: ServiceItem[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("services");
  const [activeIndex, setActiveIndex] = useState(0);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(
    services[0]?.id ?? null
  );
  const mobileItemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobileViewport = () => window.innerWidth < 1024;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!isMobileViewport()) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-service-id");
            if (id) {
              if (settleTimer) clearTimeout(settleTimer);
              settleTimer = setTimeout(() => {
                setMobileExpanded(id);
              }, 140);
            }
          }
        }
      },
      {
        rootMargin: "-38% 0px -38% 0px",
        threshold: 0.15,
      }
    );

    mobileItemRefs.current.forEach((el) => observer.observe(el));
    return () => {
      if (settleTimer) clearTimeout(settleTimer);
      observer.disconnect();
    };
  }, [services]);

  const activeService = services[activeIndex] ?? services[0];

  return (
    <section className="relative bg-[var(--bg-primary)] py-section-lg overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14 lg:mb-20">
          <SectionHeading
            number={t("sectionNumber")}
            label={t("label")}
            title={t("heading")}
            subtitle={t("subheading")}
          />
          <ArchitecturalButton href="/services" variant="outline">
            {t("viewAll")}
          </ArchitecturalButton>
        </div>

        {/* Desktop Interactive Numbered Index + Masked Preview */}
        <div className="hidden lg:grid grid-cols-12 gap-14 items-start">
          {/* Left: Numbered Service List */}
          <div className="col-span-7 border-t border-[var(--border-subtle)]">
            {services.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <Link
                  key={service.id}
                  href={`/services/${service.slug}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  className={cn(
                    "group flex items-center justify-between gap-6 py-6 border-b border-[var(--border-subtle)] transition-all duration-400",
                    isActive
                      ? "border-b-[#B99A55]"
                      : "hover:border-b-[#B99A55]/60"
                  )}
                >
                  <div className="flex items-baseline gap-6">
                    <span
                      className={cn(
                        "font-tech text-xs tracking-[0.2em] transition-colors duration-300",
                        isActive ? "text-[#B99A55]" : "text-[var(--text-muted)]"
                      )}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3
                        className={cn(
                          "font-editorial text-2xl xl:text-3xl transition-all duration-300",
                          isActive
                            ? "text-[var(--text-primary)] translate-x-2 rtl:-translate-x-2"
                            : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                        )}
                      >
                        {service.title[locale]}
                      </h3>
                      <p
                        className={cn(
                          "mt-1 text-xs max-w-md transition-opacity duration-300",
                          isActive
                            ? "text-[var(--text-secondary)] opacity-100"
                            : "text-[var(--text-muted)] opacity-70"
                        )}
                      >
                        {service.shortDescription[locale]}
                      </p>
                    </div>
                  </div>

                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center border transition-all duration-400",
                      isActive
                        ? "border-[#B99A55] bg-[#B99A55] text-[#141414]"
                        : "border-[var(--border-subtle)] text-[var(--text-muted)] group-hover:border-[#B99A55]"
                    )}
                  >
                    <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Right: Sticky Masked Image Preview */}
          <div className="col-span-5 sticky top-28">
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#141414] clip-architectural-cut border border-[var(--border-gold)]">
              <AnimatePresence mode="wait">
                {activeService && (
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, clipPath: "inset(8% 0% 0% 0%)", scale: 1.06 }}
                    animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={activeService.previewImage}
                      alt={activeService.title[locale]}
                      fill
                      sizes="40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#141414]/85 via-transparent to-transparent" />
                    <div className="absolute bottom-6 inset-x-6 flex items-end justify-between gap-4 text-[#F8F6F1]">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.22em] text-[#D8C49A] block mb-1">
                          {t("exploreService")}
                        </span>
                        <p className="font-editorial text-2xl">
                          {activeService.title[locale]}
                        </p>
                      </div>
                      <span className="font-tech text-xs text-[#B99A55]">
                        {String(activeIndex + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Mobile Touch-Friendly Expandable List */}
        <div className="lg:hidden border-t border-[var(--border-subtle)]">
          {services.map((service, idx) => {
            const isOpen = mobileExpanded === service.id;
            return (
              <div
                key={service.id}
                data-service-id={service.id}
                ref={(el) => {
                  if (el) mobileItemRefs.current.set(service.id, el);
                  else mobileItemRefs.current.delete(service.id);
                }}
                className="border-b border-[var(--border-subtle)]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setMobileExpanded(isOpen ? null : service.id)
                  }
                  className="w-full flex items-center justify-between gap-4 py-5 text-start"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-tech text-xs text-[#B99A55]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="font-editorial text-xl text-[var(--text-primary)]">
                      {service.title[locale]}
                    </span>
                  </div>
                  <span className="text-[#B99A55]">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-6 space-y-4">
                        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#141414]">
                          <Image
                            src={service.previewImage}
                            alt={service.title[locale]}
                            fill
                            sizes="100vw"
                            className="object-cover"
                          />
                        </div>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {service.shortDescription[locale]}
                        </p>
                        <Link
                          href={`/services/${service.slug}`}
                          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#B99A55]"
                        >
                          <span>{t("exploreService")}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                        </Link>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
