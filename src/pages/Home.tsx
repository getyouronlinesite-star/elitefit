import { useEffect } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

const features = [
  {
    icon: "fas fa-user-tie",
    title: "Expert Trainers",
    desc: "Our certified coaches bring years of experience across strength, endurance, and functional fitness — personalized plans that fit your life and goals.",
  },
  {
    icon: "fas fa-dumbbell",
    title: "State-of-the-Art Equipment",
    desc: "Train on premium gear from top brands. From Olympic platforms to recovery suites, everything you need is right here under one roof.",
  },
  {
    icon: "fas fa-trophy",
    title: "Results Guaranteed",
    desc: "We back our methods with a 30-day results promise. If you show up and follow the plan, you will see measurable progress — or we will keep working until you do.",
  },
];

const testimonials = [
  {
    text: "Summit Fitness changed my life. In just 12 weeks I lost 18 pounds and gained more confidence than I have felt in years. The trainers genuinely care about you.",
    name: "Marcus T.",
    meta: "Member since 2023",
    rating: 5,
  },
  {
    text: "I have tried three other gyms in this city. Nothing compares. The equipment is top-notch, the atmosphere is electric, and the nutrition coaching finally made everything click.",
    name: "Sofia R.",
    meta: "Personal Training Client",
    rating: 5,
  },
  {
    text: "As someone who was completely new to fitness, I was nervous. The team made me feel welcome from day one. Two months in and I am already seeing real results.",
    name: "James K.",
    meta: "Group Classes Member",
    rating: 5,
  },
];

export default function Home() {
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
      {/* ── HERO ──────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-content">
          <div className="hero-badge fade-in">
            <i className="fas fa-bolt" />
            <span>Your Peak Performance Starts Here</span>
          </div>

          <h1 className="hero-title fade-in fade-in-delay-1">
            Summit
            <span>Fitness</span>
          </h1>

          <p className="hero-subtitle fade-in fade-in-delay-2">
            Train Hard. Recover Smart. Live Strong.
          </p>

          <div className="hero-actions fade-in fade-in-delay-3">
            <Link href="/contact" className="btn-primary">
              <i className="fas fa-arrow-right" />
              Start Your Free Trial
            </Link>
            <Link href="/classes" className="btn-outline">
              Explore Programs
            </Link>
          </div>

          <div className="hero-stats fade-in fade-in-delay-4">
            {[
              { value: "500", suffix: "+", label: "Active Members" },
              { value: "12", suffix: "+", label: "Expert Coaches" },
              { value: "98", suffix: "%", label: "Satisfaction Rate" },
              { value: "8", suffix: "yr", label: "In Business" },
            ].map((stat, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div className="hero-stat-value">
                  {stat.value}<span>{stat.suffix}</span>
                </div>
                <div className="hero-stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURES ──────────────────────────── */}
      <section className="section" style={{ paddingTop: "3rem" }}>
        <div className="container">
          <div className="text-center fade-in">
            <div className="section-tag">Why Choose Us</div>
            <h2 className="section-title">Built for Serious Results</h2>
            <p className="section-subtitle mx-auto">
              Everything we do is designed around one goal — helping you achieve your personal best, faster and more sustainably.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f, i) => (
              <div key={i} className={`feature-card fade-in fade-in-delay-${i + 1}`}>
                <div className="feature-icon">
                  <i className={f.icon} />
                </div>
                <div className="feature-title">{f.title}</div>
                <p className="feature-desc">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BAND ──────────────────────────── */}
      <section
        style={{
          padding: "4rem 2rem",
          background: "linear-gradient(135deg, rgba(0,180,216,0.08) 0%, rgba(0,180,216,0.03) 100%)",
          borderTop: "1px solid rgba(0,180,216,0.12)",
          borderBottom: "1px solid rgba(0,180,216,0.12)",
        }}
      >
        <div className="container text-center">
          <div className="fade-in">
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
              Ready to Change Your Life?
            </h2>
            <p className="section-subtitle mx-auto" style={{ marginBottom: "2rem" }}>
              Join hundreds of members who have already transformed their bodies and mindset at Summit Fitness.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="/contact" className="btn-primary">
                <i className="fas fa-bolt" />
                Get Started Today
              </Link>
              <Link href="/trainers" className="btn-outline">
                Meet the Coaches
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="text-center fade-in">
            <div className="section-tag">Member Stories</div>
            <h2 className="section-title">Real People, Real Results</h2>
            <p className="section-subtitle mx-auto">
              Do not just take our word for it — hear from the members who live it every day.
            </p>
          </div>

          <div className="testimonials-grid">
            {testimonials.map((t, i) => (
              <div key={i} className={`testimonial-card fade-in fade-in-delay-${i + 1}`}>
                <div className="testimonial-stars">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <i key={j} className="fas fa-star" />
                  ))}
                </div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="testimonial-name">{t.name}</div>
                    <div className="testimonial-meta">{t.meta}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
