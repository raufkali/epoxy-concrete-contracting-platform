import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock } from "lucide-react";
import { ContactSection } from "@/components/sections/ContactSection";
import { getServices, getSiteSettings } from "@/lib/data/cms";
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
    path: "/contact",
    title: isAr ? "اتصل بنا" : "Contact & Site Inspection",
    description: isAr
      ? "تواصل مع بلال لتشطيب الأرضيات لحجز معاينة موقع أو طلب عرض سعر لتشطيب الأرضيات الخرسانية والإيبوكسي في المملكة العربية السعودية."
      : "Contact Bilal Floors Finishing to schedule a site inspection or request a quotation for concrete floor finishing and epoxy flooring in Saudi Arabia.",
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const loc = locale as Locale;
  const t = await getTranslations("contact");

  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getServices(),
  ]);

  return (
    <div className="pt-20 bg-[#141414]">
      <ContactSection settings={settings} services={services} variant="page" />

      <section className="bg-[#1C1C1C] text-[#F8F6F1] border-t border-white/10 py-14">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <Clock className="h-4 w-4 text-[#B99A55]" />
            <div>
              <span className="block text-[10px] uppercase tracking-[0.22em] text-[#8E8B84]">
                {t("hours")}
              </span>
              <p className="text-sm text-[#F8F6F1]/90">
                {settings.businessHours[loc]}
              </p>
            </div>
          </div>

          {settings.mapEmbedUrl && (
            <a
              href={settings.mapEmbedUrl}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.2em] text-[#B99A55] hover:underline"
            >
              {loc === "ar" ? "عرض الموقع على الخريطة" : "Open Studio Location"}
            </a>
          )}
        </div>
      </section>
    </div>
  );
}
