import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ArrowUpRight } from "lucide-react";
import { ArchitecturalButton } from "@/components/ui/Button";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { ImageReveal } from "@/components/ui/ImageReveal";
import {
  getProjectBySlug,
  getProjects,
  getServices,
} from "@/lib/data/cms";
import type { Locale } from "@/lib/data/types";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = (locale === "ar" ? "ar" : "en") as Locale;
  const project = await getProjectBySlug(slug);
  if (!project) return {};

  return buildPageMetadata({
    locale: loc,
    path: `/projects/${slug}`,
    title: project.seo?.title[loc] || project.title[loc],
    description:
      project.seo?.description[loc] || project.shortDescription[loc],
    image: project.heroImage || undefined,
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("projects");

  const [project, allProjects, services] = await Promise.all([
    getProjectBySlug(slug),
    getProjects(),
    getServices(),
  ]);

  if (!project) notFound();

  const providedServices = services.filter((s) =>
    project.servicesProvided.includes(s.slug)
  );
  const related = allProjects
    .filter((p) => p.slug !== project.slug)
    .slice(0, 2);

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* Full-Width Project Hero */}
      <section className="relative min-h-[75vh] bg-[#141414] text-[#F8F6F1] flex items-end pt-36 pb-20 overflow-hidden">
        <Image
          src={project.heroImage}
          alt={project.title[loc]}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-65"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/40 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#D8C49A] mb-4">
            <span>{project.categoryName[loc]}</span>
            <span className="h-px w-6 bg-[#B99A55]/60" />
            <span>{project.location[loc]}</span>
          </div>
          <h1 className="font-editorial display-hero max-w-4xl">
            {project.title[loc]}
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#F8F6F1]/80 leading-relaxed">
            {project.shortDescription[loc]}
          </p>
        </div>
      </section>

      {/* Metadata Bar */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 py-8 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B99A55] mb-1">
              {t("location")}
            </span>
            <span className="text-sm text-[var(--text-primary)]">
              {project.location[loc]}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B99A55] mb-1">
              {t("category")}
            </span>
            <span className="text-sm text-[var(--text-primary)]">
              {project.categoryName[loc]}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B99A55] mb-1">
              {t("completed")}
            </span>
            <span className="font-tech text-sm text-[var(--text-primary)]">
              {project.completionDate}
            </span>
          </div>
          <div>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-[#B99A55] mb-1">
              {t("area")}
            </span>
            <span className="font-tech text-sm text-[var(--text-primary)]">
              {project.areaCovered[loc]}
            </span>
          </div>
        </div>
      </section>

      {/* Narrative: Overview, Challenge, Solution, Results */}
      <section className="py-section-lg">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h2 className="font-editorial text-3xl text-[var(--text-primary)] mb-4">
                  {project.overview[loc]}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-[var(--border-subtle)]">
                <div className="space-y-2">
                  <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#B99A55]">
                    {t("challenge")}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.challenge[loc]}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#B99A55]">
                    {t("solution")}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.solution[loc]}
                  </p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#B99A55]">
                    {t("results")}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                    {project.results[loc]}
                  </p>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-5 bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-8 space-y-6 self-start">
              <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#B99A55]">
                {t("servicesProvided")}
              </h3>
              <ul className="space-y-3">
                {providedServices.map((svc) => (
                  <li key={svc.id}>
                    <Link
                      href={`/services/${svc.slug}`}
                      className="flex items-center justify-between py-2 border-b border-[var(--border-subtle)] text-sm text-[var(--text-primary)] hover:text-[#B99A55] transition-colors"
                    >
                      <span>{svc.title[loc]}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                    </Link>
                  </li>
                ))}
              </ul>
              <ArchitecturalButton
                href="/contact"
                variant="primary"
                className="w-full"
              >
                {t("inquireProject")}
              </ArchitecturalButton>
            </aside>
          </div>

          {/* Before & After Comparison */}
          {project.beforeImage && project.afterImage && (
            <div className="space-y-6">
              <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55]">
                {t("beforeAfter")}
              </h2>
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
                beforeLabel={t("before")}
                afterLabel={t("after")}
                alt={project.title[loc]}
              />
            </div>
          )}

          {/* Cinematic Gallery */}
          {project.gallery.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {project.gallery.map((item, idx) => (
                <ImageReveal
                  key={idx}
                  src={item.url}
                  alt={item.alt[loc]}
                  aspectClassName="aspect-[16/10]"
                />
              ))}
            </div>
          )}

          {/* Related Projects */}
          {related.length > 0 && (
            <div className="pt-16 border-t border-[var(--border-subtle)]">
              <h2 className="font-editorial text-3xl text-[var(--text-primary)] mb-10">
                {t("relatedProjects")}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/projects/${rel.slug}`}
                    className="group block"
                  >
                    <ImageReveal
                      src={rel.heroImage}
                      alt={rel.title[loc]}
                      aspectClassName="aspect-[16/10]"
                    />
                    <div className="mt-4 flex items-center justify-between">
                      <h3 className="font-editorial text-2xl text-[var(--text-primary)] group-hover:text-[#B99A55] transition-colors">
                        {rel.title[loc]}
                      </h3>
                      <ArrowUpRight className="h-4 w-4 text-[#B99A55] rtl:-scale-x-100" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
