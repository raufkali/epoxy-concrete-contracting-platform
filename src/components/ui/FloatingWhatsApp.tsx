"use client";

import { useLocale } from "next-intl";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import type { Locale } from "@/lib/data/types";

export function FloatingWhatsApp({
  whatsapp = "+966538826426",
}: {
  whatsapp?: string;
}) {
  const locale = useLocale() as Locale;
  const cleanNumber = whatsapp.replace(/[^0-9]/g, "") || "966538826426";
  const greeting =
    locale === "ar"
      ? "مرحباً، أود الاستفسار عن خدمات الإيبوكسي والخرسانة المصقولة."
      : "Hello, I would like to inquire about your epoxy and concrete flooring services.";

  const href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(greeting)}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noreferrer"
      initial={{ opacity: 0, scale: 0.85, y: 16 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      aria-label={locale === "ar" ? "تواصل عبر واتساب" : "Chat on WhatsApp"}
      className="fixed bottom-6 end-6 z-40 group flex items-center gap-3 bg-[#141414] text-[#F8F6F1] border border-[#B99A55]/70 hover:border-[#B99A55] hover:bg-[#B99A55] hover:text-[#141414] px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.28)] transition-all duration-400"
    >
      <span className="relative flex h-5 w-5 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B99A55] opacity-40 group-hover:opacity-0" />
        <MessageCircle className="relative h-5 w-5 text-[#B99A55] group-hover:text-[#141414] transition-colors" />
      </span>
      <span className="hidden sm:inline-block text-[11px] font-semibold uppercase tracking-[0.18em]">
        {locale === "ar" ? "واتساب" : "WhatsApp"}
      </span>
    </motion.a>
  );
}
