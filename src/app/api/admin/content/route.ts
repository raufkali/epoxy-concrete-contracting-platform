import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getAdminDb } from "@/lib/firebase/admin";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { readCmsStore, updateCmsStore } from "@/lib/data/store";

const ALLOWED_COLLECTIONS = new Set([
  "siteSettings",
  "pages",
  "sections",
  "navigation",
  "services",
  "projects",
  "projectCategories",
  "statistics",
  "testimonials",
  "faqs",
  "contactInquiries",
  "seo",
  "administrators",
  "auditLogs",
]);

const ARRAY_COLLECTIONS = new Set([
  "navigation",
  "services",
  "projects",
  "projectCategories",
  "statistics",
  "faqs",
  "contactInquiries",
]);

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const col = req.nextUrl.searchParams.get("collection");
  if (!col || !ALLOWED_COLLECTIONS.has(col)) {
    return NextResponse.json({ error: "Invalid collection" }, { status: 400 });
  }

  try {
    const adminDb = getAdminDb();
    if (adminDb) {
      const snap = await adminDb.collection(col).get();
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      return NextResponse.json({ items });
    }

    const store = await readCmsStore();
    if (ARRAY_COLLECTIONS.has(col)) {
      const list = (store as unknown as Record<string, unknown[]>)[col] || [];
      return NextResponse.json({ items: list });
    }

    const group = (store as unknown as Record<string, Record<string, unknown>>)[col];
    if (group && typeof group === "object") {
      const items = Object.entries(group).map(([id, value]) => ({
        id,
        ...(value as Record<string, unknown>),
      }));
      return NextResponse.json({ items });
    }

    return NextResponse.json({ items: [] });
  } catch (err) {
    console.error("CMS GET error:", err);
    return NextResponse.json({ error: "Failed to load collection" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { collection: col, id, data } = await req.json();
    if (!col || !ALLOWED_COLLECTIONS.has(col) || !data) {
      return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
    }

    const now = new Date().toISOString();
    const payload = {
      ...data,
      updatedAt: now,
    };

    const adminDb = getAdminDb();
    let docId = id as string | undefined;

    if (adminDb) {
      if (docId) {
        await adminDb.collection(col).doc(docId).set(payload, { merge: true });
      } else {
        const ref = await adminDb.collection(col).add({
          ...payload,
          createdAt: now,
        });
        docId = ref.id;
      }
    } else {
      docId = docId || `${col}-${Date.now()}`;
      await updateCmsStore((store) => {
        if (ARRAY_COLLECTIONS.has(col)) {
          const list = [
            ...((store as unknown as Record<string, Array<{ id: string }>>)[col] || []),
          ];
          const idx = list.findIndex((item) => item.id === docId);
          if (idx >= 0) {
            list[idx] = { ...list[idx], ...payload, id: docId! };
          } else {
            list.unshift({ ...payload, id: docId!, createdAt: now } as {
              id: string;
            });
          }
          return { ...store, [col]: list };
        }

        const group = {
          ...((store as unknown as Record<string, Record<string, unknown>>)[col] || {}),
        };
        group[docId!] = {
          ...((group[docId!] as Record<string, unknown>) || {}),
          ...payload,
        };
        return { ...store, [col]: group };
      });
    }

    revalidatePath("/en", "layout");
    revalidatePath("/ar", "layout");

    return NextResponse.json({ ok: true, id: docId });
  } catch (err) {
    console.error("CMS POST error:", err);
    return NextResponse.json({ error: "Failed to save document" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const col = req.nextUrl.searchParams.get("collection");
  const id = req.nextUrl.searchParams.get("id");

  if (!col || !ALLOWED_COLLECTIONS.has(col) || !id) {
    return NextResponse.json({ error: "Invalid collection or id" }, { status: 400 });
  }

  try {
    const adminDb = getAdminDb();
    if (adminDb) {
      await adminDb.collection(col).doc(id).delete();
    } else {
      await updateCmsStore((store) => {
        if (ARRAY_COLLECTIONS.has(col)) {
          const list =
            (store as unknown as Record<string, Array<{ id: string }>>)[col] || [];
          return {
            ...store,
            [col]: list.filter((item) => item.id !== id),
          };
        }
        return store;
      });
    }

    revalidatePath("/en", "layout");
    revalidatePath("/ar", "layout");

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("CMS DELETE error:", err);
    return NextResponse.json({ error: "Failed to delete document" }, { status: 500 });
  }
}
