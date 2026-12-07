import type {
  AboutPageContent,
  CompanyStat,
  FaqItem,
  FooterConfig,
  HeroSectionConfig,
  HomepageSectionOrder,
  NavigationItem,
  ProjectCategory,
  ProjectItem,
  ServiceItem,
  SiteSettings,
  TestimonialItem,
  WhoWeAreConfig,
} from "./types";

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  companyName: {
    en: "Bilal Floors Finishing",
    ar: "بلال لتشطيب الأرضيات",
  },
  tagline: {
    en: "Saudia Concrete floor finishing",
    ar: "تشطيب الأرضيات الخرسانية السعودية",
  },
  phone: "+966 53 882 6426",
  whatsapp: "+966538826426",
  email: "info@bilalfloorsfinishing.com",
  address: {
    en: "Al Sulay Industrial District, Riyadh, Saudi Arabia",
    ar: "حي السلي الصناعي، الرياض، المملكة العربية السعودية",
  },
  businessHours: {
    en: "Saturday – Thursday: 08:00 – 18:00",
    ar: "السبت – الخميس: ٠٨:٠٠ – ١٨:٠٠",
  },
  socials: {
    instagram: "https://instagram.com",
    linkedin: "https://linkedin.com",
    behance: "https://behance.net",
  },
  defaultTheme: "light",
  accentColor: "#B99A55",
};

export const DEFAULT_HERO: HeroSectionConfig = {
  enabled: true,
  label: {
    en: "SAUDIA CONCRETE FLOOR FINISHING",
    ar: "تشطيب الأرضيات الخرسانية السعودية",
  },
  headingLine1: {
    en: "Beyond Surfaces.",
    ar: "ما وراء الأسطح.",
  },
  headingLine2: {
    en: "Built to Endure.",
    ar: "صُمّمت لتدوم.",
  },
  description: {
    en: "Precision concrete floor finishing, laser-screed leveling, polished concrete, and industrial epoxy systems across Saudi Arabia.",
    ar: "تشطيب الأرضيات الخرسانية بدقة، التسوية بالليزر، الخرسانة المصقولة، وأنظمة الإيبوكسي الصناعية والمعمارية في جميع أنحاء المملكة.",
  },
  ctaText: {
    en: "Explore Our Work",
    ar: "استكشف أعمالنا",
  },
  ctaHref: "/projects",
  imageUrl: "/images/hero-architectural.jpg",
  imageAlt: {
    en: "Minimalist luxury interior with seamless dark charcoal epoxy floor and champagne veining",
    ar: "تصميم داخلي فاخر بأرضية إيبوكسي فحمية متصلة وعروق بلون الشمبانيا",
  },
  overlayOpacity: 0.45,
  alignment: "left",
};

export const DEFAULT_WHO_WE_ARE: WhoWeAreConfig = {
  enabled: true,
  sectionNumber: "02",
  label: {
    en: "WHO WE ARE",
    ar: "من نحن",
  },
  outlinedBackgroundText: {
    en: "CRAFT",
    ar: "إتقان",
  },
  heading: {
    en: "Craftsmanship Meets Innovation.",
    ar: "حيث تلتقي الحرفية بالابتكار.",
  },
  introduction: {
    en: "We are a specialized architectural surface contractor dedicated to monolithic epoxy systems and mechanically honed concrete.",
    ar: "نحن مقاولون متخصصون في الأسطح المعمارية، نكرّس خبراتنا لأنظمة الإيبوكسي المتصلة والخرسانة المصقولة ميكانيكياً.",
  },
  philosophy: {
    en: "Every floor is treated as an architectural plane—calibrated for light reflection, structural permanence, and tactile restraint.",
    ar: "نتعامل مع كل أرضية كمسطح معماري متكامل—مُعايَر لانعكاس الضوء، والمتانة الإنشائية، والجمال الهادئ.",
  },
  craftsmanshipNote: {
    en: "Laser-guided leveling, diamond-grade grinding, and European resin formulations.",
    ar: "تسوية موجهة بالليزر، وجلي بأقراص الألماس، وتركيبات راتنجية أوروبية عالية النقاء.",
  },
  ctaText: {
    en: "Discover Our Studio",
    ar: "تعرّف على الاستوديو",
  },
  imageUrl: "/images/portfolio/work-02.jpg",
  imageAlt: {
    en: "Power-troweling a seamless architectural concrete slab",
    ar: "تشطيب بلاطة خرسانية معمارية متصلة بالمروحة الميكانيكية",
  },
};

export const DEFAULT_HOMEPAGE_ORDER: HomepageSectionOrder[] = [
  { id: "hero", enabled: true, order: 1 },
  { id: "whoWeAre", enabled: true, order: 2 },
  { id: "services", enabled: true, order: 3 },
  { id: "projects", enabled: true, order: 4 },
  { id: "gallery", enabled: true, order: 5 },
  { id: "contact", enabled: true, order: 6 },
  { id: "faq", enabled: true, order: 7 },
];

