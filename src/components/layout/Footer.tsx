"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import type {
  FooterConfig,
  Locale,
  ServiceItem,
  SiteSettings,
} from "@/lib/data/types";

interface FooterProps {
  config: FooterConfig;
  settings: SiteSettings;
  services: ServiceItem[];
}

export function Footer({ config, settings, services }: FooterProps) {
  const t = useTranslations("footer");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const switchLocale = () => {
    router.replace(pathname, { locale: locale === "en" ? "ar" : "en" });
  };

  return (
    <footer className="relative bg-[#141414] text-[#F8F6F1] overflow-hidden border-t border-[#B99A55]/25">
      {/* Subtle architectural grid lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(185,154,85,0.25) 1px, transparent 1px)",
          backgroundSize: "25% 100%",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16 pt-20 pb-12">
        {/* Top Row: Closing Statement + Back to Top */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-16 border-b border-white/10">
          <div className="max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.26em] text-[#B99A55] block mb-4">
              {settings.companyName[locale]}
            </span>
            <p className="font-editorial text-2xl sm:text-3xl lg:text-4xl leading-snug text-[#F8F6F1]/90">
              {config.closingStatement[locale]}
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group self-start lg:self-end inline-flex items-center gap-3 border border-[#B99A55]/40 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-[#D8C49A] hover:bg-[#B99A55] hover:text-[#141414] transition-all duration-400"
          >
            <span>{t("backToTop")}</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Middle Grid: Navigation, Services, Contact & Socials */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 py-16 border-b border-white/10">
          <div>
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-6">
              {t("navigation")}
            </h3>
            <ul className="space-y-3 text-sm text-[#F8F6F1]/75">
              {config.quickLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="hover:text-[#B99A55] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span>{item.label[locale]}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/faq"
                  className="hover:text-[#B99A55] transition-colors"
                >
                  {locale === "ar" ? "الأسئلة الشائعة" : "FAQ"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-6">
              {t("services")}
            </h3>
            <ul className="space-y-3 text-sm text-[#F8F6F1]/75">
              {services.slice(0, 6).map((svc) => (
                <li key={svc.id}>
                  <Link
                    href={`/services/${svc.slug}`}
                    className="hover:text-[#B99A55] transition-colors"
                  >
                    {svc.title[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-6">
              {t("connect")}
            </h3>
            <div className="space-y-3 text-sm text-[#F8F6F1]/75">
              <p className="leading-relaxed">{settings.address[locale]}</p>
              <p>
                <a
                  href={`tel:${settings.phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#B99A55] transition-colors font-tech"
                  dir="ltr"
                >
                  {settings.phone}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${settings.email}`}
                  className="hover:text-[#B99A55] transition-colors"
                >
                  {settings.email}
                </a>
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.24em] text-[#B99A55] mb-6">
                Social & Language
              </h3>
              <div className="flex flex-wrap gap-3">
                {settings.socials.instagram && (
                  <a
                    href={settings.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-xs hover:border-[#B99A55] hover:text-[#B99A55] transition-colors"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {settings.socials.linkedin && (
                  <a
                    href={settings.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-xs hover:border-[#B99A55] hover:text-[#B99A55] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
                {settings.socials.behance && (
                  <a
                    href={settings.socials.behance}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 border border-white/15 px-3 py-1.5 text-xs hover:border-[#B99A55] hover:text-[#B99A55] transition-colors"
                  >
                    <span>Behance</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={switchLocale}
              className="self-start border border-[#B99A55]/40 px-4 py-2 text-xs tracking-[0.16em] uppercase text-[#D8C49A] hover:bg-[#B99A55] hover:text-[#141414] transition-colors"
            >
              {locale === "en" ? "التحويل إلى العربية" : "Switch to English"}
            </button>
          </div>
        </div>

        {/* Oversized Brand Wordmark */}
        <div className="py-10 overflow-hidden">
          <div className="font-editorial text-[14vw] lg:text-[10.5rem] leading-[0.85] tracking-[-0.03em] text-center uppercase select-none text-[#F8F6F1]/[0.06]">
            {config.wordmark}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/10 text-xs text-[#777570]">
          <p>
            © {new Date().getFullYear()} {config.copyrightText[locale]}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#B99A55] transition-colors">
              {t("privacy")}
            </Link>
            <Link href="/terms" className="hover:text-[#B99A55] transition-colors">
              {t("terms")}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
