import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { doc, setDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { getAdminDb } from "@/lib/firebase/admin";
import { requireAdmin } from "@/lib/firebase/auth-guard";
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
} from "@/lib/data/defaults";

async function writeDoc(col: string, id: string, data: unknown) {
  const adminDb = getAdminDb();
  if (adminDb) {
    await adminDb.collection(col).doc(id).set(data as Record<string, unknown>, { merge: true });
  } else {
    await setDoc(doc(db, col, id), data as Record<string, unknown>, { merge: true });
  }
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await writeDoc("siteSettings", "global", DEFAULT_SITE_SETTINGS);
    await writeDoc("sections", "hero", DEFAULT_HERO);
    await writeDoc("sections", "whoWeAre", DEFAULT_WHO_WE_ARE);
    await writeDoc("sections", "footer", DEFAULT_FOOTER);
    await writeDoc("pages", "homepage", { items: DEFAULT_HOMEPAGE_ORDER });
    await writeDoc("pages", "about", DEFAULT_ABOUT);

    for (const item of DEFAULT_STATS) await writeDoc("statistics", item.id, item);
    for (const item of DEFAULT_SERVICES) await writeDoc("services", item.id, item);
    for (const item of DEFAULT_CATEGORIES) await writeDoc("projectCategories", item.id, item);
    for (const item of DEFAULT_PROJECTS) await writeDoc("projects", item.id, item);
    for (const item of DEFAULT_FAQS) await writeDoc("faqs", item.id, item);
    for (const item of DEFAULT_NAVIGATION) await writeDoc("navigation", item.id, item);

    const seedEmail = (process.env.ADMIN_EMAIL || "bk9590054@gmail.com")
      .trim()
      .toLowerCase();
    const seedPass = process.env.ADMIN_PASSWORD || "openmyadmin";
    await writeDoc("monolith_administrators", "primary-admin", {
      uid: "primary-admin",
      email: seedEmail,
      displayName: "Studio Administrator",
      role: "super_admin",
      active: true,
      passwordHash: hashPassword(seedPass),
      createdAt: new Date().toISOString(),
    });

    revalidatePath("/en", "layout");
    revalidatePath("/ar", "layout");

    return NextResponse.json({ ok: true, message: "Firestore seeded with default bilingual content." });
  } catch (err) {
    console.error("Seed error:", err);
    return NextResponse.json({ error: "Failed to seed Firestore" }, { status: 500 });
  }
}
