import { NextRequest, NextResponse } from "next/server";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase/client";
import { getAdminDb } from "@/lib/firebase/admin";
import { contactInquirySchema } from "@/lib/validations/schemas";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = contactInquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const inquiryData = {
      ...parsed.data,
      status: "new" as const,
      createdAt: new Date().toISOString(),
    };

    const adminDb = getAdminDb();
    if (adminDb) {
      const ref = await adminDb.collection("contactInquiries").add(inquiryData);
      return NextResponse.json({ ok: true, id: ref.id }, { status: 201 });
    }

    const ref = await addDoc(collection(db, "contactInquiries"), inquiryData);
    return NextResponse.json({ ok: true, id: ref.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to save inquiry:", err);
    return NextResponse.json(
      { error: "Unable to process inquiry at this time." },
      { status: 500 }
    );
  }
}
