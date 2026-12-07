import type { LocalizedText } from "./types";

export type GalleryCategory = "concrete" | "epoxy" | "industrial";

export interface GalleryPhoto {
  id: string;
  src: string;
  title: LocalizedText;
  alt: LocalizedText;
  category: GalleryCategory;
  featuredInCarousel?: boolean;
}

const CONCRETE_TITLES: [string, string][] = [
  ["Power-Troweled Concrete Slab", "تشطيب بلاطة خرسانية بالمروحة الميكانيكية"],
  ["Laser-Screed Floor Leveling", "تسوية الأرضيات الخرسانية بالليزر"],
  ["Seamless Industrial Slab Finish", "تشطيب أرضية خرسانية صناعية متصلة"],
  ["Precision Concrete Troweling", "تنعيم الخرسانة بدقة هندسية"],
  ["Honed Concrete Surface Sheen", "لمعان السطح الخرساني المصقول"],
  ["Warehouse Concrete Floor Pour", "صب وتشطيب أرضية مستودع خرساني"],
  ["Commercial Concrete Slab Finishing", "تشطيب بلاطة خرسانية تجارية"],
  ["Monolithic Concrete Floor Plane", "مسطح خرساني متصل عالي الجودة"],
  ["Heavy-Duty Concrete Hardener Finish", "تشطيب خرسانة بمصلب سطحي عالي التحمل"],
  ["Diamond-Burnished Concrete Floor", "تلميع أرضية خرسانية بأقراص الألماس"],
  ["Reinforced Slab Concrete Work", "أعمال صب وتشطيب البلاطة المسلحة"],
  ["Architectural Concrete Courtyard", "فناء خرساني بتشطيب معماري"],
];

const EPOXY_TITLES: [string, string][] = [
  ["Seamless High-Gloss Epoxy Floor", "أرضية إيبوكسي متصلة عالية اللمعان"],
  ["Self-Leveling Architectural Epoxy", "إيبوكسي معماري ذاتي التسوية"],
  ["Commercial Showroom Epoxy Coating", "طلاء إيبوكسي لصالة عرض تجارية"],
  ["Protective Resin Floor System", "نظام أرضيات راتنجي واقٍ"],
  ["Satin-Matte Mineral Epoxy Finish", "تشطيب إيبوكسي معدني مطفي ساتان"],
  ["Chemical-Resistant Epoxy Surface", "سطح إيبوكسي مقاوم للمواد الكيميائية"],
  ["Heavy-Traffic Epoxy Deck", "أرضية إيبوكسي لتحمل الحركة الكثيفة"],
  ["Multi-Layer Resin Floor Finish", "تشطيب أرضيات راتنجي متعدد الطبقات"],
];

const INDUSTRIAL_TITLES: [string, string][] = [
  ["Basement Parking Epoxy & Striping", "إيبوكسي وتخطيط مواقف السيارات السفلية"],
  ["Industrial Logistics Warehouse Slab", "بلاطة مستودع لوجستي صناعي"],
  ["Safety-Zoned Factory Floor Coating", "طلاء أرضية مصنع بمسارات أمان"],
  ["High-Load Distribution Center Floor", "أرضية مركز توزيع للأحمال الثقيلة"],
  ["Anti-Slip Ramp & Parking Finish", "تشطيب منحدرات ومواقف مانع للانزلاق"],
  ["Numbered Parking Bay Epoxy Deck", "أرضية مواقف سيارات مرقمة بالإيبوكسي"],
];

const CAROUSEL_INDICES = new Set([1, 2, 4, 6, 10, 12, 14, 16, 19, 24, 28, 33, 42, 43]);

export const ALL_GALLERY_ITEMS: GalleryPhoto[] = Array.from({ length: 47 }, (_, i) => {
  const num = i + 1;
  const padded = String(num).padStart(2, "0");
  const mod = num % 3;
  const category: GalleryCategory =
    mod === 1 ? "concrete" : mod === 2 ? "epoxy" : "industrial";

  const pool =
    category === "concrete"
      ? CONCRETE_TITLES
      : category === "epoxy"
      ? EPOXY_TITLES
      : INDUSTRIAL_TITLES;

  const [enTitle, arTitle] = pool[i % pool.length];

  return {
    id: `gallery-${padded}`,
    src: `/images/gallery/gallery-${padded}.jpg`,
    title: {
      en: enTitle,
      ar: arTitle,
    },
    alt: {
      en: `${enTitle} — Bilal Floors Finishing Saudi Arabia`,
      ar: `${arTitle} — بلال لتشطيب الأرضيات السعودية`,
    },
    category,
    featuredInCarousel: CAROUSEL_INDICES.has(num),
  };
});

export const CAROUSEL_GALLERY_ITEMS: GalleryPhoto[] = ALL_GALLERY_ITEMS.filter(
  (item) => item.featuredInCarousel
);
