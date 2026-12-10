"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useLocale } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { X, Phone, MessageCircle, Sparkles } from "lucide-react";
import { ArchitecturalFrameCorners } from "@/components/ui/ArchitecturalLines";
import type { Locale } from "@/lib/data/types";

export const OPEN_BANNER_POPUP_EVENT = "open-company-banner-popup";

export function triggerCompanyBannerPopup() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_BANNER_POPUP_EVENT));
  }
}

interface CompanyBannerPopupProps {
  phone?: string;
  whatsapp?: string;
}

export function CompanyBannerPopup({
  phone = "+966538826426",
  whatsapp = "+966538826426",
}: CompanyBannerPopupProps) {
  const locale = useLocale() as Locale;
  const [isOpen, setIsOpen] = useState(false);

  const cleanWhatsapp = whatsapp.replace(/[^0-9]/g, "") || "966538826426";
  const cleanPhone = phone.replace(/[^0-9+]/g, "") || "+966538826426";
  const greeting =
    locale === "ar"
      ? "مرحباً، أود الاستفسار عن خدمات بلال لتشطيب الأرضيات."
      : "Hello, I would like to inquire about Bilal Floors Finishing services.";
  const whatsappHref = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    greeting
  )}`;

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    window.addEventListener(OPEN_BANNER_POPUP_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_BANNER_POPUP_EVENT, handleOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Non-intrusive Floating Highlight Pill (Bottom Start, opposite WhatsApp) */}
      <motion.button
        type="button"
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, scale: 0.9, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 1.0, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        aria-label={
          locale === "ar"
            ? "عرض البانر التعريفي للشركة"
            : "View Company Profile Banner"
        }
        className="fixed bottom-6 start-6 z-40 group flex items-center gap-2.5 bg-[#141414]/95 backdrop-blur-md text-[#F8F6F1] border border-[#B99A55]/75 hover:border-[#B99A55] ps-2 pe-3.5 py-2 shadow-[0_10px_30px_rgba(0,0,0,0.32)] transition-all duration-300"
      >
        <span className="relative h-9 w-7 shrink-0 overflow-hidden border border-[#B99A55]/60">
          <Image
            src="/images/popup-banner.jpeg"
            alt={locale === "ar" ? "بلال لتشطيب الأرضيات" : "Bilal Floors Finishing"}
            fill
            sizes="28px"
            className="object-cover object-top"
          />
        </span>

        <div className="flex flex-col items-start text-start">
          <span className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#D8C49A]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B99A55] opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#B99A55]" />
            </span>
            {locale === "ar" ? "ملف الشركة" : "Profile"}
          </span>
          <span className="text-[11px] font-medium text-[#F8F6F1] group-hover:text-[#D8C49A] transition-colors leading-tight">
            {locale === "ar" ? "عرض البانر" : "View Banner"}
          </span>
        </div>
      </motion.button>

      {/* Full-View Popup Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label={
              locale === "ar"
                ? "البانر التعريفي - بلال لتشطيب الأرضيات"
                : "Company Banner - Bilal Floors Finishing"
            }
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md sm:max-w-lg bg-[#141414] border border-[#B99A55]/60 p-3 sm:p-4 shadow-[0_25px_70px_rgba(0,0,0,0.65)]"
            >
              <ArchitecturalFrameCorners className="opacity-70" />

              {/* Top Bar */}
              <div className="relative z-10 flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[#B99A55]/25">
                <div className="flex items-center gap-2 text-[#D8C49A]">
                  <Sparkles className="h-3.5 w-3.5 text-[#B99A55]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em]">
                    {locale === "ar"
                      ? "حضرت بلال — تشطيب الأرضيات"
                      : "Hazrat Bilal — Floors Finishing"}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label={locale === "ar" ? "إغلاق" : "Close"}
                  className="flex h-8 w-8 items-center justify-center border border-[#B99A55]/40 text-[#F8F6F1] hover:bg-[#B99A55] hover:text-[#141414] transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Poster Image */}
              <div className="relative z-10 mx-auto w-full overflow-hidden border border-[#B99A55]/30 bg-[#0d0d0d]">
                <div className="relative aspect-[3/4] max-h-[68vh] w-full mx-auto">
                  <Image
                    src="/images/popup-banner.jpeg"
                    alt={
                      locale === "ar"
                        ? "بلال لتشطيب الأرضيات - خدمات الإيبوكسي والخرسانة المصقولة"
                        : "Bilal Floors Finishing - Epoxy & Polished Concrete Services"
                    }
                    fill
                    sizes="(max-width: 640px) 92vw, 480px"
                    className="object-contain"
                    priority
                  />
                </div>
              </div>

              {/* Quick Actions */}
              <div className="relative z-10 mt-3.5 grid grid-cols-2 gap-2.5">
                <a
                  href={`tel:${cleanPhone}`}
                  className="flex items-center justify-center gap-2 border border-[#B99A55]/60 bg-transparent hover:bg-[#B99A55]/15 text-[#F8F6F1] py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B99A55]" />
                  <span>{locale === "ar" ? "اتصل الآن" : "Call Now"}</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#B99A55] hover:bg-[#D8C49A] text-[#141414] py-2.5 px-3 text-xs font-semibold uppercase tracking-[0.14em] transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{locale === "ar" ? "واتساب" : "WhatsApp"}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
