"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { ArchitecturalButton } from "@/components/ui/Button";
import type { Locale, ProjectItem } from "@/lib/data/types";

export function SelectedWorkSection({
  projects,
}: {
  projects: ProjectItem[];
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("projects");

  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const lead = featured[0];
  const secondary = featured.slice(1);

  return (
    <section className="relative bg-[var(--bg-warm)] concrete-grain py-section-lg overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 lg:mb-24">
          <SectionHeading
            number={t("sectionNumber")}
            label={t("label")}
            title={t("heading")}
            subtitle={t("subheading")}
            outlinedText={locale === "ar" ? "أعمال" : "WORKS"}
          />
          <ArchitecturalButton href="/projects" variant="outline">
            {t("viewAll")}
          </ArchitecturalButton>
        </div>

        {/* Lead Full-Width Featured Commission */}
        {lead && (
          <motion.article
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="group mb-20 lg:mb-28"
          >
            <Link href={`/projects/${lead.slug}`} className="block">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                <div className="lg:col-span-8">
                  <ImageReveal
                    src={lead.heroImage}
                    alt={lead.title[locale]}
                    aspectClassName="aspect-[16/10]"
                    cutCorner
                    sizes="(max-width: 1024px) 100vw, 66vw"
                  />
                </div>
                <div className="lg:col-span-4 pb-2 space-y-4">
                  <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#B99A55]">
                    <span className="font-tech">01</span>
                    <span className="h-px w-6 bg-[#B99A55]/60" />
                    <span>{lead.categoryName[locale]}</span>
                  </div>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)] group-hover:text-[#B99A55] transition-colors duration-300">
                    {lead.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {lead.shortDescription[locale]}
                  </p>
                  <div className="pt-3 flex items-center justify-between border-t border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                    <span>{lead.location[locale]}</span>
                    <span className="inline-flex items-center gap-1.5 text-[#B99A55] uppercase tracking-[0.16em]">
                      <span>{lead.areaCovered[locale]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </motion.article>
        )}

        {/* Asymmetrical Staggered Secondary Commissions */}
        {secondary.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-14 items-start">
            {secondary.map((project, idx) => {
              const isOffset = idx % 2 === 1;
              const colSpan =
                idx === 0
                  ? "md:col-span-7"
                  : idx === 1
                  ? "md:col-span-5 md:mt-20"
                  : "md:col-span-6";
              const aspect =
                idx === 0
                  ? "aspect-[16/11]"
                  : idx === 1
                  ? "aspect-[4/5]"
                  : "aspect-[4/3]";

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{
                    duration: 0.8,
                    delay: idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`group ${colSpan} ${isOffset ? "" : ""}`}
                >
                  <Link href={`/projects/${project.slug}`} className="block">
                    <ImageReveal
                      src={project.heroImage}
                      alt={project.title[locale]}
                      aspectClassName={aspect}
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="mt-5 space-y-2.5">
                      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#B99A55]">
                        <span className="flex items-center gap-2.5">
                          <span className="font-tech">
                            0{idx + 2}
                          </span>
                          <span className="h-px w-4 bg-[#B99A55]/60" />
                          <span>{project.categoryName[locale]}</span>
                        </span>
                        <span className="text-[var(--text-muted)]">
                          {project.location[locale]}
                        </span>
                      </div>
                      <h3 className="font-editorial text-2xl sm:text-3xl text-[var(--text-primary)] group-hover:text-[#B99A55] transition-colors duration-300 flex items-center justify-between gap-4">
                        <span>{project.title[locale]}</span>
                        <ArrowUpRight className="h-4 w-4 shrink-0 text-[#B99A55] opacity-0 group-hover:opacity-100 transition-opacity rtl:-scale-x-100" />
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-lg">
                        {project.shortDescription[locale]}
                      </p>
                    </div>
                  </Link>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
