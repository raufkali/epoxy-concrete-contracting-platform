import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/lib/data/types";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isAr = locale === "ar";
  return buildPageMetadata({
    locale,
    path: "/terms",
    title: isAr ? "الشروط والأحكام" : "Terms of Service",
    description: isAr
      ? "الشروط والأحكام الخاصة باستخدام موقع وخدمات بلال لتشطيب الأرضيات."
      : "Terms of service and conditions for Bilal Floors Finishing.",
  });
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("legal");

  return (
    <div className="bg-[var(--bg-primary)] pt-36 pb-section-lg">
      <div className="mx-auto max-w-3xl px-6 sm:px-10 space-y-8">
        <h1 className="font-editorial display-section text-[var(--text-primary)]">
          {t("termsTitle")}
        </h1>
        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          <p>
            {loc === "ar"
              ? "تخضع جميع المواصفات الفنية وعروض الأسعار للمعاينة الميدانية وفحص البلاطة الخرسانية قبل بدء التنفيذ."
              : "All technical specifications and quotations are subject to on-site slab inspection, moisture testing, and written contract approval prior to execution."}
          </p>
          <p>
            {loc === "ar"
              ? "جميع الصور والتصاميم والمحتوى المنشور في هذا الموقع محمي بحقوق الملكية الفكرية."
              : "All architectural photography, system specifications, and editorial content published on this website are protected by intellectual property laws."}
          </p>
        </div>
      </div>
    </div>
  );
}
