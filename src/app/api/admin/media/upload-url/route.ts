import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/firebase/auth-guard";
import { createPresignedUploadUrl } from "@/lib/r2/client";
import { mediaUploadRequestSchema } from "@/lib/validations/schemas";

export async function POST(req: NextRequest) {
  const admin = await requireAdmin(req);
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await req.json();
    const parsed = mediaUploadRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid upload request", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const sanitizedName = parsed.data.filename
      .toLowerCase()
      .replace(/[^a-z0-9.\-_]/g, "-");
    const key = `${parsed.data.category}/${Date.now()}-${sanitizedName}`;

    const { uploadUrl, publicUrl } = await createPresignedUploadUrl(
      key,
      parsed.data.contentType
    );

    return NextResponse.json({
      uploadUrl,
      publicUrl,
      key,
    });
  } catch (err) {
    console.error("R2 upload URL generation failed:", err);
    return NextResponse.json(
      { error: "Failed to generate upload URL" },
      { status: 500 }
    );
  }
}
