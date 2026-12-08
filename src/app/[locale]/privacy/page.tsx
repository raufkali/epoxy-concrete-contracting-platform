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
    path: "/privacy",
    title: isAr ? "سياسة الخصوصية" : "Privacy Policy",
    description: isAr
      ? "سياسة الخصوصية وحماية البيانات لموقع بلال لتشطيب الأرضيات."
      : "Privacy policy and data protection practices for Bilal Floors Finishing.",
  });
}

export default async function PrivacyPage({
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
          {t("privacyTitle")}
        </h1>
        <div className="space-y-5 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
          <p>
            {loc === "ar"
              ? "نلتزم بحماية خصوصية بياناتك الشخصية ومعلومات مشاريعك المقدمة عبر نموذج التواصل."
              : "We are committed to protecting the privacy of your personal details and project specifications submitted through our studio inquiry forms."}
          </p>
          <p>
            {loc === "ar"
              ? "تُستخدم البيانات المقدمة حصراً لإعداد عروض الأسعار الفنية والتواصل معك بشأن مشروعك، ولا تتم مشاركتها مع أي أطراف ثالثة لأغراض تسويقية."
              : "Submitted contact information is used solely to prepare technical quotations and communicate regarding your project. We never sell or share client data with third-party marketers."}
          </p>
        </div>
      </div>
    </div>
  );
}
