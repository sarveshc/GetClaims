import { getPublishedTestimonials } from "@/lib/publishedTestimonials";
import CaseStudyCard from "./CaseStudyCard";

// Server component. Renders nothing until something is published.
const CaseStudies = async () => {
  let items = [];
  try {
    items = await getPublishedTestimonials();
  } catch (err) {
    console.error("Case studies unavailable:", err.message);
  }
  if (!items.length) return null;

  return (
    <section style={{ padding: "80px 0 0" }}>
      <div className="container">
        <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "#1D4A47", marginBottom: "12px" }}>
          Case studies
        </p>
        <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(24px, 3vw, 38px)", fontWeight: 700, color: "#1D3A38", marginBottom: "12px" }}>
          Outcomes from real disputes
        </h2>
        <p style={{ fontSize: "13px", color: "#4A6060", marginBottom: "32px" }}>
          Shared with consent and anonymised. Every case differs; past results do not guarantee yours.
        </p>
        <div className="row g-4">
          {items.map((item) => (
            <div className="col-lg-4 col-md-6" key={item.id}>
              <CaseStudyCard item={item} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
