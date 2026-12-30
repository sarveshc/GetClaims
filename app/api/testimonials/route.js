export const dynamic = "force-dynamic";

// GET /api/testimonials — public; published records, public fields only
import { NextResponse } from "next/server";
import { getPublishedTestimonials } from "@/lib/publishedTestimonials";

export async function GET() {
  try {
    const testimonials = await getPublishedTestimonials();
    return NextResponse.json(
      { testimonials },
      { headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=60" } }
    );
  } catch (err) {
    console.error("Testimonials read failed:", err);
    return NextResponse.json({ error: "Temporarily unavailable" }, { status: 503 });
  }
}
