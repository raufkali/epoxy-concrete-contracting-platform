"use client";

import { useMemo, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, Search } from "lucide-react";
import type { FaqItem, Locale } from "@/lib/data/types";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<FaqItem["category"] | "all"> = [
  "all",
  "durability",
  "installation",
  "maintenance",
  "pricing",
  "general",
];

export function FaqDirectoryClient({ faqs }: { faqs: FaqItem[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("faq");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");
  const [openId, setOpenId] = useState<string | null>(faqs[0]?.id ?? null);

  const filtered = useMemo(() => {
    return faqs.filter((f) => {
      const matchCat = category === "all" || f.category === category;
      const q = search.trim().toLowerCase();
      const matchSearch =
        !q ||
        f.question[locale].toLowerCase().includes(q) ||
        f.answer[locale].toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [faqs, category, search, locale]);

  return (
    <div className="space-y-12">
      {/* Search + Category Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-y border-[var(--border-subtle)] py-6">
        <div className="relative max-w-md w-full">
          <Search className="h-4 w-4 text-[#B99A55] absolute top-1/2 -translate-y-1/2 start-3" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t("searchPlaceholder")}
            className="w-full bg-transparent border border-[var(--border-subtle)] focus:border-[#B99A55] ps-10 pe-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={cn(
                "px-3.5 py-2 text-[11px] uppercase tracking-[0.18em] transition-colors",
                category === cat
                  ? "bg-[#B99A55] text-[#141414] font-medium"
                  : "border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#B99A55]"
              )}
            >
              {cat === "all" ? t("allCategories") : t(`categories.${cat}`)}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion */}
      <div className="border-t border-[var(--border-subtle)]">
        {filtered.map((faq, idx) => {
          const isOpen = openId === faq.id;
          return (
            <div key={faq.id} className="border-b border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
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
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <p className="pb-6 ps-9 sm:ps-10 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-3xl">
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
  );
}
