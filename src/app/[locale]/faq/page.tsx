import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqDirectoryClient } from "@/components/sections/FaqDirectoryClient";
import { getFaqs } from "@/lib/data/cms";

export const revalidate = 60;

export default async function FaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("faq");
  const faqs = await getFaqs();

  return (
    <div className="bg-[var(--bg-primary)] pt-36 pb-section-lg">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 space-y-14">
        <SectionHeading
          number={t("sectionNumber")}
          label={t("label")}
          title={t("heading")}
          subtitle={t("subheading")}
        />
        <FaqDirectoryClient faqs={faqs} />
      </div>
    </div>
  );
}