export const DEFAULT_STATS: CompanyStat[] = [
  {
    id: "stat-1",
    value: "12+",
    label: { en: "Years of Concrete Expertise", ar: "عاماً من الخبرة في الأرضيات" },
    order: 1,
    published: true,
  },
  {
    id: "stat-2",
    value: "180+",
    label: { en: "Completed Saudi Projects", ar: "مشروعاً منجزاً في المملكة" },
    order: 2,
    published: true,
  },
  {
    id: "stat-3",
    value: "420K",
    unit: { en: "SQM", ar: "م²" },
    label: { en: "Concrete & Epoxy Surfaces", ar: "متر مربع من الأرضيات المنفذة" },
    order: 3,
    published: true,
  },
  {
    id: "stat-4",
    value: "100%",
    label: { en: "Laser-Level Precision", ar: "معيار الدقة بالليزر" },
    order: 4,
    published: true,
  },
];

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: "svc-epoxy",
    slug: "epoxy-flooring",
    order: 1,
    published: true,
    title: { en: "Epoxy Flooring", ar: "أرضيات الإيبوكسي المعمارية" },
    shortDescription: {
      en: "Seamless, non-porous resin surfaces engineered for contemporary interiors and high-traffic galleries.",
      ar: "أسطح راتنجية متصلة غير مسامية مصممة للمساحات الداخلية المعاصرة والمعارض ذات الحركة الكثيفة.",
    },
    overview: {
      en: "Our architectural epoxy systems deliver an uninterrupted monolithic plane with calibrated sheen—ranging from velvety matte to mirror gloss. Formulated with UV-stable aliphatic topcoats, they resist yellowing, chemical staining, and micro-abrasion.",
      ar: "توفر أنظمة الإيبوكسي المعمارية لدينا سطحاً متصلاً بلا فواصل بدرجات لمعان معايرة—من المطفي المخملي إلى اللامع المصقول. معززة بطبقات علوية مقاومة للأشعة فوق البنفسجية والخدوش والمواد الكيميائية.",
    },
    heroImage: "/images/portfolio/work-08.jpg",
    previewImage: "/images/portfolio/work-08.jpg",
    benefits: {
      en: [
        "100% seamless, hygienic, and dust-free surface",
        "UV-resistant aliphatic polyurethane topcoat",
        "Custom mineral, ivory, and charcoal pigmentation",
        "High compressive and flexural strength",
      ],
      ar: [
        "سطح متصل بنسبة ١٠٠٪ خالٍ من الفواصل والغبار",
        "طبقة حماية علوية مقاومة للأشعة فوق البنفسجية",
        "تلوين مخصص بدرجات العاجي والفحمي والمعادن",
        "مقاومة عالية للضغط والاحتكاك",
      ],
    },
    applications: {
      en: ["Private Residences", "Art Galleries", "Luxury Retail", "Boutique Offices"],
      ar: ["المساكن الخاصة", "المعارض الفنية", "المتاجر الفاخرة", "المكاتب التصميمية"],
    },
    finishes: {
      en: ["Dead Matte", "Architectural Satin", "Mirror Gloss"],
      ar: ["مطفي بالكامل", "ساتان معماري", "لامع مصقول"],
    },
    materialsAndTechniques: {
      en: "100% solids solvent-free epoxy primers, self-leveling pigmented body coats, and micro-textured polyurethane sealers applied over diamond-ground substrates.",
      ar: "أساس إيبوكسي خالٍ من المذيبات بنسبة ١٠٠٪، وطبقات ذاتية التسوية، ومانعات تسرب بولي يوريثان فوق أسطح مجلية بالألماس.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Diamond Grinding", ar: "الجلي بالألماس" },
        description: {
          en: "Mechanical preparation to achieve CSP-3 profile and open concrete pores.",
          ar: "تحضير ميكانيكي لفتح مسام الخرسانة وضمان الالتصاق التام.",
        },
      },
      {
        step: "02",
        title: { en: "Moisture & Crack Mitigation", ar: "معالجة الرطوبة والشقوق" },
        description: {
          en: "Vapor barrier priming and structural resin injection for zero defects.",
          ar: "عزل بخار الرطوبة وحقن الراتنج الإنشائي لضمان سطح مثالي.",
        },
      },
      {
        step: "03",
        title: { en: "Self-Leveling Pour", ar: "الصب ذاتي التسوية" },
        description: {
          en: "Precision-gauged resin application with spike-roller deaeration.",
          ar: "تطبيق الراتنج بسماكة دقيقة وإزالة الفقاعات الهوائية.",
        },
      },
      {
        step: "04",
        title: { en: "Aliphatic Topcoat", ar: "الطبقة النهائية الواقية" },
        description: {
          en: "UV-stable wear layer defining the final matte or satin sheen.",
          ar: "طبقة حماية مقاومة للأشعة فوق البنفسجية تحدد اللمعان النهائي.",
        },
      },
    ],
    maintenanceInfo: {
      en: "Routine care requires only microfiber mopping with a pH-neutral cleaner. Avoid harsh acids or abrasive scouring pads.",
      ar: "تتطلب العناية اليومية مسحاً بممسحة مايكروفايبر ومنظف متعادل الحموضة فقط، مع تجنب الأحماض القوية.",
    },
  },
  {
    id: "svc-polished",
    slug: "polished-concrete",
    order: 2,
    published: true,
    title: { en: "Polished Concrete", ar: "الخرسانة المصقولة" },
    shortDescription: {
      en: "Mechanically honed and densified architectural concrete with natural aggregate depth.",
      ar: "خرسانة معمارية مجلية ومكثفة ميكانيكياً تُبرز جمال الحصى الطبيعي.",
    },
    overview: {
      en: "We transform structural concrete slabs into refined architectural stone through multi-stage diamond grinding, lithium silicate densification, and high-speed burnishing.",
      ar: "نحوّل البلاطات الخرسانية الإنشائية إلى حجر معماري فاخر عبر مراحل متعددة من الجلي بالألماس والتكثيف بسيليكات الليثيوم والتلميع عالي السرعة.",
    },
    heroImage: "/images/portfolio/work-10.jpg",
    previewImage: "/images/portfolio/work-10.jpg",
    benefits: {
      en: [
        "Zero peeling or delamination—pure mineral surface",
        "Enhanced light reflectivity reducing lighting load",
        "Extreme abrasion resistance for decades",
        "Low VOC and sustainable material footprint",
      ],
      ar: [
        "سطح معدني خالص لا يتقشر ولا ينفصل",
        "يعزز انعكاس الضوء ويقلل استهلاك الإضاءة",
        "مقاومة فائقة للتآكل تمتد لعقود",
        "صديق للبيئة ومنخفض الانبعاثات",
      ],
    },
    applications: {
      en: ["Villas & Lofts", "Museums", "Showrooms", "Hospitality Lobbies"],
      ar: ["الفلل واللوفت", "المتاحف", "صالات العرض", "ردهات الفنادق"],
    },
    finishes: {
      en: ["Cream Polish (No Aggregate)", "Salt & Pepper", "Full Aggregate Exposure"],
      ar: ["صقل ناعم بدون حصى", "تعريض متوسط (ملح وفلفل)", "تعريض كامل للحصى"],
    },
    materialsAndTechniques: {
      en: "Planetary diamond grinders from 40-grit metal bond up to 3000-grit resin bond, paired with lithium-silicate chemical hardeners and breathable stain guards.",
      ar: "ماكينات جلي كوكبية بأقراص ألماس متدرجة من ٤٠ إلى ٣٠٠٠، مع مقويات سيليكات الليثيوم وحماية مسامية ضد البقع.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Coarse Grinding", ar: "الجلي الخشن" },
        description: {
          en: "Leveling surface undulations and exposing the desired aggregate tier.",
          ar: "تسوية التموجات وكشف مستوى الحصى المطلوب.",
        },
      },
      {
        step: "02",
        title: { en: "Grouting & Densifying", ar: "الحشو والتكثيف" },
        description: {
          en: "Filling micro-pinholes and chemically hardening the cement matrix.",
          ar: "ملء المسام الدقيقة وتقوية البنية الأسمنتية كيميائياً.",
        },
      },
      {
        step: "03",
        title: { en: "Resin Honing & Burnishing", ar: "التنعيم والتلميع" },
        description: {
          en: "Progressive fine polishing and high-speed thermal sealing.",
          ar: "تلميع تدريجي دقيق وإغلاق حراري عالي السرعة.",
        },
      },
    ],
    maintenanceInfo: {
      en: "Dry dust-mopping and occasional wet scrubbing with a concrete-specific neutralizer preserve the natural mineral luster.",
      ar: "الكنس الجاف والمسح الدوري بمنظف متعادل مخصص للخرسانة يحافظان على البريق المعدني الطبيعي.",
    },
  },
  {
    id: "svc-metallic",
    slug: "metallic-epoxy-flooring",
    order: 3,
    published: true,
    title: { en: "Metallic Epoxy Flooring", ar: "الإيبوكسي المعدني الفاخر" },
    shortDescription: {
      en: "Bespoke three-dimensional mineral pigment compositions in obsidian, bronze, and champagne.",
      ar: "تكوينات ثلاثية الأبعاد بأصباغ معدنية مخصصة بدرجات الأوبسيديان والبرونز والشمبانيا.",
    },
    overview: {
      en: "Hand-manipulated metallic mica pigments suspended in crystal-clear architectural resin create one-of-a-kind monolithic art floors with liquid depth.",
      ar: "أصباغ ميكا معدنية تُشكّل يدوياً داخل راتنج شفاف نقي لتمنح كل مساحة أرضية فنية فريدة بعمق بصري استثنائي.",
    },
    heroImage: "/images/portfolio/work-07.jpg",
    previewImage: "/images/portfolio/work-07.jpg",
    benefits: {
      en: [
        "Bespoke, unrepeatable artistic veining",
        "High-build depth with crystal clarity",
        "Protected by satin or gloss urethane armor",
      ],
      ar: [
        "عروق فنية مخصصة غير قابلة للتكرار",
        "عمق بصري عالٍ مع نقاء كريستالي",
        "محمي بطبقة يوريثان مقاومة للخدش",
      ],
    },
    applications: {
      en: ["Penthouse Foyers", "Luxury Boutiques", "Executive Lounges", "Private Bars"],
      ar: ["مداخل البنتهاوس", "البوتيكات الفاخرة", "صالات كبار الشخصيات", "المجالس الخاصة"],
    },
    finishes: {
      en: ["Obsidian & Bronze", "Champagne Mist", "Smoked Travertine"],
      ar: ["أوبسيديان وبرونز", "ضباب الشمبانيا", "ترافرتين مدخن"],
    },
    materialsAndTechniques: {
      en: "100% solids crystal-clear cycloaliphatic epoxy infused with aerospace-grade metallic mica pigments and sealed with satin urethane.",
      ar: "إيبوكسي شفاف نقي ١٠٠٪ ممزوج بأصباغ ميكا معدنية فائقة النعومة ومختوم بيوريثان ساتان.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Jet-Black Primer", ar: "أساس داكن عازل" },
        description: { en: "Creates depth and contrast beneath translucent metallic layers.", ar: "يوفر عمقاً وتبايناً أسفل الطبقات المعدنية الشفافة." },
      },
      {
        step: "02",
        title: { en: "Artisan Pigment Pour", ar: "الصب والتشكيل الفني" },
        description: { en: "Hand-sculpted flow patterns using specialized solvents and air dispersion.", ar: "تشكيل يدوي للتموجات باستخدام تقنيات تشتيت متخصصة." },
      },
    ],
    maintenanceInfo: {
      en: "Clean with soft microfiber pads and neutral floor solution; felt pads recommended under heavy furniture.",
      ar: "يُنظف بوسائد مايكروفايبر ناعمة ومحلول متعادل، مع وضع لباد واقٍ أسفل الأثاث الثقيل.",
    },
  },
  {
    id: "svc-decorative",
    slug: "decorative-concrete",
    order: 4,
    published: true,
    title: { en: "Decorative Concrete", ar: "الخرسانة الديكورية والميكروسيمنت" },
    shortDescription: {
      en: "Microcement, architectural overlays, and bespoke terrazzo-inspired surfaces.",
      ar: "الميكروسيمنت، والطبقات المعمارية الرقيقة، وأسطح التيرازو المعاصرة.",
    },
    overview: {
      en: "Ultra-thin 2–3mm mineral microcement and terrazzo overlays for floors, walls, and monolithic staircases—ideal for seamless renovations without demolition.",
      ar: "طبقات ميكروسيمنت وتيرازو معدنية بسماكة ٢–٣ ملم للأرضيات والجدران والسلالم المتصلة—مثالية للتجديد المعماري دون هدم.",
    },
    heroImage: "/images/portfolio/work-20.jpg",
    previewImage: "/images/portfolio/work-20.jpg",
    benefits: {
      en: ["2–3mm ultra-thin profile", "Applies over existing tile or concrete", "Seamless floors, walls, and wet areas"],
      ar: ["سماكة رقيقة ٢–٣ ملم فقط", "يُطبق فوق البلاط أو الخرسانة القائمة", "متصل للأرضيات والجدران والمناطق الرطبة"],
    },
    applications: {
      en: ["Minimalist Villas", "Spa & Wet Rooms", "Architectural Walls", "Restaurants"],
      ar: ["الفلل المينيمالية", "المنتجعات والحمامات", "الجدران المعمارية", "المطاعم"],
    },
    finishes: {
      en: ["Troweled Limestone", "Warm Ivory Plaster", "Venetian Concrete"],
      ar: ["حجر جيري مصقول", "جص عاجي دافئ", "خرسانة فينيسية"],
    },
    materialsAndTechniques: {
      en: "Polymer-modified hydraulic cementitious pastes reinforced with fiberglass mesh and sealed with two-component matte polyurethane.",
      ar: "معاجين أسمنتية هيدروليكية معدلة بالبوليمر ومقواة بشبك الألياف الزجاجية ومختومة ببولي يوريثان مطفي.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Mesh Reinforcement", ar: "التقوية بالشبك" },
        description: { en: "Alkali-resistant fiberglass mesh embedded in base coat.", ar: "تثبيت شبك ألياف زجاجية مقاوم للقلويات في طبقة الأساس." },
      },
      {
        step: "02",
        title: { en: "Dual Artisan Troweling", ar: "التشطيب اليدوي المزدوج" },
        description: { en: "Two hand-troweled mineral coats creating subtle tonal movement.", ar: "طبقتان يدويتان تمنحان حركة لونية هادئة وطبيعية." },
      },
    ],
    maintenanceInfo: {
      en: "Wipe with damp cloth and mild soap; reseal high-splash zones every 3–5 years.",
      ar: "يُمسح بقطعة قماش رطبة وصابون لطيف، مع تجديد طبقة الحماية في المناطق الرطبة كل ٣–٥ سنوات.",
    },
  },
  {
    id: "svc-industrial",
    slug: "industrial-flooring",
    order: 5,
    published: true,
    title: { en: "Industrial Flooring", ar: "الأرضيات الصناعية الثقيلة" },
    shortDescription: {
      en: "Heavy-duty polyurethane cement and high-build epoxy engineered for logistics, aviation, and cleanrooms.",
      ar: "أنظمة بولي يوريثان أسمنتي وإيبوكسي عالي التحمل للمستودعات والطيران والغرف النظيفة.",
    },
    overview: {
      en: "Engineered for thermal shock, forklift traffic, and aggressive chemical exposure while maintaining clean architectural linework and safety zoning.",
      ar: "مصممة لتحمل الصدمات الحرارية وحركة الرافعات الشوكية والمواد الكيميائية القاسية مع الحفاظ على التخطيط الهندسي الدقيق.",
    },
    heroImage: "/images/portfolio/work-08.jpg",
    previewImage: "/images/portfolio/work-08.jpg",
    benefits: {
      en: ["Thermal shock resistance (-40°C to +120°C)", "Heavy forklift & impact tolerance", "Anti-slip quartz broadcast options"],
      ar: [
        "مقاومة الصدمات الحرارية من -٤٠ إلى +١٢٠ درجة",
        "تحمل فائق لحركة الرافعات الثقيلة",
        "خيارات مقاومة للانزلاق بحبيبات الكوارتز",
      ],
    },
    applications: {
      en: ["Aviation Hangars", "Pharmaceuticals", "Cold Storage", "Automotive Workshops"],
      ar: ["حظائر الطائرات", "المصانع الدوائية", "مستودعات التبريد", "ورش السيارات"],
    },
    finishes: {
      en: ["Smooth Heavy-Duty", "Quartz Anti-Slip", "ESD Conductive"],
      ar: ["أملس عالي التحمل", "كوارتز مانع للانزلاق", "مبدد للشحنات الساكنة"],
    },
    materialsAndTechniques: {
      en: "4–9mm polyurethane-cement screeds and high-build epoxy mortar systems.",
      ar: "مونة بولي يوريثان أسمنتية بسماكة ٤–٩ ملم وأنظمة إيبوكسي عالية السماكة.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Shot Blasting", ar: "السفع بالخرز الفولاذي" },
        description: { en: "Heavy mechanical profiling and key-cutting at terminations.", ar: "تحضير ميكانيكي عميق وعمل مجاري تثبيت عند الأطراف." },
      },
      {
        step: "02",
        title: { en: "Screed & Broadcast", ar: "الصب والتسوية" },
        description: { en: "High-build polyurethane mortar laid to laser-verified tolerances.", ar: "تطبيق المونة الصناعية وفق مستويات ليزرية دقيقة." },
      },
    ],
    maintenanceInfo: {
      en: "Compatible with industrial ride-on auto-scrubbers and steam cleaning.",
      ar: "متوافقة مع ماكينات الغسيل الصناعية والتنظيف بالبخار.",
    },
  },
  {
    id: "svc-repair",
    slug: "concrete-repair-and-restoration",
    order: 6,
    published: true,
    title: { en: "Concrete Repair & Restoration", ar: "إصلاح وترميم الخرسانة" },
    shortDescription: {
      en: "Structural crack injection, joint reconstruction, and slab leveling for aging substrates.",
      ar: "حقن الشقوق الإنشائية، وإعادة تأهيل الفواصل، وتسوية البلاطات المتضررة.",
    },
    overview: {
      en: "Before any luxury surface is installed, structural integrity must be absolute. We restore spalled slabs, stabilize moving joints, and re-profile uneven concrete.",
      ar: "قبل تطبيق أي سطح فاخر، يجب أن تكون السلامة الإنشائية مطلقة. نقوم بترميم البلاطات المتآكلة وتثبيت الفواصل وإعادة تسوية الخرسانة.",
    },
    heroImage: "/images/portfolio/work-10.jpg",
    previewImage: "/images/portfolio/work-10.jpg",
    benefits: {
      en: ["High-pressure epoxy crack injection", "Polyurea expansion joint rebuilding", "Rapid-cure structural mortars"],
      ar: ["حقن الشقوق بالإيبوكسي عالي الضغط", "إعادة بناء فواصل التمدد بالبولي يوريا", "مونة إنشائية سريعة التصلب"],
    },
    applications: {
      en: ["Heritage Structures", "Parking Decks", "Commercial Slabs", "Warehouses"],
      ar: ["المباني التراثية", "مواقف السيارات", "البلاطات التجارية", "المستودعات"],
    },
    finishes: {
      en: ["Flush Structural Patch", "Color-Matched Blend", "Ready-for-Overlay"],
      ar: ["ترميم مستوٍ بالكامل", "مطابقة لونية", "جاهز للتغطية النهائية"],
    },
    materialsAndTechniques: {
      en: "Low-viscosity structural injection resins, fiber-reinforced repair mortars, and semi-rigid polyurea joint fillers.",
      ar: "راتنجات حقن منخفضة اللزوجة، ومونة إصلاح مسلحة بالألياف، ومواد ملء فواصل شبه مرنة.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Diagnostic Survey", ar: "الفحص التشخيصي" },
        description: { en: "Moisture mapping, pull-off testing, and crack depth profiling.", ar: "قياس الرطوبة واختبار قوة الشد وتحديد عمق الشقوق." },
      },
      {
        step: "02",
        title: { en: "Structural Remediation", ar: "المعالجة الإنشائية" },
        description: { en: "Injection, patching, and diamond planar grinding.", ar: "الحقن والترميم والتسوية بالألماس." },
      },
    ],
    maintenanceInfo: {
      en: "Periodic inspection of expansion joints is advised in high-thermal-movement zones.",
      ar: "يُنصح بالفحص الدوري لفواصل التمدد في المناطق ذات التفاوت الحراري العالي.",
    },
  },
  {
    id: "svc-coatings",
    slug: "protective-coatings",
    order: 7,
    published: true,
    title: { en: "Protective Coatings", ar: "الطلاءات الواقية المتخصصة" },
    shortDescription: {
      en: "Chemical-resistant, UV-stable, and anti-graffiti architectural barrier systems.",
      ar: "أنظمة حماية مقاومة للمواد الكيميائية والأشعة فوق البنفسجية والعوامل الجوية.",
    },
    overview: {
      en: "Invisible and pigmented protective barrier coatings that shield concrete, stone, and resinous surfaces against oil, salt, UV degradation, and harsh climates.",
      ar: "طلاءات حماية شفافة وملونة تحمي الخرسانة والحجر والراتنجات من الزيوت والأملاح والأشعة فوق البنفسجية والمناخ القاسي.",
    },
    heroImage: "/images/portfolio/work-07.jpg",
    previewImage: "/images/portfolio/work-07.jpg",
    benefits: {
      en: ["Hydrophobic & oleophobic protection", "Breathable silane-siloxane options", "Zero-sheen invisible finish available"],
      ar: ["حماية طاردة للماء والزيوت", "خيارات نافذة للبخار", "تشطيب غير مرئي بدون لمعان"],
    },
    applications: {
      en: ["Architectural Facades", "Courtyards", "Garage Decks", "Service Corridors"],
      ar: ["الواجهات المعمارية", "الأفنية الخارجية", "مواقف السيارات", "الممرات الخدمية"],
    },
    finishes: {
      en: ["Invisible Penetrating", "Matte Polyurethane", "High-Gloss Chemical"],
      ar: ["نافذ غير مرئي", "بولي يوريثان مطفي", "لامع مقاوم للكيماويات"],
    },
    materialsAndTechniques: {
      en: "Fluoropolymer, polyaspartic, and aliphatic urethane systems.",
      ar: "أنظمة الفلوروبوليمر والبولي أسبارتيك واليوريثان الأليفاتي.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Substrate Decontamination", ar: "تنظيف السطح العميق" },
        description: { en: "Oil, efflorescence, and laitance removal.", ar: "إزالة الزيوت والأملاح والشوائب السطحية." },
      },
      {
        step: "02",
        title: { en: "Precision Spray or Roll", ar: "التطبيق الدقيق" },
        description: { en: "Controlled film thickness for uniform barrier performance.", ar: "تطبيق بسماكة مدروسة لضمان حماية متجانسة." },
      },
    ],
    maintenanceInfo: {
      en: "Reapplication cycle ranges from 5 to 10 years depending on UV and traffic exposure.",
      ar: "تتراوح دورة التجديد بين ٥ إلى ١٠ سنوات حسب التعرض للشمس والحركة.",
    },
  },
  {
    id: "svc-prep",
    slug: "surface-preparation",
    order: 8,
    published: true,
    title: { en: "Surface Preparation", ar: "تحضير وتجهيز الأسطح" },
    shortDescription: {
      en: "Dust-free diamond grinding, shot blasting, and laser-guided substrate profiling.",
      ar: "جلي بالألماس خالٍ من الغبار، وسفع ميكانيكي، وتسوية موجهة بالليزر.",
    },
    overview: {
      en: "Every lasting coating begins with precision substrate engineering. Our HEPA-filtered grinding and blasting fleet prepares slabs to exact ICRI CSP standards.",
      ar: "كل تشطيب متين يبدأ بهندسة السطح بدقة. نجهّز البلاطات الخرسانية بمعدات جلي وسفع مزودة بفلاتر HEPA وفق معايير ICRI العالمية.",
    },
    heroImage: "/images/portfolio/work-20.jpg",
    previewImage: "/images/portfolio/work-20.jpg",
    benefits: {
      en: ["HEPA dust-extracted operation", "Adhesive & mastic removal", "Exact CSP 1–5 profiling"],
      ar: ["تشغيل خالٍ من الغبار بفلاتر HEPA", "إزالة بقايا الغراء والطلاءات القديمة", "تخشين دقيق وفق معايير CSP 1–5"],
    },
    applications: {
      en: ["Pre-Coat Conditioning", "Adhesive Stripping", "Leveling Corrections"],
      ar: ["تهيئة ما قبل الطلاء", "إزالة اللاصق القديم", "تصحيح الميول والمستويات"],
    },
    finishes: {
      en: ["CSP-2 Light Grind", "CSP-3 Medium Profile", "CSP-5 Shot Blast"],
      ar: ["CSP-2 جلي خفيف", "CSP-3 تخشين متوسط", "CSP-5 سفع عميق"],
    },
    materialsAndTechniques: {
      en: "Three-phase planetary diamond grinders, closed-circuit steel shot blasters, and industrial vacuum extractors.",
      ar: "ماكينات جلي كوكبية ثلاثية الطور، وأجهزة سفع مغلقة الدائرة، وشفاطات غبار صناعية.",
    },
    installationProcess: [
      {
        step: "01",
        title: { en: "Profile Assessment", ar: "تقييم السطح" },
        description: { en: "Testing slab hardness (Mohs) and moisture levels.", ar: "اختبار صلابة الخرسانة ومستوى الرطوبة." },
      },
      {
        step: "02",
        title: { en: "Mechanical Profiling", ar: "التخشين الميكانيكي" },
        description: { en: "Uniform dust-free grinding or blasting across the entire slab.", ar: "جلي أو سفع متجانس لكامل المساحة دون غبار." },
      },
    ],
    maintenanceInfo: {
      en: "Substrates are left vacuum-clean and immediately ready for primer or flooring installation.",
      ar: "تُسلّم الأسطح نظيفة تماماً وجاهزة فوراً لتطبيق الأساس أو الأرضيات.",
    },
  },
];

