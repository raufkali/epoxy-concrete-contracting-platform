"use client";

import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArchitecturalButton } from "@/components/ui/Button";
import type { FaqItem, Locale } from "@/lib/data/types";

export function FaqSection({
  faqs,
  showViewAll = true,
}: {
  faqs: FaqItem[];
  showViewAll?: boolean;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("faq");
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);
  const itemRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  useEffect(() => {
    if (typeof window === "undefined") return;
    let settleTimer: ReturnType<typeof setTimeout> | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("data-faq-id");
            if (id) {
              if (settleTimer) clearTimeout(settleTimer);
              settleTimer = setTimeout(() => {
                setOpenId(id);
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

    itemRefs.current.forEach((el) => observer.observe(el));
    return () => {
      if (settleTimer) clearTimeout(settleTimer);
      observer.disconnect();
    };
  }, [faqs]);

  return (
    <section className="relative bg-[var(--bg-primary)] py-section-lg">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <SectionHeading
              number={t("sectionNumber")}
              label={t("label")}
              title={t("heading")}
              subtitle={t("subheading")}
            />
            {showViewAll && (
              <ArchitecturalButton href="/faq" variant="outline">
                {t("viewAll")}
              </ArchitecturalButton>
            )}
          </div>

          <div className="lg:col-span-7 border-t border-[var(--border-subtle)]">
            {faqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <div
                  key={faq.id}
                  data-faq-id={faq.id}
                  ref={(el) => {
                    if (el) itemRefs.current.set(faq.id, el);
                    else itemRefs.current.delete(faq.id);
                  }}
                  className="border-b border-[var(--border-subtle)]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-6 flex items-start justify-between gap-6 text-start group"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-tech text-xs text-[#B99A55] shrink-0">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="font-editorial text-xl sm:text-2xl text-[var(--text-primary)] group-hover:text-[#B99A55] transition-colors">
                        {faq.question[locale]}
                      </span>
                    </div>
                    <span className="mt-1 shrink-0 text-[#B99A55]">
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
                        transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 ps-9 sm:ps-10 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                          {faq.answer[locale]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
