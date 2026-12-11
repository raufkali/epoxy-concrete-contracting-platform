import { setRequestLocale } from "next-intl/server";
import { HeroSection } from "@/components/sections/HeroSection";
import { PopupBannerSection } from "@/components/sections/PopupBannerSection";
import { WhoWeAreSection } from "@/components/sections/WhoWeAreSection";
import { WhatWeDoSection } from "@/components/sections/WhatWeDoSection";
import { SelectedWorkSection } from "@/components/sections/SelectedWorkSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { FaqSection } from "@/components/sections/FaqSection";
import {
  getCompanyStats,
  getFaqs,
  getGalleryItems,
  getHeroConfig,
  getHomepageOrder,
  getProjects,
  getServices,
  getSiteSettings,
  getWhoWeAreConfig,
} from "@/lib/data/cms";

export const dynamic = "force-dynamic";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [
    sectionOrder,
    hero,
    whoWeAre,
    stats,
    services,
    projects,
    galleryItems,
    settings,
    faqs,
  ] = await Promise.all([
    getHomepageOrder(),
    getHeroConfig(),
    getWhoWeAreConfig(),
    getCompanyStats(),
    getServices(),
    getProjects(),
    getGalleryItems(),
    getSiteSettings(),
    getFaqs(),
  ]);

  const sectionMap = {
    hero: <HeroSection key="hero" config={hero} />,
    whoWeAre: <WhoWeAreSection key="whoWeAre" config={whoWeAre} stats={stats} />,
    services: <WhatWeDoSection key="services" services={services} />,
    projects: <SelectedWorkSection key="projects" projects={projects} />,
    gallery: <GallerySection key="gallery" items={galleryItems} />,
    contact: (
      <ContactSection key="contact" settings={settings} services={services} />
    ),
    faq: <FaqSection key="faq" faqs={faqs.slice(0, 6)} />,
  };

  const hasGallery = sectionOrder.some((s) => s.id === "gallery");
  const effectiveOrder = hasGallery
    ? sectionOrder
    : [
        ...sectionOrder.slice(0, 4),
        { id: "gallery" as const, enabled: true, order: 5 },
        ...sectionOrder.slice(4),
      ];

  return (
    <>
      {effectiveOrder
        .filter((s) => s.enabled)
        .map((s) => (
          <div key={s.id}>
            {sectionMap[s.id]}
            {s.id === "hero" && (
              <PopupBannerSection
                phone={settings.phone}
                whatsapp={settings.whatsapp}
              />
            )}
          </div>
        ))}
    </>
  );
}
