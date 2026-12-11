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
import { CompanyBannerPopup } from "@/components/ui/CompanyBannerPopup";
import {
  getFooterConfig,
  getNavigation,
  getServices,
  getSiteSettings,
} from "@/lib/data/cms";
import type { Locale } from "@/lib/data/types";
import { SITE_URL } from "@/lib/seo";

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
  const baseUrl = SITE_URL;

  const title = `${settings.companyName[loc]} — ${settings.tagline[loc]}`;
  const description =
    loc === "ar"
      ? "بلال لتشطيب الأرضيات — تشطيب الأرضيات الخرسانية السعودية، تسوية الخرسانة بالليزر، المروحة الميكانيكية، الخرسانة المصقولة، وأرضيات الإيبوكسي للمستودعات والفلل والمعارض في الرياض وجدة والدمام."
      : "Bilal Floors Finishing — Saudia Concrete floor finishing specialists. Precision laser-screed concrete leveling, power-troweled slabs, polished concrete, and industrial epoxy flooring across Riyadh, Jeddah, Dammam, and Saudi Arabia.";

  return {
    title: {
      default: title,
      template: `%s | ${settings.companyName[loc]}`,
    },
    description,
    keywords:
      loc === "ar"
        ? [
            "بلال لتشطيب الأرضيات",
            "تشطيب الأرضيات الخرسانية السعودية",
            "تشطيب خرسانة بالمروحة",
            "خرسانة مصقولة الرياض",
            "أرضيات إيبوكسي السعودية",
            "مقاول أرضيات خرسانية",
            "تسوية خرسانة بالليزر",
            "أرضيات مستودعات صناعية",
          ]
        : [
            "Bilal Floors Finishing",
            "Saudia Concrete floor finishing",
            "concrete floor finishing Saudi Arabia",
            "polished concrete Riyadh",
            "epoxy flooring Saudi Arabia",
            "power troweled concrete KSA",
            "laser screed concrete Saudi Arabia",
            "industrial warehouse flooring Riyadh Jeddah Dammam",
          ],
    authors: [{ name: settings.companyName[loc] }],
    creator: settings.companyName[loc],
    publisher: settings.companyName[loc],
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: `/${loc}`,
      languages: {
        en: "/en",
        ar: "/ar",
        "x-default": "/en",
      },
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: loc === "ar" ? "ar_SA" : "en_US",
      alternateLocale: loc === "ar" ? ["en_US"] : ["ar_SA"],
      url: `${baseUrl}/${loc}`,
      title,
      description,
      siteName: settings.companyName[loc],
      images: [
        {
          url: "/images/hero-architectural.jpg",
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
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
  const siteUrl = SITE_URL;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${siteUrl}/#organization`,
    name: settings.companyName[loc],
    description: settings.tagline[loc],
    email: settings.email,
    telephone: settings.phone,
    url: siteUrl,
    logo: `${siteUrl}/images/logo.png`,
    image: `${siteUrl}/images/hero-architectural.jpg`,
    areaServed: {
      "@type": "Country",
      name: "Saudi Arabia",
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address[loc],
      addressLocality: "Riyadh",
      addressCountry: "SA",
    },
    sameAs: [
      settings.socials.instagram,
      settings.socials.linkedin,
      settings.socials.behance,
    ].filter(Boolean),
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
      <body className="min-h-screen flex flex-col overflow-x-clip bg-[var(--bg-primary)] text-[var(--text-primary)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <NextIntlClientProvider messages={messages}>
          <ThemeProvider defaultTheme={settings.defaultTheme}>
            <LenisProvider>
              <Navbar items={navigation} settings={settings} />
              <main className="flex-1 w-full overflow-x-clip">{children}</main>
              <Footer config={footer} settings={settings} services={services} />
              <FloatingWhatsApp whatsapp={settings.whatsapp} />
              <CompanyBannerPopup
                phone={settings.phone}
                whatsapp={settings.whatsapp}
              />
            </LenisProvider>
          </ThemeProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
