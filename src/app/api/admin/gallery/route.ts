import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { readCmsStore, updateCmsStore } from "@/lib/data/store";
import type { GalleryCategory, GalleryPhoto } from "@/lib/data/gallery";

const VALID_CATEGORIES = new Set<GalleryCategory>(["concrete", "epoxy", "industrial"]);

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await readCmsStore();
  return NextResponse.json({ items: store.gallery || [] });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      src?: string;
      titleEn?: string;
      titleAr?: string;
      category?: GalleryCategory;
      featuredInCarousel?: boolean;
    };

    const src = (body.src || "").trim();
    const titleEn = (body.titleEn || "").trim();
    const titleAr = (body.titleAr || "").trim() || titleEn;
    const category: GalleryCategory = VALID_CATEGORIES.has(body.category as GalleryCategory)
      ? (body.category as GalleryCategory)
      : "concrete";

    if (!src || !titleEn) {
      return NextResponse.json(
        { error: "Image and title are required." },
        { status: 400 }
      );
    }

    const newItem: GalleryPhoto = {
      id: `gallery-${Date.now()}`,
      src,
      title: { en: titleEn, ar: titleAr },
      alt: {
        en: `${titleEn} — Bilal Floors Finishing`,
        ar: `${titleAr} — بلال لتشطيب الأرضيات`,
      },
      category,
      featuredInCarousel: Boolean(body.featuredInCarousel),
    };

    await updateCmsStore((store) => ({
      ...store,
      gallery: [newItem, ...(store.gallery || [])],
    }));

    revalidatePath("/en", "layout");
    revalidatePath("/ar", "layout");

    return NextResponse.json({ ok: true, item: newItem });
  } catch (err) {
    console.error("Gallery POST error:", err);
    return NextResponse.json(
      { error: "Failed to add gallery photo." },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      id?: string;
      titleEn?: string;
      titleAr?: string;
      category?: GalleryCategory;
      featuredInCarousel?: boolean;
    };

    if (!body.id) {
      return NextResponse.json({ error: "Photo ID is required." }, { status: 400 });
    }

    let updated: GalleryPhoto | null = null;
    await updateCmsStore((store) => {
      const next = (store.gallery || []).map((item) => {
        if (item.id !== body.id) return item;
        updated = {
          ...item,
          title: {
            en: body.titleEn !== undefined ? body.titleEn.trim() : item.title.en,
            ar: body.titleAr !== undefined ? body.titleAr.trim() : item.title.ar,
          },
          category:
            body.category && VALID_CATEGORIES.has(body.category)
              ? body.category
              : item.category,
          featuredInCarousel:
            body.featuredInCarousel !== undefined
              ? body.featuredInCarousel
              : item.featuredInCarousel,
        };
        return updated;
      });
      return { ...store, gallery: next };
    });

    if (!updated) {
      return NextResponse.json({ error: "Photo not found." }, { status: 404 });
    }

    revalidatePath("/en", "layout");
    revalidatePath("/ar", "layout");

    return NextResponse.json({ ok: true, item: updated });
  } catch (err) {
    console.error("Gallery PATCH error:", err);
    return NextResponse.json(
      { error: "Failed to update gallery photo." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Photo ID is required." }, { status: 400 });
  }

  let removedItem: GalleryPhoto | undefined;
  await updateCmsStore((store) => {
    removedItem = (store.gallery || []).find((g) => g.id === id);
    return {
      ...store,
      gallery: (store.gallery || []).filter((g) => g.id !== id),
    };
  });

  if (removedItem?.src?.startsWith("/uploads/")) {
    const filePath = path.join(process.cwd(), "public", removedItem.src);
    await fs.unlink(filePath).catch(() => {});
  }

  revalidatePath("/en", "layout");
  revalidatePath("/ar", "layout");

  return NextResponse.json({ ok: true });
}
