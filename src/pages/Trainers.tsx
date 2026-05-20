import { useEffect } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

const trainers = [
  {
    initial: "A",
    name: "Alex Morgan",
    specialty: "Strength & Conditioning",
    years: 9,
    certifications: ["NSCA-CSCS", "USA Weightlifting"],
    bio: "Alex is a former collegiate athlete who turned his passion for strength into a career helping others unlock their physical potential. Specializing in compound movement patterns and progressive overload, he has coached everyone from complete beginners to competitive powerlifters. His philosophy: consistent effort beats occasional perfection.",
    icon: "fas fa-user",
    color: "#00b4d8",
  },
  {
    initial: "J",
    name: "Jordan Lee",
    specialty: "HIIT & Functional Fitness",
    years: 6,
    certifications: ["NASM-CPT", "CrossFit Level 2"],
    bio: "Jordan brings relentless energy and precision to every session. With a background in competitive CrossFit and a deep understanding of metabolic conditioning, she designs programs that are as efficient as they are challenging. Her group classes are the most popular at the gym — she has a rare gift for keeping everyone motivated regardless of fitness level.",
    icon: "fas fa-user",
    color: "#00b4d8",
  },
  {
    initial: "R",
    name: "Ryan Patel",
    specialty: "Yoga & Recovery",
    years: 11,
    certifications: ["RYT-500", "NASM-CES"],
    bio: "Ryan believes that recovery is where growth actually happens. With over a decade of practice and instruction across multiple yoga disciplines, he blends mobility work, breathwork, and corrective exercise into programs that complement any training style. His clients include professional athletes and desk workers alike — anyone who needs to move and feel better.",
    icon: "fas fa-user",
    color: "#00b4d8",
  },
];

export default function Trainers() {
  useEffect(() => {
    const els = document.querySelectorAll(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ── PAGE HERO ─────────────────────────── */}
      <section className="page-hero text-center">
        <div className="container">
          <div className="section-tag fade-in">The Team</div>
          <h1
            className="section-title fade-in fade-in-delay-1"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", marginBottom: "1rem" }}
          >
            Meet Our Coaches
          </h1>
          <p className="section-subtitle mx-auto fade-in fade-in-delay-2">
            Certified. Experienced. Genuinely invested in your success. Our coaches are the heartbeat of Summit Fitness.
          </p>
        </div>
      </section>

      {/* ── TRAINERS ──────────────────────────── */}
      <section className="section" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <div className="trainers-grid">
            {trainers.map((trainer, i) => (
              <div key={i} className={`trainer-card fade-in fade-in-delay-${i + 1}`}>
                <div className="trainer-image-wrap">
                  <div className="trainer-avatar-large">
                    <i className={trainer.icon} />
                  </div>
                </div>

                <div className="trainer-info">
                  <div className="trainer-name">{trainer.name}</div>
                  <div className="trainer-specialty">{trainer.specialty}</div>

                  <div className="trainer-exp">
                    <i className="fas fa-award" style={{ color: "var(--primary)", fontSize: "0.75rem" }} />
                    {trainer.years} years experience
                  </div>

                  <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap", marginBottom: "1rem" }}>
                    {trainer.certifications.map((cert) => (
                      <span key={cert} className="class-tag" style={{ fontSize: "0.72rem" }}>{cert}</span>
                    ))}
                  </div>

                  <p className="trainer-bio">{trainer.bio}</p>

                  <Link
                    href="/contact"
                    className="btn-outline"
                    style={{ marginTop: "1.25rem", fontSize: "0.85rem", padding: "0.6rem 1.25rem" }}
                  >
                    Book a Session
                    <i className="fas fa-arrow-right" style={{ fontSize: "0.75rem" }} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CREDENTIALS BAR ───────────────────── */}
      <section
        style={{
          padding: "3rem 2rem",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "#0d0d0d",
        }}
      >
        <div className="container">
          <div
            style={{
              display: "flex",
              gap: "2rem",
              justifyContent: "center",
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            {[
              { icon: "fas fa-certificate", label: "All Nationally Certified" },
              { icon: "fas fa-shield-alt", label: "CPR & First Aid Trained" },
              { icon: "fas fa-graduation-cap", label: "Continuing Education" },
              { icon: "fas fa-heart", label: "Client-First Philosophy" },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  fontSize: "0.875rem",
                  color: "var(--muted-foreground)",
                }}
              >
                <i className={item.icon} style={{ color: "var(--primary)" }} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────── */}
      <section className="section">
        <div className="container text-center">
          <div className="fade-in">
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
              Train with the Best
            </h2>
            <p className="section-subtitle mx-auto" style={{ marginBottom: "2rem" }}>
              Ready to work with a coach who puts your goals first? Reach out and we will match you with the right trainer.
            </p>
            <Link href="/contact" className="btn-primary">
              <i className="fas fa-handshake" />
              Get Matched with a Coach
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
