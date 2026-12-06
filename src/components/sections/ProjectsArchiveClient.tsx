"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ImageReveal } from "@/components/ui/ImageReveal";
import type { Locale, ProjectCategory, ProjectItem } from "@/lib/data/types";
import { cn } from "@/lib/utils";

export function ProjectsArchiveClient({
  projects,
  categories,
}: {
  projects: ProjectItem[];
  categories: ProjectCategory[];
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("projects");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const filtered =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.categorySlug === selectedCategory);

  return (
    <div className="space-y-14">
      {/* Category Filter */}
      <div className="flex flex-wrap items-center gap-3 border-y border-[var(--border-subtle)] py-5">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={cn(
            "px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors",
            selectedCategory === "all"
              ? "bg-[#B99A55] text-[#141414] font-medium"
              : "border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#B99A55]"
          )}
        >
          {t("allCategories")}
        </button>

        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelectedCategory(cat.slug)}
            className={cn(
              "px-4 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors",
              selectedCategory === cat.slug
                ? "bg-[#B99A55] text-[#141414] font-medium"
                : "border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[#B99A55]"
            )}
          >
            {cat.name[locale]}
          </button>
        ))}
      </div>

      {/* Asymmetrical Editorial Gallery */}
      <motion.div
        layout
        className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project, idx) => {
            const isWide = idx % 3 === 0;
            const colClass = isWide ? "md:col-span-7" : "md:col-span-5";
            const aspectClass = isWide ? "aspect-[16/10]" : "aspect-[4/5]";

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className={`group ${colClass}`}
              >
                <Link href={`/projects/${project.slug}`} className="block">
                  <ImageReveal
                    src={project.heroImage}
                    alt={project.title[locale]}
                    aspectClassName={aspectClass}
                    cutCorner={isWide}
                  />
                  <div className="mt-5 space-y-2">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#B99A55]">
                      <span>{project.categoryName[locale]}</span>
                      <span className="text-[var(--text-muted)]">
                        {project.location[locale]}
                      </span>
                    </div>
                    <h2 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)] group-hover:text-[#B99A55] transition-colors flex items-center justify-between gap-4">
                      <span>{project.title[locale]}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B99A55] rtl:-scale-x-100" />
                    </h2>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {project.shortDescription[locale]}
                    </p>
                  </div>
                </Link>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
