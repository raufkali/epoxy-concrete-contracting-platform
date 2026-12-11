import fs from "fs/promises";
import path from "path";
import { hashPassword } from "@/lib/auth/session";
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
import { ALL_GALLERY_ITEMS, type GalleryPhoto } from "./gallery";
import type {
  AboutPageContent,
  CompanyStat,
  ContactInquiry,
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

export interface StoredAdminAccount {
  uid: string;
  email: string;
  displayName: string;
  role: "super_admin" | "editor";
  active: boolean;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export interface CmsStoreData {
  projects: ProjectItem[];
  gallery: GalleryPhoto[];
  admins: StoredAdminAccount[];
  services: ServiceItem[];
  projectCategories: ProjectCategory[];
  statistics: CompanyStat[];
  faqs: FaqItem[];
  navigation: NavigationItem[];
  contactInquiries: ContactInquiry[];
  siteSettings: { global: SiteSettings };
  sections: {
    hero: HeroSectionConfig;
    whoWeAre: WhoWeAreConfig;
    footer: FooterConfig;
  };
  pages: {
    homepage: { items: HomepageSectionOrder[] };
    about: AboutPageContent;
  };
}

const DATA_DIR = path.join(process.cwd(), "data");
const STORE_PATH = path.join(DATA_DIR, "cms-store.json");

let writeQueue: Promise<void> = Promise.resolve();

function buildInitialStore(): CmsStoreData {
  const now = new Date().toISOString();
  const envEmail = (process.env.ADMIN_EMAIL || "admin@bilalfinishing.com")
    .trim()
    .toLowerCase();
  const envPassword = process.env.ADMIN_PASSWORD || "Admin@12345";

  const initialAdmins: StoredAdminAccount[] = [
    {
      uid: "admin-primary",
      email: envEmail,
      displayName: "Studio Administrator",
      role: "super_admin",
      active: true,
      passwordHash: hashPassword(envPassword),
      createdAt: now,
      updatedAt: now,
    },
  ];

  return {
    projects: DEFAULT_PROJECTS,
    gallery: ALL_GALLERY_ITEMS,
    admins: initialAdmins,
    services: DEFAULT_SERVICES,
    projectCategories: DEFAULT_CATEGORIES,
    statistics: DEFAULT_STATS,
    faqs: DEFAULT_FAQS,
    navigation: DEFAULT_NAVIGATION,
    contactInquiries: [],
    siteSettings: { global: DEFAULT_SITE_SETTINGS },
    sections: {
      hero: DEFAULT_HERO,
      whoWeAre: DEFAULT_WHO_WE_ARE,
      footer: DEFAULT_FOOTER,
    },
    pages: {
      homepage: { items: DEFAULT_HOMEPAGE_ORDER },
      about: DEFAULT_ABOUT,
    },
  };
}

export async function readCmsStore(): Promise<CmsStoreData> {
  await writeQueue;
  try {
    const raw = await fs.readFile(STORE_PATH, "utf8");
    const parsed = JSON.parse(raw) as Partial<CmsStoreData>;
    const defaults = buildInitialStore();
    return {
      ...defaults,
      ...parsed,
      siteSettings: {
        global: {
          ...defaults.siteSettings.global,
          ...(parsed.siteSettings?.global || {}),
        },
      },
      sections: {
        hero: { ...defaults.sections.hero, ...(parsed.sections?.hero || {}) },
        whoWeAre: {
          ...defaults.sections.whoWeAre,
          ...(parsed.sections?.whoWeAre || {}),
        },
        footer: {
          ...defaults.sections.footer,
          ...(parsed.sections?.footer || {}),
        },
      },
      pages: {
        homepage: parsed.pages?.homepage || defaults.pages.homepage,
        about: { ...defaults.pages.about, ...(parsed.pages?.about || {}) },
      },
    };
  } catch {
    const initial = buildInitialStore();
    await writeCmsStore(initial);
    return initial;
  }
}

export async function writeCmsStore(data: CmsStoreData): Promise<void> {
  const task = writeQueue.then(async () => {
    await fs.mkdir(DATA_DIR, { recursive: true });
    const tmpPath = `${STORE_PATH}.tmp-${Date.now()}`;
    await fs.writeFile(tmpPath, JSON.stringify(data, null, 2), "utf8");
    await fs.rename(tmpPath, STORE_PATH);
  });
  writeQueue = task.catch(() => {});
  await task;
}

export async function updateCmsStore(
  updater: (current: CmsStoreData) => CmsStoreData | Promise<CmsStoreData>
): Promise<CmsStoreData> {
  const current = await readCmsStore();
  const next = await updater(current);
  await writeCmsStore(next);
  return next;
}
