import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectsArchiveClient } from "@/components/sections/ProjectsArchiveClient";
import { getProjectCategories, getProjects } from "@/lib/data/cms";
import type { Locale } from "@/lib/data/types";

export const revalidate = 60;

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
