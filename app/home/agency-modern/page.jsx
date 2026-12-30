import Link from "next/link";
import Header from "@/components/home-page/home-10/Header";
import Hero from "@/components/home-page/home-10/Hero";
import Services from "@/components/home-page/home-10/Services";
import TestimonialLarge from "@/components/home-page/home-10/TestimonialLarge";
import Footer from "@/components/home-page/home-10/Footer";
import TimeLine from "@/components/common/TimeLine";
import CaseStudies from "@/components/testimonials/CaseStudies";

export const revalidate = 300;

export const metadata = {
  title: "GetClaims | Insurance Claim Resolution Experts",
  description: "Expert insurance claim advocacy for rejected, delayed, and under-settled claims. 50+ claims resolved. No fee unless we win.",
};

const videoJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: "See How GetClaims Works",
  description: "A quick look at how GetClaims takes your case from a rejected or delayed insurance claim through to resolution.",
  thumbnailUrl: "https://getclaims.in/videos/video_banner.jpg",
  uploadDate: "2026-08-09",
  duration: "PT10S",
  contentUrl: "https://getclaims.in/videos/getclaimvideo.mp4",
};

const A = {
  bg:          "#F5FAFA",
  card:        "#FFFFFF",
  amber:       "#1D4A47",
  amberPale:   "#E0F2F2",
  amberBorder: "#B8DFDF",
  navy:        "#1D3A38",
  muted:       "#4A6060",
  border:      "#D6ECEC",
};

