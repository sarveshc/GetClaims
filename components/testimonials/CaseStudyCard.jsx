// Public card; the admin preview renders this same component
const CaseStudyCard = ({ item }) => (
  <article style={{ background: "#fff", border: "1px solid #D6ECEC", borderRadius: "16px", padding: "28px", height: "100%", boxShadow: "0 4px 20px rgba(29,58,56,0.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
    {item.outcome && (
      <p style={{ alignSelf: "flex-start", margin: 0, background: "#E0F2F2", color: "#1D4A47", fontSize: "13px", fontWeight: 700, padding: "6px 14px", borderRadius: "20px" }}>
        {item.outcome}
      </p>
    )}
    <h3 style={{ fontSize: "18px", fontWeight: 700, color: "#1D3A38", margin: 0 }}>{item.title}</h3>
    <p style={{ fontSize: "14px", color: "#4A6060", lineHeight: 1.7, margin: 0, whiteSpace: "pre-line" }}>{item.summary}</p>
    {item.quote && (
      <blockquote style={{ borderLeft: "3px solid #1D4A47", paddingLeft: "14px", margin: 0, fontSize: "14px", fontStyle: "italic", color: "#1D3A38", lineHeight: 1.7 }}>
        &ldquo;{item.quote}&rdquo;
      </blockquote>
    )}
    <div style={{ marginTop: "auto", paddingTop: "8px", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "8px", fontSize: "12px", color: "#4A6060" }}>
      <span style={{ fontWeight: 700 }}>{item.clientLabel}</span>
      <span>{(item.tags || []).join(" · ")}</span>
    </div>
  </article>
);

export default CaseStudyCard;
