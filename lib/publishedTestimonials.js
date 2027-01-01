import prisma from "@/lib/prisma";
import { PUBLIC_SELECT } from "@/lib/testimonials";

export function getPublishedTestimonials() {
  return prisma.testimonial.findMany({
    where: { status: "published" },
    orderBy: [{ displayOrder: "asc" }, { publishedAt: "desc" }],
    take: 100,
    select: PUBLIC_SELECT,
  });
}
