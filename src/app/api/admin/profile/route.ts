import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  hashPassword,
  signAdminSession,
  verifyPassword,
} from "@/lib/auth/session";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { readCmsStore, updateCmsStore } from "@/lib/data/store";

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await readCmsStore();
  const record = store.admins.find(
    (a) =>
      a.uid === admin.user.uid ||
      a.email.toLowerCase() === admin.user.email.toLowerCase()
  );

  return NextResponse.json({
    profile: {
      uid: record?.uid || admin.user.uid,
      email: record?.email || admin.user.email,
      displayName: record?.displayName || admin.user.displayName || "Admin",
      role: record?.role || admin.role,
    },
  });
}

export async function PATCH(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      displayName?: string;
      email?: string;
      currentPassword?: string;
      newPassword?: string;
    };

    const nextName = (body.displayName || "").trim();
    const nextEmail = (body.email || "").trim().toLowerCase();

    if (!nextName || !nextEmail || !nextEmail.includes("@")) {
      return NextResponse.json(
        { error: "Valid display name and email are required." },
        { status: 400 }
      );
    }

    const store = await readCmsStore();
    const target = store.admins.find(
      (a) =>
        a.uid === admin.user.uid ||
        a.email.toLowerCase() === admin.user.email.toLowerCase()
    );

    if (!target) {
      return NextResponse.json(
        { error: "Admin account record not found." },
        { status: 404 }
      );
    }

    const emailTaken = store.admins.some(
      (a) => a.uid !== target.uid && a.email.toLowerCase() === nextEmail
    );
    if (emailTaken) {
      return NextResponse.json(
        { error: "Another administrator already uses this email." },
        { status: 409 }
      );
    }

    let nextPasswordHash = target.passwordHash;
    if (body.newPassword) {
      if (body.newPassword.length < 6) {
        return NextResponse.json(
          { error: "New password must be at least 6 characters." },
          { status: 400 }
        );
      }
      if (
        !body.currentPassword ||
        !verifyPassword(body.currentPassword, target.passwordHash)
      ) {
        return NextResponse.json(
          { error: "Current password is incorrect." },
          { status: 400 }
        );
      }
      nextPasswordHash = hashPassword(body.newPassword);
    }

    const now = new Date().toISOString();
    await updateCmsStore((cur) => ({
      ...cur,
      admins: cur.admins.map((a) =>
        a.uid === target.uid
          ? {
              ...a,
              displayName: nextName,
              email: nextEmail,
              passwordHash: nextPasswordHash,
              updatedAt: now,
            }
          : a
      ),
    }));

    const sessionToken = signAdminSession({
      uid: target.uid,
      email: nextEmail,
      displayName: nextName,
      role: target.role,
    });

    const res = NextResponse.json({
      ok: true,
      profile: {
        uid: target.uid,
        email: nextEmail,
        displayName: nextName,
        role: target.role,
      },
    });

    res.cookies.set(ADMIN_COOKIE_NAME, sessionToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    console.error("Profile PATCH error:", err);
    return NextResponse.json(
      { error: "Failed to update profile." },
      { status: 500 }
    );
  }
}
