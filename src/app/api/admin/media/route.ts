import { NextRequest, NextResponse } from "next/server";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { getAdminDb } from "@/lib/firebase/admin";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { deleteR2Object } from "@/lib/r2/client";
import { mediaMetadataSchema } from "@/lib/validations/schemas";

async function isMediaUsedByPublishedContent(url: string): Promise<string[]> {
  const usedIn: string[] = [];
  const checkCols = ["services", "projects", "sections", "pages", "siteSettings"];

  for (const col of checkCols) {
    try {
      const adminDb = getAdminDb();
      const docs = adminDb
        ? (await adminDb.collection(col).get()).docs.map((d) => ({
            id: d.id,
            data: d.data(),
          }))
        : (await getDocs(collection(db, col))).docs.map((d) => ({
            id: d.id,
            data: d.data(),
          }));

      for (const item of docs) {
        const isPublished =
          item.data.published === undefined ? true : Boolean(item.data.published);
        if (!isPublished) continue;
        if (JSON.stringify(item.data).includes(url)) {
          usedIn.push(`${col}/${item.id}`);
        }
      }
    } catch {
      // Continue checking other collections
    }
  }
  return usedIn;
}

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const adminDb = getAdminDb();
    const snap = adminDb
      ? await adminDb.collection("media").get()
      : await getDocs(collection(db, "media"));

    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a: Record<string, unknown>, b: Record<string, unknown>) =>
        String(b.createdAt || "").localeCompare(String(a.createdAt || ""))
      );

    return NextResponse.json({ items });
  } catch (err) {
    console.error("Media GET error:", err);
    return NextResponse.json({ error: "Failed to load media" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = mediaMetadataSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid media metadata", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const now = new Date().toISOString();
    const payload = {
      ...parsed.data,
      createdAt: now,
      updatedAt: now,
    };

    const adminDb = getAdminDb();
    if (adminDb) {
      const ref = await adminDb.collection("media").add(payload);
      return NextResponse.json({ ok: true, id: ref.id, item: { id: ref.id, ...payload } });
    }

    const ref = await addDoc(collection(db, "media"), payload);
    return NextResponse.json({ ok: true, id: ref.id, item: { id: ref.id, ...payload } });
  } catch (err) {
    console.error("Media POST error:", err);
    return NextResponse.json({ error: "Failed to save media record" }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id, ...updates } = await req.json();
    if (!id) {
      return NextResponse.json({ error: "Media ID required" }, { status: 400 });
    }

    const payload = { ...updates, updatedAt: new Date().toISOString() };
    const adminDb = getAdminDb();
    if (adminDb) {
      await adminDb.collection("media").doc(id).set(payload, { merge: true });
    } else {
      await setDoc(doc(db, "media", id), payload, { merge: true });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Media PATCH error:", err);
    return NextResponse.json({ error: "Failed to update media" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Media ID required" }, { status: 400 });
  }

  try {
    const adminDb = getAdminDb();
    const snap = adminDb
      ? await adminDb.collection("media").doc(id).get()
      : await getDoc(doc(db, "media", id));

    const exists = adminDb
      ? (snap as FirebaseFirestore.DocumentSnapshot).exists
      : (snap as import("firebase/firestore").DocumentSnapshot).exists();

    if (!exists) {
      return NextResponse.json({ error: "Media not found" }, { status: 404 });
    }

    const data = snap.data() as { key?: string; url?: string };
    if (data?.url) {
      const usedIn = await isMediaUsedByPublishedContent(data.url);
      if (usedIn.length > 0) {
        return NextResponse.json(
          {
            error: `Cannot delete media currently used by published content: ${usedIn.join(", ")}`,
          },
          { status: 409 }
        );
      }
    }

    if (data?.key) {
      await deleteR2Object(data.key);
    }

    if (adminDb) {
      await adminDb.collection("media").doc(id).delete();
    } else {
      await deleteDoc(doc(db, "media", id));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Media DELETE error:", err);
    return NextResponse.json({ error: "Failed to delete media" }, { status: 500 });
  }
}
