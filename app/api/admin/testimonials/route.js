export const dynamic = "force-dynamic";

// GET  /api/admin/testimonials — all records, drafts included
// POST /api/admin/testimonials — create a draft
import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { cleanInput, publishBlockers } from "@/lib/testimonials";

export async function GET() {
  if (!(await getAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const rows = await prisma.testimonial.findMany({
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json({
    testimonials: rows.map((t) => ({ ...t, blockers: publishBlockers(t) })),
  });
}

export async function POST(request) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

  const data = cleanInput(body);
  if (!data.title) return NextResponse.json({ error: "Title is required" }, { status: 422 });

  try {
    const created = await prisma.testimonial.create({
      data: { ...data, status: "draft", createdBy: admin, updatedBy: admin },
    });
    return NextResponse.json({ ...created, blockers: publishBlockers(created) }, { status: 201 });
  } catch (err) {
    if (err.code === "P2002") {
      return NextResponse.json({ error: "That source reference already exists" }, { status: 409 });
    }
    throw err;
  }
}
