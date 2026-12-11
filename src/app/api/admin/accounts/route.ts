import { NextRequest, NextResponse } from "next/server";
import { hashPassword } from "@/lib/auth/session";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { readCmsStore, updateCmsStore } from "@/lib/data/store";

export async function GET(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await readCmsStore();
  const accounts = (store.admins || []).map(
    ({ passwordHash: _ignored, ...safe }) => safe
  );
  return NextResponse.json({ accounts });
}

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await req.json()) as {
      displayName?: string;
      email?: string;
      password?: string;
      role?: "super_admin" | "editor";
    };

    const displayName = (body.displayName || "").trim();
    const email = (body.email || "").trim().toLowerCase();
    const password = body.password || "";
    const role: "super_admin" | "editor" =
      body.role === "editor" ? "editor" : "super_admin";

    if (!displayName || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Valid name and email are required." },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters." },
        { status: 400 }
      );
    }

    const store = await readCmsStore();
    if (store.admins.some((a) => a.email.toLowerCase() === email)) {
      return NextResponse.json(
        { error: "An administrator with this email already exists." },
        { status: 409 }
      );
    }

    const now = new Date().toISOString();
    const newAccount = {
      uid: `admin-${Date.now()}`,
      email,
      displayName,
      role,
      active: true,
      passwordHash: hashPassword(password),
      createdAt: now,
      updatedAt: now,
    };

    await updateCmsStore((cur) => ({
      ...cur,
      admins: [...cur.admins, newAccount],
    }));

    const { passwordHash: _ignored, ...safeAccount } = newAccount;
    return NextResponse.json({ ok: true, account: safeAccount });
  } catch (err) {
    console.error("Accounts POST error:", err);
    return NextResponse.json(
      { error: "Failed to create administrator account." },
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
      uid?: string;
      active?: boolean;
      role?: "super_admin" | "editor";
      newPassword?: string;
    };

    if (!body.uid) {
      return NextResponse.json({ error: "Account UID is required." }, { status: 400 });
    }

    if (body.uid === admin.user.uid && body.active === false) {
      return NextResponse.json(
        { error: "You cannot disable your own active session account." },
        { status: 400 }
      );
    }

    if (body.newPassword !== undefined && body.newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters." },
        { status: 400 }
      );
    }

    let found = false;
    const now = new Date().toISOString();
    await updateCmsStore((cur) => ({
      ...cur,
      admins: cur.admins.map((a) => {
        if (a.uid !== body.uid) return a;
        found = true;
        return {
          ...a,
          active: body.active !== undefined ? body.active : a.active,
          role: body.role || a.role,
          passwordHash: body.newPassword
            ? hashPassword(body.newPassword)
            : a.passwordHash,
          updatedAt: now,
        };
      }),
    }));

    if (!found) {
      return NextResponse.json({ error: "Account not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Accounts PATCH error:", err);
    return NextResponse.json(
      { error: "Failed to update account." },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const uid = req.nextUrl.searchParams.get("uid");
  if (!uid) {
    return NextResponse.json({ error: "Account UID is required." }, { status: 400 });
  }

  if (uid === admin.user.uid) {
    return NextResponse.json(
      { error: "You cannot delete your own account." },
      { status: 400 }
    );
  }

  const store = await readCmsStore();
  if (store.admins.length <= 1) {
    return NextResponse.json(
      { error: "At least one administrator account must remain." },
      { status: 400 }
    );
  }

  await updateCmsStore((cur) => ({
    ...cur,
    admins: cur.admins.filter((a) => a.uid !== uid),
  }));

  return NextResponse.json({ ok: true });
}
