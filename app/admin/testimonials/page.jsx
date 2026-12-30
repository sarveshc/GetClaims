export const dynamic = "force-dynamic";
import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/adminAuth";
import TestimonialsManager from "@/components/admin/TestimonialsManager";

export const metadata = { title: "Testimonials | GetClaims Admin" };

export default async function TestimonialsPage() {
  if (!(await getAdmin())) redirect("/admin/login");

  return (
    <div style={{ padding: "32px" }}>
      <h1 style={{ margin: "0 0 4px", fontSize: "22px", fontWeight: 800, color: "#1a1a2e" }}>Testimonials</h1>
      <p style={{ margin: "0 0 24px", fontSize: "13px", color: "#6b7280" }}>
        Drafts stay private. Publishing needs recorded consent and text free of personal identifiers.
      </p>
      <TestimonialsManager />
    </div>
  );
}
