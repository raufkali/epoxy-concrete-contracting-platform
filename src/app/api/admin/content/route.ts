import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { getAdminDb } from "@/lib/firebase/admin";
import { requireAdmin } from "@/lib/firebase/auth-guard";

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

async function writeAuditLog(
  actorEmail: string,
  action: string,
  col: string,
  docId?: string
) {
  const entry = {
    actorEmail,
    action,
    collection: col,
    documentId: docId || null,
    timestamp: new Date().toISOString(),
  };
  try {
    const adminDb = getAdminDb();
    if (adminDb) {
      await adminDb.collection("auditLogs").add(entry);
    } else {
      await addDoc(collection(db, "auditLogs"), entry);
    }
  } catch {
    // Non-blocking audit log
  }
}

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

    const snap = await getDocs(collection(db, col));
    const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
    return NextResponse.json({ items });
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

    const payload = {
      ...data,
      updatedAt: new Date().toISOString(),
    };

    const adminDb = getAdminDb();
    let docId = id;

    if (adminDb) {
      if (id) {
        await adminDb.collection(col).doc(id).set(payload, { merge: true });
      } else {
        const ref = await adminDb.collection(col).add({
          ...payload,
          createdAt: new Date().toISOString(),
        });
        docId = ref.id;
      }
    } else {
      if (id) {
        await setDoc(doc(db, col, id), payload, { merge: true });
      } else {
        const ref = await addDoc(collection(db, col), {
          ...payload,
          createdAt: new Date().toISOString(),
        });
        docId = ref.id;
      }
    }

    await writeAuditLog(admin.user.email, id ? "upsert" : "create", col, docId);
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
      await deleteDoc(doc(db, col, id));
    }

    await writeAuditLog(admin.user.email, "delete", col, id);
    revalidatePath("/en", "layout");
    revalidatePath("/ar", "layout");

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("CMS DELETE error:", err);
    return NextResponse.json({ error: "Failed to delete document" }, { status: 500 });
  }
}
