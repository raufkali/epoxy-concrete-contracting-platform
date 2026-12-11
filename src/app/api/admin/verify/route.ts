import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { readCmsStore } from "@/lib/data/store";

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const store = await readCmsStore();
    const record = store.admins.find(
      (a) =>
        a.uid === admin.user.uid ||
        a.email.toLowerCase() === admin.user.email.toLowerCase()
    );

    if (record && !record.active) {
      return NextResponse.json({ error: "Account disabled" }, { status: 403 });
    }

    if (record) {
      return NextResponse.json({
        ok: true,
        user: {
          uid: record.uid,
          email: record.email,
          displayName: record.displayName,
        },
        role: record.role,
      });
    }
  } catch {
    // fallback to session payload
  }

  return NextResponse.json({ ok: true, user: admin.user, role: admin.role });
}
