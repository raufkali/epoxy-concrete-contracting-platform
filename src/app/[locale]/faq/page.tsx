import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FaqDirectoryClient } from "@/components/sections/FaqDirectoryClient";
import { getFaqs } from "@/lib/data/cms";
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
    path: "/faq",
    title: isAr ? "الأسئلة الشائعة" : "Frequently Asked Questions",
    description: isAr
      ? "إجابات على الأسئلة الشائعة حول تسوية الخرسانة بالليزر، المروحة الميكانيكية، الخرسانة المصقولة، وأنظمة الإيبوكسي في السعودية."
      : "Answers to common questions about laser-screed concrete leveling, power-troweled slabs, polished concrete, and epoxy flooring in Saudi Arabia.",
  });
}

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
