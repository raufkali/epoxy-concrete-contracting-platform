import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageReveal } from "@/components/ui/ImageReveal";
import { ArchitecturalButton } from "@/components/ui/Button";
import { GoldHairline } from "@/components/ui/ArchitecturalLines";
import { getAboutContent, getCompanyStats } from "@/lib/data/cms";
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
    path: "/about",
    title: isAr ? "من نحن" : "About Us",
    description: isAr
      ? "تعرف على خبرة بلال لتشطيب الأرضيات في تسوية الخرسانة بالليزر، المروحة الميكانيكية، الخرسانة المصقولة، وأنظمة الإيبوكسي في المملكة العربية السعودية."
      : "Learn about Bilal Floors Finishing and our expertise in laser-screed concrete leveling, power-troweled slabs, polished concrete, and epoxy systems across Saudi Arabia.",
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("about");

  const [about, stats] = await Promise.all([
    getAboutContent(),
    getCompanyStats(),
  ]);

  return (
    <div className="bg-[var(--bg-primary)]">
      {/* Inner Hero */}
      <section className="relative min-h-[68vh] bg-[#141414] text-[#F8F6F1] flex items-end pt-36 pb-20 overflow-hidden">
        <Image
          src={about.heroImage}
          alt={about.heroTitle[loc]}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-[#141414]/45 to-transparent" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-4 mb-5">
            <span className="h-px w-8 bg-[#B99A55]" />
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#D8C49A]">
              {t("label")}
            </span>
          </div>
          <h1 className="font-editorial display-hero max-w-4xl">
            {about.heroTitle[loc]}
          </h1>
          <p className="mt-6 max-w-2xl text-base text-[#F8F6F1]/80 leading-relaxed">
            {about.heroSubtitle[loc]}
          </p>
        </div>
      </section>

      {/* History & Craftsmanship */}
      <section className="py-section-lg bg-[var(--bg-secondary)] concrete-grain">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              number="01"
              label={t("history")}
              title={about.historyTitle[loc]}
            />
            <p className="text-base leading-relaxed text-[var(--text-secondary)] max-w-xl">
              {about.historyBody[loc]}
            </p>
            <div className="pt-6 border-t border-[var(--border-subtle)] space-y-3">
              <span className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55]">
                {t("philosophy")}
              </span>
              <h3 className="font-editorial text-2xl text-[var(--text-primary)]">
                {about.philosophyTitle[loc]}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                {about.philosophyBody[loc]}
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <ImageReveal
              src={about.craftsmanshipImage}
              alt={about.historyTitle[loc]}
              aspectClassName="aspect-[4/3]"
              cutCorner
            />
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-section-md bg-[var(--bg-primary)]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-2 gap-12 border-y border-[var(--border-subtle)] py-16">
          <div className="space-y-4">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55]">
              {t("mission")}
            </span>
            <h2 className="font-editorial text-3xl text-[var(--text-primary)]">
              {about.missionTitle[loc]}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {about.missionBody[loc]}
            </p>
          </div>
          <div className="space-y-4 md:border-s md:border-[var(--border-subtle)] md:ps-12">
            <span className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55]">
              {t("vision")}
            </span>
            <h2 className="font-editorial text-3xl text-[var(--text-primary)]">
              {about.visionTitle[loc]}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
              {about.visionBody[loc]}
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-section-md bg-[var(--bg-warm)] concrete-grain">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <SectionHeading
            number="02"
            label={t("values")}
            title={loc === "ar" ? "معايير لا تقبل المساومة." : "Uncompromising Standards."}
          />
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-10">
            {about.values.map((val, idx) => (
              <div
                key={idx}
                className="bg-[var(--bg-primary)] border border-[var(--border-subtle)] p-8 space-y-4"
              >
                <span className="font-tech text-xs text-[#B99A55]">
                  0{idx + 1}
                </span>
                <h3 className="font-editorial text-2xl text-[var(--text-primary)]">
                  {val.title[loc]}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {val.description[loc]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Working Process */}
      <section className="py-section-lg bg-[var(--bg-primary)]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
          <SectionHeading
            number="03"
            label={t("process")}
            title={loc === "ar" ? "من التشخيص إلى التسليم." : "From Diagnostics to Handover."}
          />
          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {about.process.map((step) => (
              <div
                key={step.step}
                className="border-t border-[#B99A55]/50 pt-6 space-y-3"
              >
                <span className="font-tech text-xs tracking-[0.2em] text-[#B99A55]">
                  {step.step}
                </span>
                <h3 className="font-editorial text-2xl text-[var(--text-primary)]">
                  {step.title[loc]}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.description[loc]}
                </p>
              </div>
            ))}
          </div>

          {/* Stats Strip */}
          {stats.length > 0 && (
            <div className="mt-20">
              <GoldHairline className="mb-10" />
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                {stats.map((s) => (
                  <div key={s.id}>
                    <div className="font-tech text-3xl sm:text-4xl text-[var(--text-primary)]">
                      {s.value}{" "}
                      <span className="text-xs text-[#B99A55]">
                        {s.unit?.[loc]}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[var(--text-muted)]">
                      {s.label[loc]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-20 bg-[#141414] text-[#F8F6F1] p-10 sm:p-14 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <h2 className="font-editorial text-3xl sm:text-4xl max-w-xl">
              {t("ctaHeading")}
            </h2>
            <ArchitecturalButton href="/contact" variant="primary">
              {loc === "ar" ? "اطلب استشارة فنية" : "Request Consultation"}
            </ArchitecturalButton>
          </div>
        </div>
      </section>
    </div>
  );
}
