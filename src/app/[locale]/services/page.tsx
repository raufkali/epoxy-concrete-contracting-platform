import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { getServices } from "@/lib/data/cms";
import type { Locale } from "@/lib/data/types";
import { buildPageMetadata } from "@/lib/seo";

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";
  return buildPageMetadata({
    locale,
    path: "/services",
    title: isAr ? "خدماتنا" : "Our Services",
    description: isAr
      ? "خدمات تشطيب الأرضيات الخرسانية، تسوية الليزر، المروحة الميكانيكية، الخرسانة المصقولة، وأرضيات الإيبوكسي للمشاريع الصناعية والتجارية والسكنية في السعودية."
      : "Specialized concrete floor finishing, laser-screed leveling, power-troweling, polished concrete, and industrial epoxy flooring services across Saudi Arabia.",
  });
}

export default async function ServicesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("services");
  const services = await getServices();

  return (
    <div className="bg-[var(--bg-primary)] pt-36 pb-section-lg">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <SectionHeading
          number={t("sectionNumber")}
          label={t("label")}
          title={t("heading")}
          subtitle={t("subheading")}
          outlinedText={loc === "ar" ? "أنظمة" : "SYSTEMS"}
        />

        <div className="mt-20 space-y-24">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <article
                key={service.id}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center border-t border-[var(--border-subtle)] pt-14"
              >
                <div
                  className={`lg:col-span-6 ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Link href={`/services/${service.slug}`} className="block">
                    <ImageReveal
                      src={service.heroImage}
                      alt={service.title[loc]}
                      aspectClassName="aspect-[16/10]"
                      cutCorner
                    />
                  </Link>
                </div>

                <div
                  className={`lg:col-span-6 space-y-6 ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span className="font-tech text-xs text-[#B99A55]">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="h-px w-8 bg-[#B99A55]/50" />
                  </div>
                  <h2 className="font-editorial text-3xl sm:text-4xl text-[var(--text-primary)]">
                    <Link
                      href={`/services/${service.slug}`}
                      className="hover:text-[#B99A55] transition-colors"
                    >
                      {service.title[loc]}
                    </Link>
                  </h2>
                  <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                    {service.overview[loc]}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {service.finishes[loc].map((finish) => (
                      <span
                        key={finish}
                        className="border border-[var(--border-subtle)] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[var(--text-muted)]"
                      >
                        {finish}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.2em] text-[#B99A55] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <span>{t("exploreService")}</span>
                      <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