export const DEFAULT_CATEGORIES: ProjectCategory[] = [
  { id: "cat-res", slug: "residential", name: { en: "Residential", ar: "سكني خاص" }, order: 1 },
  { id: "cat-com", slug: "commercial", name: { en: "Commercial", ar: "تجاري" }, order: 2 },
  { id: "cat-gal", slug: "gallery", name: { en: "Galleries & Cultural", ar: "معارض وثقافة" }, order: 3 },
  { id: "cat-ind", slug: "industrial", name: { en: "Industrial", ar: "صناعي" }, order: 4 },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    slug: "al-manara-private-residence",
    order: 1,
    featured: true,
    published: true,
    title: {
      en: "Al Manara Courtyard Villa",
      ar: "فيلا المنارة الخاصة",
    },
    categorySlug: "residential",
    categoryName: { en: "Residential", ar: "سكني خاص" },
    location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" },
    completionDate: "2025",
    areaCovered: { en: "680 SQM", ar: "٦٨٠ م²" },
    shortDescription: {
      en: "Monolithic warm ivory poured concrete with recessed 4mm brushed brass expansion inlays.",
      ar: "خرسانة مصبوبة متصلة بلون عاجي دافئ مع فواصل تمدد غاطسة من النحاس المصقول بسماكة ٤ ملم.",
    },
    overview: {
      en: "Designed around an open desert courtyard, this residence required a continuous floor plane linking indoor living galleries with shaded exterior terraces without visual joints.",
      ar: "صُممت هذه الفيلا حول فناء مفتوح، وتطلبت أرضية متصلة تربط الصالات الداخلية بالتراسات الخارجية دون فواصل بصرية مزعجة.",
    },
    challenge: {
      en: "High diurnal temperature shifts between interior air-conditioning and exterior solar exposure demanded precision joint engineering.",
      ar: "التفاوت الحراري الكبير بين الداخل المكيف والخارج المعرض للشمس تطلب هندسة دقيقة لفواصل التمدد.",
    },
    solution: {
      en: "We installed a 12mm architectural micro-topping over a vapor-sealed slab, integrating custom CNC-milled brass control strips.",
      ar: "تم تطبيق طبقة معمارية بسماكة ١٢ ملم فوق بلاطة معزولة للرطوبة، مع دمج شرائط نحاسية مقصوصة بدقة CNC.",
    },
    results: {
      en: "A serene, warm-toned monolithic surface with zero hairline cracking and subtle satin reflection.",
      ar: "سطح متصل هادئ بدرجة عاجية دافئة خالٍ من التشققات مع انعكاس ساتان ناعم.",
    },
    servicesProvided: ["epoxy-flooring", "protective-coatings"],
    heroImage: "/images/portfolio/work-08.jpg",
    gallery: [
      {
        url: "/images/portfolio/work-08.jpg",
        alt: { en: "Seamless technical hall epoxy floor", ar: "أرضية إيبوكسي متصلة لصالة تقنية" },
      },
      {
        url: "/images/portfolio/work-17.jpg",
        alt: { en: "Completed wide-span seamless epoxy floor", ar: "تشطيب نهائي لأرضية إيبوكسي واسعة" },
      },
      {
        url: "/images/portfolio/work-12.jpg",
        alt: { en: "High-gloss resin surface reflection", ar: "انعكاس عالي اللمعان لسطح الراتنج" },
      },
    ],
    beforeImage: "/images/portfolio/work-05.jpg",
    afterImage: "/images/portfolio/work-08.jpg",
  },
  {
    id: "proj-2",
    slug: "khalidiyah-contemporary-gallery",
    order: 2,
    featured: true,
    published: true,
    title: {
      en: "Al Khalidiyah Commercial Parking & Gallery",
      ar: "مواقف ومعرض الخالدية التجاري",
    },
    categorySlug: "gallery",
    categoryName: { en: "Galleries & Cultural", ar: "معارض وثقافة" },
    location: { en: "Riyadh, Saudi Arabia", ar: "الرياض، المملكة العربية السعودية" },
    completionDate: "2025",
    areaCovered: { en: "1,150 SQM", ar: "١٬١٥٠ م²" },
    shortDescription: {
      en: "Satin-matte warm mineral epoxy engineered for museum-grade lighting diffusion.",
      ar: "إيبوكسي معدني مطفي ساتان مصمم لتوزيع إضاءة المتاحف بانسيابية.",
    },
    overview: {
      en: "Curators needed a neutral, non-glare floor capable of supporting heavy sculptural installations without scuffing.",
      ar: "احتاج القيّمون إلى أرضية محايدة غير عاكسة للوهج وقادرة على تحمل المنحوتات الثقيلة دون خدش.",
    },
    challenge: {
      en: "Eliminating specular glare from overhead track lighting while maintaining easy maintenance after public exhibitions.",
      ar: "إلغاء الوهج الناتج عن إضاءة المعرض العلوية مع الحفاظ على سهولة التنظيف بعد الفعاليات.",
    },
    solution: {
      en: "Three-coat self-leveling ivory epoxy finished with a dead-matte aliphatic polyurethane wear coat.",
      ar: "ثلاث طبقات إيبوكسي عاجي ذاتي التسوية مختومة بطبقة بولي يوريثان مطفية بالكامل.",
    },
    results: {
      en: "Museum-grade acoustic and visual calm across 1,150 square meters.",
      ar: "هدوء بصري وجودة متحفية عبر مساحة ١٬١٥٠ متر مربع.",
    },
    servicesProvided: ["epoxy-flooring", "surface-preparation", "protective-coatings"],
    heroImage: "/images/portfolio/work-07.jpg",
    gallery: [
      {
        url: "/images/portfolio/work-07.jpg",
        alt: { en: "Glossy epoxy parking deck with safety curbs", ar: "أرضية إيبوكسي لموقف سيارات مع أرصفة أمان" },
      },
      {
        url: "/images/portfolio/work-22.jpg",
        alt: { en: "Basement B2 numbered parking bays", ar: "ترقيم وتخطيط مواقف البدروم B2" },
      },
      {
        url: "/images/portfolio/work-26.jpg",
        alt: { en: "Directional traffic markings on epoxy deck", ar: "تخطيط الأسهم المرورية على أرضية الإيبوكسي" },
      },
      {
        url: "/images/portfolio/work-29.jpg",
        alt: { en: "Columns and lane striping finish", ar: "تشطيب الأعمدة وخطوط المسارات" },
      },
    ],
  },
  {
    id: "proj-3",
    slug: "obsidian-penthouse-foyer",
    order: 3,
    featured: true,
    published: true,
    title: {
      en: "Al Nakheel Stone Courtyard Residence",
      ar: "سكن النخيل للفناء الحجري",
    },
    categorySlug: "residential",
    categoryName: { en: "Residential", ar: "سكني خاص" },
    location: { en: "Jeddah, Saudi Arabia", ar: "جدة، المملكة العربية السعودية" },
    completionDate: "2024",
    areaCovered: { en: "340 SQM", ar: "٣٤٠ م²" },
    shortDescription: {
      en: "Deep charcoal and champagne-bronze metallic epoxy under concealed linear lighting.",
      ar: "إيبوكسي معدني بلون الفحم الداكن والبرونز تحت إضاءة خطية مخفية.",
    },
    overview: {
      en: "A dramatic arrival sequence for a double-height penthouse foyer, pairing dark monolithic resin with architectural bronze wall panels.",
      ar: "مدخل درامي لبنتهاوس مزدوج الارتفاع يجمع بين الراتنج الداكن والألواح الجدارية البرونزية.",
    },
    challenge: {
      en: "Achieving controlled metallic movement without over-saturation or artificial swirl patterns.",
      ar: "تحقيق حركة معدنية متزنة دون مبالغة أو أنماط عشوائية مصطنعة.",
    },
    solution: {
      en: "Layered smoked-charcoal base with subtle hand-feathered champagne mica veils.",
      ar: "أساس فحمي مدخن متعدد الطبقات مع لمسات يدوية خفيفة من الميكا البرونزية.",
    },
    results: {
      en: "An atmospheric, liquid-stone floor plane that anchors the architectural volume.",
      ar: "سطح حجري سائل يرسّخ الفخامة المعمارية للمكان.",
    },
    servicesProvided: ["decorative-concrete"],
    heroImage: "/images/portfolio/work-20.jpg",
    gallery: [
      {
        url: "/images/portfolio/work-20.jpg",
        alt: { en: "Stamped architectural stone concrete courtyard", ar: "فناء خرساني مطبوع بتأثير الحجر الطبيعي" },
      },
    ],
  },
  {
    id: "proj-4",
    slug: "monolith-design-pavilion",
    order: 4,
    featured: true,
    published: true,
    title: {
      en: "Al Khobar Industrial Logistics & Showroom Slab",
      ar: "بلاطة صالة العرض والمستودع الصناعي بالخبر",
    },
    categorySlug: "commercial",
    categoryName: { en: "Commercial", ar: "تجاري" },
    location: { en: "Al Khobar, Saudi Arabia", ar: "الخبر، المملكة العربية السعودية" },
    completionDate: "2024",
    areaCovered: { en: "1,400 SQM", ar: "١٬٤٠٠ م²" },
    shortDescription: {
      en: "Mechanically honed 3000-grit polished concrete with lithium-silicate densification.",
      ar: "خرسانة مصقولة ميكانيكياً بدرجة ٣٠٠٠ ومكثفة بسيليكات الليثيوم.",
    },
    overview: {
      en: "A minimalist furniture showroom utilizing the building's raw structural slab, elevated through multi-stage diamond honing.",
      ar: "صالة عرض أثاث مينيمالية تستثمر البلاطة الخرسانية الأصلية للمبنى بعد صقلها بالألماس على مراحل.",
    },
    challenge: {
      en: "Existing slab variations and old adhesive residues required extensive corrective grinding.",
      ar: "تفاوتات البلاطة وبقايا المواد اللاصقة القديمة تطلبت جلياً تصحيحياً مكثفاً.",
    },
    solution: {
      en: "Six-step planetary diamond grinding followed by densification and satin burnishing.",
      ar: "ست مراحل من الجلي الكوكبي بالألماس متبوعة بالتكثيف والتلميع الساتان.",
    },
    results: {
      en: "Durable, zero-coating mineral floor with understated architectural sheen.",
      ar: "أرضية معدنية متينة خالية من الطلاءات بلمعان معماري هادئ.",
    },
    servicesProvided: ["polished-concrete", "industrial-flooring", "concrete-repair-and-restoration"],
    heroImage: "/images/portfolio/work-09.jpg",
    gallery: [
      {
        url: "/images/portfolio/work-09.jpg",
        alt: { en: "High-gloss industrial warehouse slab", ar: "بلاطة مستودع صناعي عالية اللمعان" },
      },
      {
        url: "/images/portfolio/work-10.jpg",
        alt: { en: "Polished commercial deck", ar: "سطح تجاري مصقول" },
      },
      {
        url: "/images/portfolio/work-13.jpg",
        alt: { en: "Color-zoned epoxy safety lanes", ar: "مسارات أمان ملونة بالإيبوكسي" },
      },
      {
        url: "/images/portfolio/work-01.jpg",
        alt: { en: "Large-scale power troweling preparation", ar: "تجهيز البلاطة بالمروحة الميكانيكية" },
      },
    ],
  },
];

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: "faq-1",
    order: 1,
    published: true,
    category: "durability",
    question: {
      en: "How durable is architectural epoxy flooring in residential and commercial spaces?",
      ar: "ما مدى متانة أرضيات الإيبوكسي المعمارية في المساحات السكنية والتجارية؟",
    },
    answer: {
      en: "When installed over a properly diamond-ground substrate and sealed with an aliphatic polyurethane topcoat, architectural epoxy resists abrasion, impact, moisture, and UV yellowing for 15+ years.",
      ar: "عند تطبيقها فوق سطح مجلي بالألماس ومختومة بطبقة بولي يوريثان أليفاتية، تقاوم أرضيات الإيبوكسي المعمارية الاحتكاك والصدمات والرطوبة والاصفرار لأكثر من ١٥ عاماً.",
    },
  },
  {
    id: "faq-2",
    order: 2,
    published: true,
    category: "installation",
    question: {
      en: "What is the typical installation timeline for a residential or gallery project?",
      ar: "كم تستغرق مدة التنفيذ المعتادة للمشاريع السكنية أو المعارض؟",
    },
    answer: {
      en: "Most residential and boutique commercial installations (200–600 SQM) take between 4 and 7 days, including mechanical surface preparation, moisture priming, body coats, and curing.",
      ar: "تستغرق معظم المشاريع السكنية والتجارية المتوسطة (٢٠٠–٦٠٠ م²) ما بين ٤ إلى ٧ أيام شاملة التحضير الميكانيكي والأساس والصب والجفاف.",
    },
  },
  {
    id: "faq-3",
    order: 3,
    published: true,
    category: "maintenance",
    question: {
      en: "What maintenance do epoxy and polished concrete floors require?",
      ar: "ما هي متطلبات صيانة أرضيات الإيبوكسي والخرسانة المصقولة؟",
    },
    answer: {
      en: "Both systems are exceptionally low-maintenance. Regular dust-mopping and damp cleaning with a pH-neutral cleaner keep the surface pristine—no waxing or grout scrubbing required.",
      ar: "كلا النظامين منخفض الصيانة للغاية. يكفي الكنس الجاف والمسح بمنظف متعادل الحموضة للحفاظ على نقاء السطح دون الحاجة لتلميع شمعي أو تنظيف فواصل.",
    },
  },
  {
    id: "faq-4",
    order: 4,
    published: true,
    category: "general",
    question: {
      en: "What is the difference between polished concrete and epoxy flooring?",
      ar: "ما الفرق بين الخرسانة المصقولة وأرضيات الإيبوكسي؟",
    },
    answer: {
      en: "Polished concrete mechanically grinds and densifies the existing concrete slab itself, revealing natural mineral aggregate. Epoxy applies a seamless, pigmented resinous layer over the slab for uniform color or metallic depth.",
      ar: "الخرسانة المصقولة تعتمد على جلي وتكثيف البلاطة الخرسانية نفسها لإبراز الحصى الطبيعي، بينما يضيف الإيبوكسي طبقة راتنجية متصلة تمنح لوناً موحداً أو عمقاً معدنياً.",
    },
  },
  {
    id: "faq-5",
    order: 5,
    published: true,
    category: "general",
    question: {
      en: "Can these systems be installed in both residential villas and heavy commercial facilities?",
      ar: "هل تناسب هذه الأنظمة الفلل السكنية والمنشآت التجارية والصناعية؟",
    },
    answer: {
      en: "Yes. We calibrate resin chemistry, thickness, and topcoat hardness specifically for each environment—from warm matte villa interiors to forklift-rated logistics hubs.",
      ar: "نعم، نقوم بمعايرة تركيبة الراتنج والسماكة وصلابة الطبقة العلوية حسب كل بيئة، من الفلل السكنية الهادئة إلى المستودعات الصناعية الثقيلة.",
    },
  },
  {
    id: "faq-6",
    order: 6,
    published: true,
    category: "pricing",
    question: {
      en: "How are quotations calculated?",
      ar: "كيف يتم احتساب التكلفة وتقديم عروض الأسعار؟",
    },
    answer: {
      en: "Quotations depend on total area (SQM), existing slab condition, moisture levels, chosen system thickness, and finish complexity. Every project begins with a complimentary technical site assessment.",
      ar: "تعتمد التكلفة على المساحة الإجمالية، وحالة البلاطة الحالية، ونسبة الرطوبة، وسماكة النظام المختار. يبدأ كل مشروع بمعاينة فنية مجانية للموقع.",
    },
  },
  {
    id: "faq-7",
    order: 7,
    published: true,
    category: "installation",
    question: {
      en: "Why is mechanical surface preparation so critical?",
      ar: "لماذا يُعد التحضير الميكانيكي للسطح خطوة حاسمة؟",
    },
    answer: {
      en: "Over 80% of coating failures stem from poor preparation. Dust-free diamond grinding opens the concrete pores and removes weak laitance, ensuring permanent molecular adhesion.",
      ar: "أكثر من ٨٠٪ من مشاكل الطلاء تنتج عن سوء التحضير. الجلي بالألماس الخالي من الغبار يفتح مسام الخرسانة ويضمن التصاقاً دائماً.",
    },
  },
  {
    id: "faq-8",
    order: 8,
    published: true,
    category: "general",
    question: {
      en: "What finishes and colors are available?",
      ar: "ما هي التشطيبات والألوان المتاحة؟",
    },
    answer: {
      en: "We offer dead-matte, architectural satin, and high-gloss finishes across custom RAL/NCS tones, warm travertine neutrals, charcoal, obsidian, and bespoke metallic blends.",
      ar: "نوفر تشطيبات مطفية بالكامل، وساتان معماري، ولامعة بمجموعة ألوان مخصصة تشمل الدرجات الترابية الدافئة، والفحمي، والأوبسيديان، والمزيج المعدني.",
    },
  },
  {
    id: "faq-9",
    order: 9,
    published: true,
    category: "durability",
    question: {
      en: "Do you provide project warranties?",
      ar: "هل تقدمون ضمانات على المشاريع المنفذة؟",
    },
    answer: {
      en: "Yes, all completed installations carry a written workmanship and material performance warranty tailored to the specified system and usage class.",
      ar: "نعم، جميع المشاريع المنفذة مشمولة بضمان مكتوب على جودة التنفيذ وأداء المواد وفق مواصفات كل نظام.",
    },
  },
];

