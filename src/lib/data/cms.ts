import { collection, doc, getDoc, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { getAdminDb } from "@/lib/firebase/admin";
import { readCmsStore } from "./store";
import { ALL_GALLERY_ITEMS, type GalleryPhoto } from "./gallery";
import {
  DEFAULT_ABOUT,
  DEFAULT_CATEGORIES,
  DEFAULT_FAQS,
  DEFAULT_FOOTER,
  DEFAULT_HERO,
  DEFAULT_HOMEPAGE_ORDER,
  DEFAULT_NAVIGATION,
  DEFAULT_PROJECTS,
  DEFAULT_SERVICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_STATS,
  DEFAULT_WHO_WE_ARE,
} from "./defaults";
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
  WhoWeAreConfig,
} from "./types";

async function readSingleDoc<T>(col: string, docId: string, fallback: T): Promise<T> {
  try {
    const adminDb = getAdminDb();
    if (adminDb) {
      const snap = await adminDb.collection(col).doc(docId).get();
      if (snap.exists) {
        return { ...fallback, ...(snap.data() as Partial<T>) };
      }
      return fallback;
    }

    if (typeof window === "undefined") {
      const store = await readCmsStore();
      const group = (store as unknown as Record<string, Record<string, unknown>>)[col];
      if (group && group[docId]) {
        return { ...fallback, ...(group[docId] as Partial<T>) };
      }
      return fallback;
    }

    const snap = await getDoc(doc(db, col, docId));
    if (snap.exists()) {
      return { ...fallback, ...(snap.data() as Partial<T>) };
    }
    return fallback;
  } catch {
    return fallback;
  }
}

async function readCollection<T extends { id?: string; order?: number }>(
  col: string,
  fallback: T[]
): Promise<T[]> {
  try {
    const adminDb = getAdminDb();
    if (adminDb) {
      const snap = await adminDb.collection(col).orderBy("order", "asc").get();
      if (!snap.empty) {
        return snap.docs.map((d) => ({ id: d.id, ...(d.data() as T) }));
      }
      return fallback;
    }

    if (typeof window === "undefined") {
      const store = await readCmsStore();
      const list = (store as unknown as Record<string, unknown>)[col];
      if (Array.isArray(list)) {
        return [...(list as T[])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
      }
      return fallback;
    }

    const q = query(collection(db, col), orderBy("order", "asc"));
    const snap = await getDocs(q);
    if (!snap.empty) {
      return snap.docs.map((d) => ({ id: d.id, ...(d.data() as T) }));
    }
    return fallback;
  } catch {
    return fallback;
  }
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return readSingleDoc("siteSettings", "global", DEFAULT_SITE_SETTINGS);
}

export async function getHeroConfig(): Promise<HeroSectionConfig> {
  return readSingleDoc("sections", "hero", DEFAULT_HERO);
}

export async function getWhoWeAreConfig(): Promise<WhoWeAreConfig> {
  return readSingleDoc("sections", "whoWeAre", DEFAULT_WHO_WE_ARE);
}

export async function getHomepageOrder(): Promise<HomepageSectionOrder[]> {
  const data = await readSingleDoc<{ items: HomepageSectionOrder[] }>(
    "pages",
    "homepage",
    { items: DEFAULT_HOMEPAGE_ORDER }
  );
  return [...data.items].sort((a, b) => a.order - b.order);
}

export async function getCompanyStats(): Promise<CompanyStat[]> {
  const items = await readCollection("statistics", DEFAULT_STATS);
  return items.filter((s) => s.published);
}

export async function getServices(includeDrafts = false): Promise<ServiceItem[]> {
  const items = await readCollection("services", DEFAULT_SERVICES);
  return includeDrafts ? items : items.filter((s) => s.published);
}

export async function getServiceBySlug(slug: string): Promise<ServiceItem | null> {
  const services = await getServices(false);
  return services.find((s) => s.slug === slug) ?? null;
}

export async function getProjectCategories(): Promise<ProjectCategory[]> {
  return readCollection("projectCategories", DEFAULT_CATEGORIES);
}

export async function getProjects(includeDrafts = false): Promise<ProjectItem[]> {
  const items = await readCollection("projects", DEFAULT_PROJECTS);
  return includeDrafts ? items : items.filter((p) => p.published);
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const projects = await getProjects(false);
  return projects.find((p) => p.slug === slug) ?? null;
}

export async function getFaqs(includeDrafts = false): Promise<FaqItem[]> {
  const items = await readCollection("faqs", DEFAULT_FAQS);
  return includeDrafts ? items : items.filter((f) => f.published);
}

export async function getNavigation(): Promise<NavigationItem[]> {
  const items = await readCollection("navigation", DEFAULT_NAVIGATION);
  return items.filter((n) => n.visible);
}

export async function getFooterConfig(): Promise<FooterConfig> {
  return readSingleDoc("sections", "footer", DEFAULT_FOOTER);
}

export async function getAboutContent(): Promise<AboutPageContent> {
  return readSingleDoc("pages", "about", DEFAULT_ABOUT);
}

export async function getGalleryItems(): Promise<GalleryPhoto[]> {
  try {
    const adminDb = getAdminDb();
    if (adminDb) {
      const snap = await adminDb.collection("gallery").get();
      if (!snap.empty) {
        return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<GalleryPhoto, "id">) }));
      }
      return ALL_GALLERY_ITEMS;
    }

    if (typeof window === "undefined") {
      const store = await readCmsStore();
      return store.gallery?.length ? store.gallery : ALL_GALLERY_ITEMS;
    }
    return ALL_GALLERY_ITEMS;
  } catch {
    return ALL_GALLERY_ITEMS;
  }
}
