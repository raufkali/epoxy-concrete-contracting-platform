"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { Maximize2, MessageCircle, Phone, Award, CheckCircle2 } from "lucide-react";
import {
  ArchitecturalFrameCorners,
  GoldHairline,
} from "@/components/ui/ArchitecturalLines";
import { triggerCompanyBannerPopup } from "@/components/ui/CompanyBannerPopup";
import type { Locale } from "@/lib/data/types";

interface PopupBannerSectionProps {
  phone?: string;
  whatsapp?: string;
}

const HIGHLIGHTS = {
  en: [
    "Epoxy & Metallic Epoxy Flooring",
    "Polished & Decorative Concrete",
    "Industrial & Warehouse Slabs",
    "Concrete Repair & Surface Prep",
  ],
  ar: [
    "أرضيات الإيبوكسي والإيبوكسي المعدني",
    "الخرسانة المصقولة والديكورية",
    "الأرضيات الصناعية والمستودعات",
    "إصلاح الخرسانة وتجهيز الأسطح",
  ],
};

export function PopupBannerSection({
  phone = "+966538826426",
  whatsapp = "+966538826426",
}: PopupBannerSectionProps) {
  const locale = useLocale() as Locale;
  const cleanWhatsapp = whatsapp.replace(/[^0-9]/g, "") || "966538826426";
  const cleanPhone = phone.replace(/[^0-9+]/g, "") || "+966538826426";
  const greeting =
    locale === "ar"
      ? "مرحباً، أود الاستفسار عن خدمات بلال لتشطيب الأرضيات."
      : "Hello, I would like to inquire about Bilal Floors Finishing services.";
  const whatsappHref = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    greeting
  )}`;

  return (
    <section
      aria-label={
        locale === "ar"
          ? "نبذة مميزة عن بلال لتشطيب الأرضيات"
          : "Featured Profile — Bilal Floors Finishing"
      }
      className="relative bg-[#141414] text-[#F8F6F1] py-12 sm:py-16 lg:py-20 overflow-hidden border-y border-[#B99A55]/30"
    >
      {/* Subtle radial gold ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-1/2 -translate-x-1/2 h-64 w-[520px] rounded-full bg-[#B99A55]/10 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
          {/* Poster Frame — Highlighted & Front-and-Center on Mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-md border border-[#B99A55]/60 bg-[#0d0d0d] p-2.5 sm:p-3 shadow-[0_0_45px_rgba(185,154,85,0.14)]">
              <ArchitecturalFrameCorners className="opacity-80" />

              {/* Top Highlight Badge */}
              <div className="relative z-10 flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#B99A55]/25">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D8C49A]">
                  <Award className="h-3.5 w-3.5 text-[#B99A55]" />
                  {locale === "ar" ? "الملف التعريفي الرسمي" : "Official Profile"}
                </span>
                <button
                  type="button"
                  onClick={triggerCompanyBannerPopup}
                  className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B99A55] hover:text-[#F8F6F1] transition-colors"
                >
                  <Maximize2 className="h-3 w-3" />
                  <span>{locale === "ar" ? "تكبير" : "Expand"}</span>
                </button>
              </div>

              {/* Clickable Poster Image */}
              <button
                type="button"
                onClick={triggerCompanyBannerPopup}
                aria-label={
                  locale === "ar"
                    ? "اضغط لعرض البانر بالحجم الكامل"
                    : "Click to view full-size banner"
                }
                className="group relative block w-full overflow-hidden focus:outline-none"
              >
                <div className="relative aspect-[3/4] w-full bg-[#0a0a0a]">
                  <Image
                    src="/images/popup-banner.jpeg"
                    alt={
                      locale === "ar"
                        ? "حضرت بلال - بلال لتشطيب الأرضيات"
                        : "Hazrat Bilal - Bilal Floors Finishing"
                    }
                    fill
                    sizes="(max-width: 1024px) 90vw, 420px"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </button>
            </div>
          </motion.div>

          {/* Editorial Summary & Direct Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-start"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="h-px w-8 bg-[#B99A55]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D8C49A]">
                {locale === "ar"
                  ? "بلال لتشطيب الأرضيات — الرياض"
                  : "Bilal Floors Finishing — Riyadh, KSA"}
              </span>
            </div>

            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-[#F8F6F1] leading-[1.15]">
              {locale === "ar" ? (
                <>
                  خبرة تتجاوز{" "}
                  <span className="text-[#D8C49A]">12 عاماً</span> في تشطيب
                  الأرضيات الخرسانية والإيبوكسي
                </>
              ) : (
                <>
                  Over <span className="text-[#D8C49A]">12+ Years</span> of
                  Precision Concrete & Epoxy Flooring
                </>
              )}
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-[#F8F6F1]/75">
              {locale === "ar"
                ? "بقيادة حضرت بلال، نقدم حلولاً هندسية متكاملة للأرضيات الصناعية والتجارية والسكنية في الرياض وجميع أنحاء المملكة العربية السعودية."
                : "Led by Hazrat Bilal, delivering over 180+ completed industrial, commercial, and residential flooring projects across Riyadh and Saudi Arabia."}
            </p>

            {/* 4 Key Highlights */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-xl">
              {HIGHLIGHTS[locale].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5 border border-[#B99A55]/25 bg-[#1b1b1b]/80 px-3.5 py-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B99A55]" />
                  <span className="text-xs sm:text-sm text-[#F8F6F1]/90">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <GoldHairline className="my-7 max-w-xl" />

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={triggerCompanyBannerPopup}
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 bg-[#B99A55] hover:bg-[#D8C49A] text-[#141414] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{locale === "ar" ? "عرض البانر كاملاً" : "View Full Banner"}</span>
              </button>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 border border-[#B99A55]/60 hover:bg-[#B99A55]/15 text-[#F8F6F1] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#B99A55]" />
                <span>{locale === "ar" ? "واتساب" : "WhatsApp"}</span>
              </a>

              <a
                href={`tel:${cleanPhone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-[#F8F6F1]/20 hover:border-[#B99A55]/60 text-[#F8F6F1]/85 hover:text-[#F8F6F1] px-4 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-colors"
              >
                <Phone className="h-3.5 w-3.5 text-[#B99A55]" />
                <span dir="ltr">{phone}</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