export const DEFAULT_TESTIMONIALS: TestimonialItem[] = [];

export const DEFAULT_NAVIGATION: NavigationItem[] = [
  { id: "nav-home", label: { en: "Home", ar: "الرئيسية" }, href: "/", order: 1, visible: true },
  { id: "nav-about", label: { en: "Who We Are", ar: "من نحن" }, href: "/about", order: 2, visible: true },
  { id: "nav-services", label: { en: "What We Do", ar: "خدماتنا" }, href: "/services", order: 3, visible: true },
  { id: "nav-projects", label: { en: "Projects", ar: "المشاريع" }, href: "/projects", order: 4, visible: true },
  { id: "nav-gallery", label: { en: "Gallery", ar: "معرض الصور" }, href: "/gallery", order: 5, visible: true },
  { id: "nav-contact", label: { en: "Contact", ar: "تواصل معنا" }, href: "/contact", order: 6, visible: true },
];

export const DEFAULT_FOOTER: FooterConfig = {
  wordmark: "BILAL FLOORS",
  closingStatement: {
    en: "Saudia Concrete floor finishing engineered for permanence, precision, and architectural clarity.",
    ar: "تشطيب الأرضيات الخرسانية السعودية بدقة هندسية مصممة للديمومة والجودة المعمارية.",
  },
  copyrightText: {
    en: "Bilal Floors Finishing. All rights reserved.",
    ar: "بلال لتشطيب الأرضيات. جميع الحقوق محفوظة.",
  },
  quickLinks: DEFAULT_NAVIGATION,
};

