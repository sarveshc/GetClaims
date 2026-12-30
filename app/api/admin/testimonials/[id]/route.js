export const dynamic = "force-dynamic";

// PATCH  /api/admin/testimonials/[id] — edit fields, or { action: "publish" | "unpublish" }
// DELETE /api/admin/testimonials/[id]
import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/adminAuth";
import prisma from "@/lib/prisma";
import { changesContent, cleanInput, publishBlockers } from "@/lib/testimonials";

const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
const notFound = () => NextResponse.json({ error: "Not found" }, { status: 404 });

export async function PATCH(request, { params }) {
  const admin = await getAdmin();
  if (!admin) return unauthorized();

  const body = await request.json().catch(() => null);
  if (!body) return NextResponse.json({ error: "Invalid request body" }, { status: 400 });

  const current = await prisma.testimonial.findUnique({ where: { id: params.id } });
  if (!current) return notFound();

  let data;
  if (body.action === "publish") {
    // Publishes exactly what is saved (and previewed), never unsaved input
    const blockers = publishBlockers(current);
    if (blockers.length) {
      return NextResponse.json({ error: "Cannot publish yet", blockers }, { status: 422 });
    }
    data = { status: "published", publishedAt: new Date(), publishedBy: admin };
  } else if (body.action === "unpublish") {
    data = { status: "draft", publishedAt: null, publishedBy: null };
  } else {
    data = cleanInput(body);
    if (data.title === "") return NextResponse.json({ error: "Title is required" }, { status: 422 });

    // Edited wording, or withdrawn approval, has to be published again
    const merged = { ...current, ...data };
    if (current.status === "published" && (changesContent(current, data) || publishBlockers(merged).length)) {
      Object.assign(data, { status: "draft", publishedAt: null, publishedBy: null });
    }
  }

  try {
    const updated = await prisma.testimonial.update({
      where: { id: params.id },
      data: { ...data, updatedBy: admin },
    });
    return NextResponse.json({ ...updated, blockers: publishBlockers(updated) });
  } catch (err) {
    if (err.code === "P2002") {
      return NextResponse.json({ error: "That source reference already exists" }, { status: 409 });
    }
    throw err;
  }
}

export async function DELETE(request, { params }) {
  if (!(await getAdmin())) return unauthorized();

  const { count } = await prisma.testimonial.deleteMany({ where: { id: params.id } });
  return count ? NextResponse.json({ success: true }) : notFound();
}
