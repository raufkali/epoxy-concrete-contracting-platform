import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsArchiveClient } from "@/components/sections/ProjectsArchiveClient";
import { getProjectCategories, getProjects } from "@/lib/data/cms";
import type { Locale } from "@/lib/data/types";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";
  return buildPageMetadata({
    locale,
    path: "/projects",
    title: isAr ? "المشاريع" : "Projects Portfolio",
    description: isAr
      ? "استكشف مشاريع بلال لتشطيب الأرضيات الخرسانية والإيبوكسي للمستودعات، الفلل، المعارض، والمباني التجارية في الرياض وجدة والدمام."
      : "Explore completed concrete floor finishing, polished concrete, and epoxy flooring projects for warehouses, villas, and commercial spaces in Saudi Arabia.",
  });
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("projects");

  const [projects, categories] = await Promise.all([
    getProjects(),
    getProjectCategories(),
  ]);

  return (
    <div className="bg-[var(--bg-primary)] pt-36 pb-section-lg">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 space-y-14">
        <SectionHeading
          number={t("sectionNumber")}
          label={t("label")}
          title={t("heading")}
          subtitle={t("subheading")}
          outlinedText={loc === "ar" ? "معرض" : "ARCHIVE"}
        />

        <ProjectsArchiveClient projects={projects} categories={categories} />
      </div>
    </div>
  );
}