export const DEFAULT_ABOUT: AboutPageContent = {
  heroTitle: {
    en: "Architecture Beneath Your Feet.",
    ar: "عمارةٌ تحت أقدامك.",
  },
  heroSubtitle: {
    en: "A specialist surface contracting studio uniting industrial engineering with architectural restraint.",
    ar: "استوديو متخصص في مقاولة الأسطح يجمع بين الهندسة الصناعية والبساطة المعمارية.",
  },
  heroImage: "/images/portfolio/work-01.jpg",
  historyTitle: {
    en: "Origins & Discipline",
    ar: "البداية والمنهجية",
  },
  historyBody: {
    en: "Founded by concrete engineers and master floor finishers, Bilal Floors Finishing has elevated concrete slab finishing, power troweling, and epoxy flooring across Saudi Arabia to exacting architectural standards.",
    ar: "تأسست بلال لتشطيب الأرضيات على يد مهندسي خرسانة وحرفيي تشطيب أرضيات للارتقاء بأعمال تشطيب البلاطات الخرسانية والمروحة الميكانيكية وأرضيات الإيبوكسي في المملكة إلى أرقى المعايير المعمارية.",
  },
  missionTitle: { en: "Our Mission", ar: "رسالتنا" },
  missionBody: {
    en: "To deliver seamless, enduring floor and wall planes through rigorous substrate engineering, certified European resins, and master craftsmanship.",
    ar: "تقديم مسطحات متصلة ومستدامة عبر هندسة دقيقة للأساسات، وراتنجات أوروبية معتمدة، وحرفية تنفيذية عالية.",
  },
  visionTitle: { en: "Our Vision", ar: "رؤيتنا" },
  visionBody: {
    en: "To be the premier architectural surface partner for visionary architects, interior studios, and discerning property owners across the region.",
    ar: "أن نكون الشريك الأول للأسطح المعمارية لدى المعماريين واستوديوهات التصميم وملاك المشاريع المرموقة.",
  },
  philosophyTitle: { en: "Material Philosophy", ar: "فلسفة المواد" },
  philosophyBody: {
    en: "We believe great architecture requires surfaces that never compete with the space—instead, they anchor it with quiet permanence.",
    ar: "نؤمن بأن العمارة العظيمة تتطلب أسطحاً لا تزاحم المكان، بل تمنحه رسوخاً وهدوءاً دائماً.",
  },
  values: [
    {
      title: { en: "Substrate Precision", ar: "دقة التأسيس" },
      description: {
        en: "Every millimeter is measured, ground, and moisture-tested before a single drop of resin is poured.",
        ar: "يُقاس كل مليمتر ويُجلى ويُفحص ضد الرطوبة قبل صب أي قطرة راتنج.",
      },
    },
    {
      title: { en: "Tactile Restraint", ar: "الجمال الهادئ" },
      description: {
        en: "Muted mineral tones, natural aggregate honesty, and calibrated matte-to-satin sheens.",
        ar: "درجات معدنية هادئة وشفافية طبيعية ولمعان مدروس من المطفي إلى الساتان.",
      },
    },
    {
      title: { en: "Structural Longevity", ar: "الديمومة الإنشائية" },
      description: {
        en: "Industrial-grade formulations engineered to endure decades of architectural life.",
        ar: "تركيبات صناعية عالية التحمل مصممة لتصمد عقوداً طويلة.",
      },
    },
  ],
  process: [
    {
      step: "01",
      title: { en: "Site & Slab Diagnostics", ar: "فحص الموقع والبلاطة" },
      description: {
        en: "Laser flatness mapping, moisture vapor testing, and core assessment.",
        ar: "مسح الاستواء بالليزر، وفحص رطوبة الخرسانة، وتقييم الصلابة.",
      },
    },
    {
      step: "02",
      title: { en: "Bespoke Finish Boards", ar: "إعداد العينات المخصصة" },
      description: {
        en: "Physical concrete and resin finish boards calibrated under your project's lighting.",
        ar: "تجهيز عينات مادية حقيقية تُعايَر تحت إضاءة مشروعك الفعلية.",
      },
    },
    {
      step: "03",
      title: { en: "Dust-Free Execution", ar: "التنفيذ الخالي من الغبار" },
      description: {
        en: "HEPA-filtered grinding, structural priming, and artisan resin or honing layers.",
        ar: "جلي بفلاتر HEPA، وتأسيس إنشائي، وتطبيق الطبقات النهائية بدقة.",
      },
    },
    {
      step: "04",
      title: { en: "Handover & Care Protocol", ar: "التسليم ودليل العناية" },
      description: {
        en: "Final gloss/profile verification, warranty documentation, and maintenance briefing.",
        ar: "فحص الجودة النهائي وتسليم شهادة الضمان وإرشادات العناية.",
      },
    },
  ],
  craftsmanshipImage: "/images/portfolio/work-02.jpg",
};
