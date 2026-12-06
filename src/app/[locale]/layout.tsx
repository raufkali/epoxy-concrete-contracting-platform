import type { Metadata } from "next";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";
import {
  getFooterConfig,
  getNavigation,
  getServices,
  getSiteSettings,
} from "@/lib/data/cms";
import type { Locale } from "@/lib/data/types";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const loc = (locale === "ar" ? "ar" : "en") as Locale;
  const settings = await getSiteSettings();
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return {
    title: {
      default: `${settings.companyName[loc]} — ${settings.tagline[loc]}`,
      template: `%s | ${settings.companyName[loc]}`,
    },
    description:
      loc === "ar"
        ? "حلول إيبوكسي معماري وخرسانة مصقولة بدقة هندسية للمشاريع السكنية والتجارية والمعارض الفاخرة."
        : "Precision-crafted architectural epoxy flooring and mechanically honed concrete for luxury residential, gallery, and commercial spaces.",
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `/${loc}`,
      languages: {
        en: "/en",
        ar: "/ar",
      },
    },
    openGraph: {
      type: "website",
      locale: loc === "ar" ? "ar_AE" : "en_US",
      siteName: settings.companyName[loc],
      images: ["/images/hero-architectural.jpg"],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "ar")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const [settings, navigation, footer, services] = await Promise.all([
    getSiteSettings(),
    getNavigation(),
    getFooterConfig(),
    getServices(),
  ]);

  const loc = locale as Locale;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: settings.companyName[loc],
    description: settings.tagline[loc],
    email: settings.email,
    telephone: settings.phone,
    url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  };

  return (
    <html
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600&family=Manrope:wght@400;500;600&family=Noto+Kufi+Arabic:wght@400;500;600&family=Space+Grotesk:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider defaultTheme={settings.defaultTheme}>
            <LenisProvider>
              <Navbar items={navigation} settings={settings} />
              <main className="flex-1">{children}</main>
              <Footer config={footer} settings={settings} services={services} />
              <FloatingWhatsApp whatsapp={settings.whatsapp} />
            </LenisProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