const AgencyModern = () => {
  return (
    <div style={{ background: A.bg }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(videoJsonLd) }}
      />
      {/* ── Nav ─────────────────────────────────────────────────── */}
      <Header />

      {/* ── Hero ────────────────────────────────────────────────── */}
      <section style={{
        background: A.bg,
        padding: "148px 0 56px",
        borderBottom: `1px solid ${A.border}`,
      }}>
        <Hero />
      </section>

      {/* ── Scenario selector ───────────────────────────────────── */}
      <section style={{ background: A.card, borderBottom: `1px solid ${A.border}`, padding: "40px 0" }}>
        <div className="container">
          <h2 style={{
            fontSize: "clamp(20px, 2.5vw, 26px)",
            fontWeight: "700",
            color: A.navy,
            marginBottom: "20px",
            fontFamily: "var(--font-playfair), Georgia, serif",
          }}>
            What happened with your claim?
          </h2>
          <div className="row g-3">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26">
                    <rect x="1" y="4" width="22" height="16" rx="2"/>
                    <path d="M1 10h22M5 15h3M12 15h2"/>
                  </svg>
                ),
                label: "Cashless treatment denied",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                    <line x1="18" y1="8" x2="22" y2="12"/>
                    <line x1="22" y1="8" x2="18" y2="12"/>
                  </svg>
                ),
                label: "Life claim rejected",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26">
                    <rect x="1" y="3" width="15" height="13" rx="2"/>
                    <path d="M16 8h4l3 5v3h-7V8z"/>
                    <circle cx="5.5" cy="18.5" r="2.5"/>
                    <circle cx="18.5" cy="18.5" r="2.5"/>
                  </svg>
                ),
                label: "Motor claim underpaid",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26">
                    <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="12" y1="12" x2="12" y2="16"/>
                    <line x1="12" y1="18" x2="12.01" y2="18"/>
                  </svg>
                ),
                label: "Policy mis-sold",
              },
            ].map((s, i) => (
              <div key={i} className="col-lg-3 col-6">
                <Link
                  href="/contact/contact-v2"
                  className="gc-scenario-card"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    background: A.amberPale,
                    border: `1px solid ${A.amberBorder}`,
                    borderLeft: `4px solid ${A.amber}`,
                    borderRadius: "10px",
                    padding: "16px",
                    textDecoration: "none",
                    minHeight: "72px",
                    color: A.amber,
                    boxShadow: "0 2px 8px rgba(29,74,71,0.08)",
                  }}
                >
                  <span style={{ flexShrink: 0 }}>{s.icon}</span>
                  <span style={{
                    fontSize: "13px",
                    fontWeight: "600",
                    color: A.navy,
                    flex: 1,
                    lineHeight: "1.35",
                  }}>
                    {s.label}
                  </span>
                  <span style={{
                    color: A.amber,
                    fontSize: "16px",
                    flexShrink: 0,
                    lineHeight: 1,
                  }}>
                    →
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust stats ─────────────────────────────────────────── */}
      <section style={{ background: A.card, borderBottom: `1px solid ${A.border}`, padding: "40px 0" }}>
        <div className="container">
          <div className="row g-3">
            {[
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="M9 12l2 2 4-4"/>
                  </svg>
                ),
                num: "50+",
                label: "Claims successfully resolved",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                    <polyline points="22 4 12 14.01 9 11.01"/>
                  </svg>
                ),
                num: "100%",
                label: "Success rate across all cases",
              },
              {
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" width="26" height="26">
                    <line x1="2" y1="22" x2="22" y2="22"/>
                    <polyline points="2 14 8 10 14 14 22 6"/>
                    <polyline points="18 6 22 6 22 10"/>
                  </svg>
                ),
                num: "₹3 Cr+",
                label: "Total recovered for clients",
              },
            ].map((s, i) => (
              <div key={i} className="col-lg-4 col-6">
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  background: A.amberPale,
                  border: `1px solid ${A.amberBorder}`,
                  borderLeft: `4px solid ${A.amber}`,
                  borderRadius: "10px",
                  padding: "16px",
                  minHeight: "72px",
                  color: A.amber,
                  boxShadow: "0 2px 8px rgba(29,74,71,0.08)",
                }}>
                  <span style={{ flexShrink: 0 }}>{s.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{
                      fontSize: "clamp(18px, 2vw, 22px)",
                      fontWeight: "700",
                      color: A.navy,
                      lineHeight: 1.1,
                    }}>
                      {s.num}
                    </div>
                    <div style={{ fontSize: "12px", fontWeight: "600", color: A.muted, marginTop: "4px", lineHeight: "1.35" }}>
                      {s.label}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services ────────────────────────────────────────────── */}
      <section style={{ padding: "80px 0 64px" }}>
        <div className="container">
          <p style={{
            fontSize: "11px", fontWeight: "700", letterSpacing: ".12em",
            textTransform: "uppercase", color: A.amber, marginBottom: "12px",
          }}>
            Problems we solve
          </p>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(24px, 3vw, 38px)", fontWeight: "700",
            color: A.navy, marginBottom: "12px",
          }}>
            We Handle Every Kind of Insurance Dispute
          </h2>
          <p style={{
            fontSize: "16px", color: A.muted, lineHeight: "1.7",
            maxWidth: "560px", marginBottom: "48px",
          }}>
            From outright rejections to mis-sold policies — our specialists know every tactic insurers use and exactly how to counter them.
          </p>
          <div className="row">
            <Services />
          </div>
        </div>
      </section>

      {/* ── Annual subscription promo ────────────────────────────── */}
      <section style={{ background: A.navy, padding: "64px 0" }}>
        <div className="container">
          <div className="row align-items-center gy-4">
            <div className="col-lg-8">
              <p style={{ fontSize: "11px", fontWeight: 700, letterSpacing: ".12em", textTransform: "uppercase", color: "#7DD3D0", marginBottom: "10px" }}>
                Annual subscription
              </p>
              <h2 style={{ fontFamily: "var(--font-playfair), Georgia, serif", fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 700, color: "#fff", marginBottom: "12px" }}>
                Year-Round Claim Protection for <span style={{ color: "#7DD3D0" }}>₹999</span>
              </h2>
              <p style={{ fontSize: "15px", color: "rgba(255,255,255,.65)", lineHeight: "1.7", marginBottom: "0", maxWidth: "520px" }}>
                Subscribe annually and get expert coverage for all your insurance disputes — complaint drafting, IRDAI & Ombudsman filing, and dedicated follow-up throughout the year.
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", marginTop: "20px" }}>
                {["Complaint drafting included", "IRDAI & Ombudsman filing", "Dedicated case manager", "No hidden charges"].map((item, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: "7px", fontSize: "13px", color: "rgba(255,255,255,.75)" }}>
                    <span style={{ width: "18px", height: "18px", borderRadius: "50%", background: A.amber, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: 700, flexShrink: 0 }}>✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="col-lg-4 text-lg-end text-start">
              <Link href="/subscribe" style={{ background: A.amber, color: "#fff", padding: "15px 36px", borderRadius: "12px", fontSize: "16px", fontWeight: 600, textDecoration: "none", display: "inline-block" }}>
                Subscribe Now — ₹999/yr
              </Link>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,.45)", marginTop: "10px", marginBottom: 0 }}>
                Annual plan · renews every 12 months
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Published case studies (hidden until any exist) ── */}
      <CaseStudies />

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section style={{ padding: "80px 0" }}>
        <TestimonialLarge />
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <section style={{ background: A.navy, padding: "80px 0" }}>
        <div className="container text-center">
          <p style={{
            fontSize: "11px", fontWeight: "700", letterSpacing: ".12em",
            textTransform: "uppercase", color: "#7DD3D0", marginBottom: "16px",
          }}>
            No fee unless we win
          </p>
          <h2 style={{
            fontFamily: "var(--font-playfair), Georgia, serif",
            fontSize: "clamp(26px, 3.5vw, 42px)", fontWeight: "700",
            color: "#fff", marginBottom: "16px",
          }}>
            Ready to Fight for the Settlement You Deserve?
          </h2>
          <p style={{
            fontSize: "17px", color: "rgba(255,255,255,.65)",
            lineHeight: "1.7", marginBottom: "36px", maxWidth: "540px", margin: "0 auto 36px",
          }}>
            Book a free 20-minute consultation. Our experts review your case at no cost — and only charge a percentage of what we recover.
          </p>
          <Link href="/contact" style={{
            background: A.amber, color: "#fff",
            padding: "16px 40px", borderRadius: "12px",
            fontSize: "16px", fontWeight: "600", textDecoration: "none",
            display: "inline-block",
          }}>
            Book My Free Consultation
          </Link>
        </div>
      </section>

      {/* ── How We Help (Timeline) ───────────────────────────────── */}
      <section style={{
        background: A.card,
        borderTop: `1px solid ${A.border}`,
        padding: "80px 0",
      }}>
        <div className="container">
          <TimeLine />
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────── */}
      <div className="footer-style-one theme-basic-footer position-relative">
        <div className="shapes shape-one" />
        <div className="container">
          <div className="inner-wrapper">
            <Footer />
            <div className="bottom-footer">
              <p className="copyright text-center m0">© 2026 GetClaims</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AgencyModern;
