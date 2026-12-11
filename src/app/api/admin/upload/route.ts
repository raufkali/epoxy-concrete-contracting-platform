import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { putR2Buffer } from "@/lib/r2/client";

const ALLOWED_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

const MAX_SIZE_BYTES = 10 * 1024 * 1024; // 10MB

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    const rawFolder = String(formData.get("folder") || "gallery");
    const folder = rawFolder === "projects" ? "projects" : "gallery";

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Unsupported image format. Use JPG, PNG, WebP, GIF, or AVIF." },
        { status: 400 }
      );
    }

    if (file.size > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { error: "Image must be smaller than 10MB." },
        { status: 400 }
      );
    }

    const safeName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.\-_]/g, "-")
      .replace(/-+/g, "-");
    const filename = `${Date.now()}-${safeName}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    // 1. Try Cloudflare R2 first (works in serverless/production)
    const r2Key = `${folder}/${filename}`;
    const r2Url = await putR2Buffer(r2Key, buffer, file.type);
    if (r2Url) {
      return NextResponse.json({
        ok: true,
        url: r2Url,
        filename,
        storage: "r2",
      });
    }

    // 2. Fallback to local public/uploads (works in local dev / writable server)
    try {
      const uploadDir = path.join(process.cwd(), "public", "uploads", folder);
      await fs.mkdir(uploadDir, { recursive: true });
      await fs.writeFile(path.join(uploadDir, filename), buffer);

      return NextResponse.json({
        ok: true,
        url: `/uploads/${folder}/${filename}`,
        filename,
        storage: "local",
      });
    } catch (fsErr) {
      console.error("Local upload fallback failed (read-only fs):", fsErr);
      return NextResponse.json(
        {
          error:
            "Image upload failed: Cloudflare R2 is not reachable or credentials are invalid on this server.",
        },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json(
      { error: "Failed to upload image." },
      { status: 500 }
    );
  }
}
