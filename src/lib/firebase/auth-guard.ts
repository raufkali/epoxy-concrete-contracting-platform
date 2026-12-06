import { NextRequest } from "next/server";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/auth/session";
import { verifyIdToken, type VerifiedUser } from "./admin";

export async function requireAdmin(
  req: NextRequest
): Promise<{ user: VerifiedUser; role: "super_admin" | "editor" } | null> {
  // 1. Primary: Manual HMAC-signed HTTP-only session cookie (isolated from shared Firebase Auth)
  const sessionCookie = req.cookies.get(ADMIN_COOKIE_NAME)?.value;
  if (sessionCookie) {
    const session = verifyAdminSession(sessionCookie);
    if (session) {
      return {
        user: {
          uid: session.uid,
          email: session.email,
          displayName: session.displayName,
        },
        role: session.role,
      };
    }
  }

  // 2. Optional Bearer token fallback
  const authHeader = req.headers.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const token = authHeader.slice(7).trim();
    const sessionFromHeader = verifyAdminSession(token);
    if (sessionFromHeader) {
      return {
        user: {
          uid: sessionFromHeader.uid,
          email: sessionFromHeader.email,
          displayName: sessionFromHeader.displayName,
        },
        role: sessionFromHeader.role,
      };
    }

    const fbUser = await verifyIdToken(token);
    if (fbUser) {
      return { user: fbUser, role: "editor" };
    }
  }

  return null;
}
