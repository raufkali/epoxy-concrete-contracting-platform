import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ArrowUpRight, Check } from "lucide-react";
import { ArchitecturalButton } from "@/components/ui/Button";
import {
  getFaqs,
  getProjects,
  getServiceBySlug,
  getServices,
} from "@/lib/data/cms";
import type { Locale } from "@/lib/data/types";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const loc = (locale === "ar" ? "ar" : "en") as Locale;
  const service = await getServiceBySlug(slug);
  if (!service) return {};

  return buildPageMetadata({
    locale: loc,
    path: `/services/${slug}`,
    title: service.seo?.title[loc] || service.title[loc],
    description:
      service.seo?.description[loc] || service.shortDescription[loc],
    image: service.heroImage || undefined,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("services");

  const [service, projects, faqs] = await Promise.all([
    getServiceBySlug(slug),
    getProjects(),
    getFaqs(),
  ]);

  if (!service) notFound();

  const relatedProjects = projects
    .filter((p) => p.servicesProvided.includes(service.slug))
    .slice(0, 2);

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* Service Hero */}
      <section className="relative min-h-[65vh] bg-[#141414] text-[#F8F6F1] flex items-end pt-36 pb-20 overflow-hidden">
        <Image
          src={service.heroImage}
          alt={service.title[loc]}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <span className="text-[11px] uppercase tracking-[0.26em] text-[#D8C49A] block mb-4">
            {t("label")}
          </span>
          <h1 className="font-editorial display-hero max-w-4xl">
            {service.title[loc]}
          </h1>
          <p className="mt-5 max-w-2xl text-base text-[#F8F6F1]/80 leading-relaxed">
            {service.shortDescription[loc]}
          </p>
        </div>
      </section>

      {/* Overview & Specs */}
      <section className="py-section-lg">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-14">
          <div className="lg:col-span-7 space-y-12">
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-4">
                {t("overview")}
              </h2>
              <p className="text-lg leading-relaxed text-[var(--text-primary)]">
                {service.overview[loc]}
              </p>
            </div>

            <div>
              <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-4">
                {t("materials")}
              </h2>
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                {service.materialsAndTechniques[loc]}
              </p>
            </div>

            {/* Installation Process */}
            <div>
              <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-6">
                {t("process")}
              </h2>
              <div className="space-y-6 border-t border-[var(--border-subtle)] pt-6">
                {service.installationProcess.map((step) => (
                  <div
                    key={step.step}
                    className="flex items-start gap-6 border-b border-[var(--border-subtle)] pb-6"
                  >
                    <span className="font-tech text-xs text-[#B99A55] pt-1">
                      {step.step}
                    </span>
                    <div>
                      <h3 className="font-editorial text-2xl text-[var(--text-primary)]">
                        {step.title[loc]}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-secondary)]">
                        {step.description[loc]}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-4">
                {t("maintenance")}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {service.maintenanceInfo[loc]}
              </p>
            </div>
          </div>

          {/* Right Specification Sidebar */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-8 space-y-8">
              <div>
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#B99A55] mb-4">
                  {t("benefits")}
                </h3>
                <ul className="space-y-3 text-sm text-[var(--text-secondary)]">
                  {service.benefits[loc].map((b) => (
                    <li key={b} className="flex items-start gap-3">
                      <Check className="h-4 w-4 text-[#B99A55] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-6">
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#B99A55] mb-4">
                  {t("applications")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.applications[loc].map((app) => (
                    <span
                      key={app}
                      className="border border-[var(--border-subtle)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[var(--border-subtle)] pt-6">
                <h3 className="text-[11px] uppercase tracking-[0.22em] text-[#B99A55] mb-4">
                  {t("finishes")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {service.finishes[loc].map((fin) => (
                    <span
                      key={fin}
                      className="bg-[#B99A55]/15 border border-[#B99A55]/40 px-3 py-1.5 text-xs text-[var(--text-primary)]"
                    >
                      {fin}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2">
                <ArchitecturalButton
                  href="/contact"
                  variant="primary"
                  className="w-full"
                >
                  {t("requestQuote")}
                </ArchitecturalButton>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 mt-24 pt-16 border-t border-[var(--border-subtle)]">
            <h2 className="font-editorial text-3xl text-[var(--text-primary)] mb-10">
              {t("relatedProjects")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {relatedProjects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/projects/${proj.slug}`}
                  className="group block"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#141414]">
                    <Image
                      src={proj.heroImage}
                      alt={proj.title[loc]}
                      fill
                      sizes="50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-editorial text-2xl text-[var(--text-primary)] group-hover:text-[#B99A55] transition-colors">
                      {proj.title[loc]}
                    </h3>
                    <ArrowUpRight className="h-4 w-4 text-[#B99A55] rtl:-scale-x-100" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Relevant FAQs */}
        {faqs.length > 0 && (
          <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 mt-20 pt-14 border-t border-[var(--border-subtle)]">
            <h2 className="font-editorial text-3xl text-[var(--text-primary)] mb-8">
              {t("relatedFaqs")}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {faqs.slice(0, 4).map((faq) => (
                <div
                  key={faq.id}
                  className="border border-[var(--border-subtle)] p-6 space-y-2"
                >
                  <h3 className="font-editorial text-xl text-[var(--text-primary)]">
                    {faq.question[loc]}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {faq.answer[loc]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
