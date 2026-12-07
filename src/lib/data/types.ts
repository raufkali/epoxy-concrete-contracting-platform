export type Locale = "en" | "ar";

export interface LocalizedText {
  en: string;
  ar: string;
}

export interface MediaAsset {
  id: string;
  key: string; // Cloudflare R2 object key
  url: string;
  filename: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  category: "hero" | "services" | "projects" | "about" | "branding" | "general";
  alt: LocalizedText;
  caption?: LocalizedText;
  focalPoint?: { x: number; y: number };
  usedBy?: string[]; // e.g. ["homepage.hero", "service:epoxy-flooring"]
  createdAt: string;
  updatedAt: string;
}

export interface HeroSectionConfig {
  enabled: boolean;
  label: LocalizedText;
  headingLine1: LocalizedText;
  headingLine2: LocalizedText;
  description: LocalizedText;
  ctaText: LocalizedText;
  ctaHref: string;
  imageUrl: string;
  imageAlt: LocalizedText;
  overlayOpacity: number; // 0.1 to 0.9
  alignment: "left" | "center" | "right";
}

export interface WhoWeAreConfig {
  enabled: boolean;
  sectionNumber: string;
  label: LocalizedText;
  outlinedBackgroundText: LocalizedText;
  heading: LocalizedText;
  introduction: LocalizedText;
  philosophy: LocalizedText;
  craftsmanshipNote: LocalizedText;
  ctaText: LocalizedText;
  imageUrl: string;
  imageAlt: LocalizedText;
}

export interface HomepageSectionOrder {
  id: "hero" | "whoWeAre" | "services" | "projects" | "gallery" | "contact" | "faq";
  enabled: boolean;
  order: number;
}

export interface CompanyStat {
  id: string;
  value: string; // e.g. "12+" or "450,000"
  unit?: LocalizedText;
  label: LocalizedText;
  order: number;
  published: boolean;
}

export interface ServiceItem {
  id: string;
  slug: string;
  order: number;
  published: boolean;
  title: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  heroImage: string;
  previewImage: string;
  benefits: { en: string[]; ar: string[] };
  applications: { en: string[]; ar: string[] };
  finishes: { en: string[]; ar: string[] };
  materialsAndTechniques: LocalizedText;
  installationProcess: { step: string; title: LocalizedText; description: LocalizedText }[];
  maintenanceInfo: LocalizedText;
  seo?: PageSeo;
}

export interface ProjectCategory {
  id: string;
  slug: string;
  name: LocalizedText;
  order: number;
}

export interface ProjectItem {
  id: string;
  slug: string;
  order: number;
  featured: boolean;
  published: boolean;
  title: LocalizedText;
  categorySlug: string;
  categoryName: LocalizedText;
  location: LocalizedText;
  completionDate: string;
  areaCovered: LocalizedText;
  shortDescription: LocalizedText;
  overview: LocalizedText;
  challenge: LocalizedText;
  solution: LocalizedText;
  results: LocalizedText;
  servicesProvided: string[]; // service slugs
  heroImage: string;
  gallery: { url: string; alt: LocalizedText; caption?: LocalizedText }[];
  beforeImage?: string;
  afterImage?: string;
  seo?: PageSeo;
}

export interface FaqItem {
  id: string;
  order: number;
  published: boolean;
  category: "durability" | "installation" | "maintenance" | "pricing" | "general";
  question: LocalizedText;
  answer: LocalizedText;
}

export interface TestimonialItem {
  id: string;
  order: number;
  published: boolean;
  clientName: LocalizedText;
  clientRole: LocalizedText;
  projectTitle: LocalizedText;
  quote: LocalizedText;
}

export interface ContactInquiry {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  estimatedSize: string;
  description: string;
  locale: Locale;
  status: "new" | "reviewed" | "quoted" | "archived";
  notes?: string;
  createdAt: string;
}

export interface NavigationItem {
  id: string;
  label: LocalizedText;
  href: string;
  order: number;
  visible: boolean;
}

export interface FooterConfig {
  wordmark: string;
  closingStatement: LocalizedText;
  copyrightText: LocalizedText;
  quickLinks: NavigationItem[];
}

export interface SiteSettings {
  companyName: LocalizedText;
  tagline: LocalizedText;
  logoLightUrl?: string;
  logoDarkUrl?: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: LocalizedText;
  businessHours: LocalizedText;
  mapEmbedUrl?: string;
  socials: {
    instagram?: string;
    linkedin?: string;
    behance?: string;
    x?: string;
  };
  defaultTheme: "light" | "dark" | "system";
  accentColor: string;
}

export interface AboutPageContent {
  heroTitle: LocalizedText;
  heroSubtitle: LocalizedText;
  heroImage: string;
  historyTitle: LocalizedText;
  historyBody: LocalizedText;
  missionTitle: LocalizedText;
  missionBody: LocalizedText;
  visionTitle: LocalizedText;
  visionBody: LocalizedText;
  philosophyTitle: LocalizedText;
  philosophyBody: LocalizedText;
  values: { title: LocalizedText; description: LocalizedText }[];
  process: { step: string; title: LocalizedText; description: LocalizedText }[];
  craftsmanshipImage: string;
}

export interface PageSeo {
  title: LocalizedText;
  description: LocalizedText;
  keywords?: LocalizedText;
  ogImage?: string;
}

export interface AdminUser {
  uid: string;
  email: string;
  displayName: string;
  role: "super_admin" | "editor";
  active: boolean;
  createdAt: string;
}

export interface AuditLog {
  id: string;
  actorEmail: string;
  action: string;
  collection: string;
  documentId?: string;
  timestamp: string;
  details?: string;
}
