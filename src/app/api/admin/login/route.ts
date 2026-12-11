import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  hashPassword,
  signAdminSession,
  verifyPassword,
} from "@/lib/auth/session";
import { readCmsStore, updateCmsStore } from "@/lib/data/store";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = (await req.json()) as {
      email?: string;
      password?: string;
    };

    const cleanEmail = (email || "").trim().toLowerCase();
    const cleanPassword = password || "";

    if (!cleanEmail || !cleanPassword) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const store = await readCmsStore();
    let authenticatedUser: {
      uid: string;
      email: string;
      displayName: string;
      role: "super_admin" | "editor";
    } | null = null;

    // 1. Check stored admin accounts
    const storedAdmin = store.admins.find(
      (a) => a.email.toLowerCase() === cleanEmail
    );

    if (storedAdmin) {
      if (!storedAdmin.active) {
        return NextResponse.json(
          { error: "This administrator account has been disabled." },
          { status: 403 }
        );
      }
      if (verifyPassword(cleanPassword, storedAdmin.passwordHash)) {
        authenticatedUser = {
          uid: storedAdmin.uid,
          email: storedAdmin.email,
          displayName: storedAdmin.displayName,
          role: storedAdmin.role,
        };
      }
    } else {
      // 2. Fallback to env primary admin (if email was changed or not yet seeded)
      const envEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
      const envPassword = process.env.ADMIN_PASSWORD || "";
      if (
        envEmail &&
        envPassword &&
        cleanEmail === envEmail &&
        cleanPassword === envPassword
      ) {
        const now = new Date().toISOString();
        const uid = "admin-primary";
        await updateCmsStore((cur) => {
          if (cur.admins.some((a) => a.email.toLowerCase() === envEmail)) {
            return cur;
          }
          return {
            ...cur,
            admins: [
              ...cur.admins,
              {
                uid,
                email: envEmail,
                displayName: "Studio Administrator",
                role: "super_admin",
                active: true,
                passwordHash: hashPassword(envPassword),
                createdAt: now,
                updatedAt: now,
              },
            ],
          };
        });
        authenticatedUser = {
          uid,
          email: envEmail,
          displayName: "Studio Administrator",
          role: "super_admin",
        };
      }
    }

    if (!authenticatedUser) {
      return NextResponse.json(
        { error: "Invalid administrator email or password." },
        { status: 401 }
      );
    }

    const token = signAdminSession(authenticatedUser);
    const res = NextResponse.json({ ok: true, user: authenticatedUser });

    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to process login request." },
      { status: 500 }
    );
  }
}
