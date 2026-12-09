import Link from "next/link";
import Header from "@/components/home-page/home-10/Header";
import Footer from "@/components/home-page/home-10/Footer";
import CallToActions from "@/components/services/CallToActions";

export const metadata = {
  title: "Pricing | GetClaims — No Win, No Fee",
  description:
    "GetClaims charges zero upfront fees. We work on a No Win, No Fee basis — you only pay a success fee when your insurance claim is resolved in your favour.",
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "Pricing | GetClaims — No Win, No Fee",
    description: "GetClaims charges zero upfront fees. We work on a No Win, No Fee basis.",
    url: "https://getclaims.in/pricing",
    siteName: "GetClaims",
    type: "website",
    images: [
      {
        url: "https://getclaims.in/images/assets/og.jpg",
        width: 1731,
        height: 909,
        alt: "GetClaims — Insurance Claims Not Settled? We Can Help.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing | GetClaims — No Win, No Fee",
    description: "GetClaims charges zero upfront fees. We work on a No Win, No Fee basis.",
    images: ["https://getclaims.in/images/assets/twitter.jpg"],
  },
};

const steps = [
  {
    num: "01",
    title: "Free Consultation",
    desc: "Submit your case details online or call us. Our expert reviews your claim documents and gives you an honest assessment — completely free.",
    highlight: "₹0 — No charge",
    color: "#0d6efd",
  },
  {
    num: "02",
    title: "Case Acceptance, Filing & Follow-up",
    desc: "On acceptance of the case we draft complaint on your behalf for We prepare and file your complaint with the insurance company, IRDAI Grievance Cell and Insurance Ombudsman. We help in your claim with our knowledge of Insurance Business, Policy terms and Conditions and IRDAI Regulations.",
    highlight: "Case Acceptance Fee of Rs 5000",
    color: "#0d6efd",
  },
  {
    num: "03",
    title: "Resolution & Success Fee",
    desc: "Once your claim is successfully settled, a pre-agreed success fee is charged. If we don't win, you pay nothing.",
    highlight: "Pay only on success",
    color: "#059669",
  },
];

const included = [
  "Free initial case assessment",
  "Document review and gap analysis",
  "Drafting of complaint letters",
  "Insurance Ombudsman representation",
  "Legal escalation support (if required)",
  "No hidden charges at any stage",
];

const faqs = [
  {
    q: "What is the 'No Win, No Fee' model?",
    a: "It means you pay us nothing upfront ( Nominal Case Acceptance Fee which will be adjusted from Final Payment ). We only charge a success fee — a percentage of the claim amount that is ultimately settled or awarded in your favour. If your case is not resolved, you owe us nothing.",
  },
  {
    q: "How much is the success fee?",
    a: "Success fee not exceeding 10% of claim amount. The exact fee is agreed with you transparently in writing before we begin work — no surprises.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. There are zero hidden charges. The initial consultation, document review, case filing, and all follow-up activities are included at no cost. You only pay the agreed success fee on a positive outcome.",
  },
  {
    q: "What types of claims do you handle?",
    a: "We handle all types of insurance disputes — health, life, motor, home, and travel insurance — including claim rejections, delayed settlements, short settlements, mis-selling, and policy cancellation refunds.",
  },
  {
    q: "How long does the process take?",
    a: "Simple cases resolved at the insurer level typically take 4–8 weeks. Insurance Ombudsman cases may take 4–6 months. We keep you updated throughout.",
  },
  {
    q: "What if my case requires legal action?",
    a: "If escalation to consumer courts or civil courts is required, we will advise you on the process. Legal fees in such cases are discussed and agreed separately before proceeding.",
  },
];

const PricingPage = () => {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Header />

      {/* ── Banner ───────────────────────────────────────────────────── */}
      <div style={{ background: "#F5FAFA", borderBottom: "1px solid #D6ECEC", padding: "148px 0 60px", textAlign: "center" }}>
        <div className="container">
          <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "#1D4A47", marginBottom: "12px" }}>Our pricing model</p>
          <h1 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 700, color: "#1D3A38", marginBottom: "16px" }}>
            Simple, Transparent Pricing
          </h1>
          <p style={{ fontSize: "17px", color: "#4A6060", maxWidth: "520px", margin: "0 auto" }}>
            Zero upfront fees. You only pay when your claim is successfully resolved.
          </p>
        </div>
      </div>

      {/* ── No Win No Fee Hero ──────────────────────────────────────── */}
      <div className="pt-60 pb-20 lg-pt-40">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-8 col-lg-10 text-center">
              <div
                style={{
                  background: "#1D3A38",
                  borderRadius: "20px",
                  padding: "48px 40px",
                  color: "#fff",
                }}
              >
                <div
                  style={{
                    display: "inline-block",
                    background: "rgba(125,211,208,0.15)",
                    border: "1px solid rgba(125,211,208,0.4)",
                    color: "#7DD3D0",
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    padding: "6px 18px",
                    borderRadius: "20px",
                    marginBottom: "20px",
                  }}
                >
                  Our Pricing Model
                </div>
                <h2
                  style={{
                    fontFamily: "var(--font-playfair), Georgia, serif",
                    fontSize: "clamp(28px, 5vw, 48px)",
                    fontWeight: 800,
                    marginBottom: "16px",
                    color: "#fff",
                  }}
                >
                  No Win,{" "}
                  <span style={{ color: "#7DD3D0" }}>No Fee</span>
                </h2>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Flat-Fee Option CTA ────────────────────────────────────────── */}
      <div className="pt-80 pb-80 lg-pt-60 lg-pb-60" style={{ background: "#F5FAFA" }}>
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-10">
              <div style={{ background: "#1D3A38", borderRadius: "20px", padding: "48px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
                <div>
                  <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "#7DD3D0", marginBottom: "10px" }}>
                    Flat-fee option
                  </p>
                  <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, color: "#fff", marginBottom: "10px" }}>
                    Year-Round Claim Protection for ₹999
                  </h2>
                  <p style={{ fontSize: "15px", color: "rgba(255,255,255,.65)", lineHeight: "1.6", margin: 0, maxWidth: "480px" }}>
                    Annual subscription — complaint drafting, IRDAI & Ombudsman filing, and dedicated follow-up for all your disputes throughout the year.
                  </p>
                </div>
                <Link
                  href="/subscribe"
                  style={{ background: "#1D4A47", color: "#fff", padding: "15px 36px", borderRadius: "12px", fontSize: "16px", fontWeight: 600, textDecoration: "none", display: "inline-block", whiteSpace: "nowrap" }}
                >
                  Subscribe Now — ₹999/yr
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── How It Works (3 Steps) ──────────────────────────────────── */}
      <div className="pt-60 pb-60 lg-pt-40">
        <div className="container">
          <div className="text-center mb-60 lg-mb-40">
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#1D4A47",
                textTransform: "uppercase",
                letterSpacing: "2px",
                marginBottom: "12px",
              }}
            >
              How We Charge
            </div>
            <h2
              style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 700, color: "#1D3A38" }}
            >
              Three Simple Stages
            </h2>
          </div>

          <div className="row gx-4 gy-4">
            {steps.map((step) => (
              <div className="col-lg-4" key={step.num}>
                <div
                  style={{
                    background: "#fff",
                    border: "1px solid #D6ECEC",
                    borderRadius: "16px",
                    padding: "36px 28px",
                    height: "100%",
                    position: "relative",
                    boxShadow: "0 4px 20px rgba(29,58,56,0.06)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "48px",
                      fontWeight: 800,
                      color: "#D6ECEC",
                      lineHeight: 1,
                      marginBottom: "16px",
                    }}
                  >
                    {step.num}
                  </div>
                  <h4
                    style={{
                      fontSize: "18px",
                      fontWeight: 700,
                      color: "#1D3A38",
                      marginBottom: "12px",
                    }}
                  >
                    {step.title}
                  </h4>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#4A6060",
                      lineHeight: "1.7",
                      marginBottom: "20px",
                    }}
                  >
                    {step.desc}
                  </p>
                  <div
                    style={{
                      display: "inline-block",
                      background: step.color === "#059669" ? "#DCFCE7" : "#E0F2F2",
                      color: step.color === "#059669" ? "#15803D" : "#1D4A47",
                      fontSize: "13px",
                      fontWeight: 700,
                      padding: "6px 16px",
                      borderRadius: "20px",
                    }}
                  >
                    {step.highlight}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── What's Included ────────────────────────────────────────── */}
      <div
        className="pt-80 pb-80 lg-pt-60 lg-pb-60"
        style={{ background: "#F5FAFA" }}
      >
        <div className="container">
          <div className="row align-items-center gx-5 gy-5">
            <div className="col-lg-5">
              <div
                style={{
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#1D4A47",
                  textTransform: "uppercase",
                  letterSpacing: "2px",
                  marginBottom: "12px",
                }}
              >
                Everything Included
              </div>
              <h2
                style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 3.5vw, 34px)", fontWeight: 700, color: "#1D3A38", marginBottom: "20px" }}
              >
                All services covered under our{" "}
                <span style={{ color: "#1D4A47" }}>No Win, No Fee</span> model
              </h2>
              <p style={{ color: "#4A6060", fontSize: "15px", lineHeight: "1.7" }}>
                From the first consultation to the final settlement, every step
                is handled by our team. You focus on
                recovery — we focus on your claim.
              </p>
              <Link
                href="/contact"
                style={{ background: "#1D4A47", color: "#fff", padding: "13px 28px", borderRadius: "12px", fontSize: "15px", fontWeight: 600, textDecoration: "none", display: "inline-block", marginTop: "28px" }}
              >
                Start Your Free Consultation
              </Link>
            </div>

            <div className="col-lg-6 ms-auto">
              <div
                style={{
                  background: "#fff",
                  borderRadius: "16px",
                  padding: "36px 32px",
                  boxShadow: "0 4px 24px rgba(29,58,56,0.08)",
                  border: "1px solid #D6ECEC",
                }}
              >
                <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
                  {included.map((item, i) => (
                    <li
                      key={i}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "12px",
                        padding: "10px 0",
                        borderBottom: i < included.length - 1 ? "1px solid #D6ECEC" : "none",
                        fontSize: "14px",
                        color: "#1D3A38",
                      }}
                    >
                      <span
                        style={{
                          width: "22px",
                          height: "22px",
                          borderRadius: "50%",
                          background: "#DCFCE7",
                          color: "#15803D",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          fontSize: "12px",
                          fontWeight: 700,
                          marginTop: "1px",
                        }}
                      >
                        ✓
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Success Fee Info ────────────────────────────────────────── */}
      <div className="pt-80 pb-80 lg-pt-60 lg-pb-60">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-9 col-lg-11">
              <div
                style={{
                  background: "#EEF9F9",
                  border: "1px solid #B8DFDF",
                  borderRadius: "16px",
                  padding: "40px 36px",
                  display: "flex",
                  gap: "24px",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                }}
              >
                <div
                  style={{
                    width: "52px",
                    height: "52px",
                    background: "#1D4A47",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                </div>
                <div style={{ flex: 1, minWidth: "240px" }}>
                  <h4 style={{ fontSize: "18px", fontWeight: 700, color: "#1D3A38", marginBottom: "10px" }}>
                    About the Success Fee
                  </h4>
                  <p style={{ fontSize: "14px", color: "#4A6060", lineHeight: "1.7", margin: 0 }}>
                    You only pay a pre-agreed success fee if your claim is settled successfully. Lose the case, and there's nothing to pay.
                  </p>
                  <p style={{ fontSize: "13px", fontWeight: 600, color: "#1D4A47", marginTop: "10px", marginBottom: 0 }}>
                    Success fee not exceeding 10% of claim amount.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ ─────────────────────────────────────────────────────── */}
      <div
        className="pt-80 pb-80 lg-pt-60 lg-pb-60"
        style={{ background: "#F5FAFA" }}
      >
        <div className="container">
          <div className="text-center mb-60 lg-mb-40">
            <div
              style={{
                fontSize: "12px",
                fontWeight: 700,
                color: "#1D4A47",
                textTransform: "uppercase",
                letterSpacing: "2px",
                marginBottom: "12px",
              }}
            >
              Got Questions?
            </div>
            <h2
              style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 4vw, 36px)", fontWeight: 700, color: "#1D3A38" }}
            >
              Frequently Asked Questions
            </h2>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-9">
              {faqs.map((faq, i) => (
                <div
                  key={i}
                  style={{
                    background: "#fff",
                    border: "1px solid #D6ECEC",
                    borderRadius: "12px",
                    padding: "24px 28px",
                    marginBottom: "16px",
                    boxShadow: "0 2px 12px rgba(29,58,56,0.05)",
                  }}
                >
                  <h5
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#1D3A38",
                      marginBottom: "10px",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        color: "#1D4A47",
                        fontWeight: 800,
                        flexShrink: 0,
                        fontSize: "16px",
                      }}
                    >
                      Q.
                    </span>
                    {faq.q}
                  </h5>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "#4A6060",
                      lineHeight: "1.7",
                      margin: "0 0 0 26px",
                    }}
                  >
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── CTA ─────────────────────────────────────────────────────── */}
      <CallToActions />

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <div className="footer-style-one theme-basic-footer position-relative">
        <div className="shapes shape-one" />
        <div className="container">
          <div className="inner-wrapper">
            <Footer />
            <div className="bottom-footer">
              <p className="copyright text-center m0">
                © 2026@getclaims.in
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default PricingPage;
