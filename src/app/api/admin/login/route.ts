import { NextRequest, NextResponse } from "next/server";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { getAdminDb } from "@/lib/firebase/admin";
import {
  ADMIN_COOKIE_NAME,
  signAdminSession,
  verifyPassword,
} from "@/lib/auth/session";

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

    const envEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
    const envPassword = process.env.ADMIN_PASSWORD || "";

    let authenticatedUser: {
      uid: string;
      email: string;
      displayName: string;
      role: "super_admin" | "editor";
    } | null = null;

    // 1. Check primary manual admin credentials from environment variables
    if (envEmail && envPassword && cleanEmail === envEmail && cleanPassword === envPassword) {
      authenticatedUser = {
        uid: "manual-super-admin",
        email: envEmail,
        displayName: "Studio Administrator",
        role: "super_admin",
      };
    }

    // 2. Fallback: check isolated `monolith_administrators` collection in Firestore
    if (!authenticatedUser) {
      try {
        const adminDb = getAdminDb();
        if (adminDb) {
          const snap = await adminDb
            .collection("monolith_administrators")
            .where("email", "==", cleanEmail)
            .limit(1)
            .get();
          if (!snap.empty) {
            const docData = snap.docs[0].data();
            if (
              docData.active !== false &&
              docData.passwordHash &&
              verifyPassword(cleanPassword, docData.passwordHash)
            ) {
              authenticatedUser = {
                uid: snap.docs[0].id,
                email: cleanEmail,
                displayName: docData.displayName || cleanEmail.split("@")[0],
                role: docData.role || "editor",
              };
            }
          }
        } else {
          const q = query(
            collection(db, "monolith_administrators"),
            where("email", "==", cleanEmail)
          );
          const snap = await getDocs(q);
          if (!snap.empty) {
            const docData = snap.docs[0].data();
            if (
              docData.active !== false &&
              docData.passwordHash &&
              verifyPassword(cleanPassword, docData.passwordHash)
            ) {
              authenticatedUser = {
                uid: snap.docs[0].id,
                email: cleanEmail,
                displayName: docData.displayName || cleanEmail.split("@")[0],
                role: docData.role || "editor",
              };
            }
          }
        }
      } catch {
        // Ignore Firestore lookup failure if env auth didn't match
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
