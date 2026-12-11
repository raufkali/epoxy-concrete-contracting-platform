import fs from "fs/promises";
import os from "os";
import path from "path";
import { hashPassword } from "@/lib/auth/session";
import { getR2Json, hasR2Config, putR2Json } from "@/lib/r2/client";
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
const TMP_STORE_PATH = path.join(os.tmpdir(), "monolith-cms-store.json");
const R2_STORE_KEY = "cms/cms-store.json";

let memoryCache: CmsStoreData | null = null;
let r2BackoffUntil = 0;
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

function mergeWithDefaults(parsed: Partial<CmsStoreData>): CmsStoreData {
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
}

async function readLocalFile(): Promise<CmsStoreData | null> {
  for (const filePath of [STORE_PATH, TMP_STORE_PATH]) {
    try {
      const raw = await fs.readFile(filePath, "utf8");
      return mergeWithDefaults(JSON.parse(raw) as Partial<CmsStoreData>);
    } catch {
      // try next path
    }
  }
  return null;
}

async function writeLocalFileSafe(data: CmsStoreData): Promise<void> {
  const serialized = JSON.stringify(data, null, 2);
  for (const [dir, filePath] of [
    [DATA_DIR, STORE_PATH],
    [os.tmpdir(), TMP_STORE_PATH],
  ] as const) {
    try {
      await fs.mkdir(dir, { recursive: true });
      const tmpPath = `${filePath}.tmp-${Date.now()}`;
      await fs.writeFile(tmpPath, serialized, "utf8");
      await fs.rename(tmpPath, filePath);
      return;
    } catch {
      // Read-only filesystem (e.g. serverless /var/task); fall back to /tmp
    }
  }
}

export async function readCmsStore(): Promise<CmsStoreData> {
  await writeQueue;

  // 1. Try Cloudflare R2 if configured and not in backoff
  if (hasR2Config() && Date.now() > r2BackoffUntil) {
    const r2Res = await getR2Json<Partial<CmsStoreData>>(R2_STORE_KEY);
    if (r2Res.ok) {
      if (r2Res.found && r2Res.data) {
        const merged = mergeWithDefaults(r2Res.data);
        memoryCache = merged;
        await writeLocalFileSafe(merged);
        return merged;
      }
      // First time on R2: seed from local file or defaults
      const seed = (await readLocalFile()) || memoryCache || buildInitialStore();
      memoryCache = seed;
      await putR2Json(R2_STORE_KEY, seed);
      await writeLocalFileSafe(seed);
      return seed;
    }
    // R2 unreachable (e.g. offline sandbox) — back off for 60s
    r2BackoffUntil = Date.now() + 60_000;
  }

  // 2. Try local disk (data/ or /tmp)
  const local = await readLocalFile();
  if (local) {
    memoryCache = local;
    return local;
  }

  // 3. Memory cache or initial defaults
  if (memoryCache) {
    return memoryCache;
  }

  const initial = buildInitialStore();
  memoryCache = initial;
  await writeLocalFileSafe(initial);
  return initial;
}

export async function writeCmsStore(data: CmsStoreData): Promise<void> {
  const task = writeQueue.then(async () => {
    memoryCache = data;
    await writeLocalFileSafe(data);
    if (hasR2Config() && Date.now() > r2BackoffUntil) {
      const ok = await putR2Json(R2_STORE_KEY, data);
      if (!ok) {
        r2BackoffUntil = Date.now() + 60_000;
      }
    }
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
