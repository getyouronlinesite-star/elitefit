import { useEffect } from "react";
import { Link } from "wouter";
import Footer from "@/components/Footer";

const programs = [
  {
    icon: "fas fa-user-check",
    title: "Personal Training",
    tags: ["1-on-1", "Custom Plan", "All Levels"],
    desc: "Get a fully personalized program built around your goals, schedule, and current fitness level. Your dedicated coach tracks every session, adjusts in real time, and keeps you accountable every step of the way. Whether you are a first-timer or an athlete, we meet you where you are.",
    highlights: ["Goal assessment & body composition analysis", "Weekly program adjustments", "Unlimited coach messaging"],
  },
  {
    icon: "fas fa-fire",
    title: "Group Classes",
    tags: ["HIIT", "Yoga", "CrossFit"],
    desc: "From high-intensity interval training that torches calories, to CrossFit that builds functional power, to yoga sessions that restore and lengthen — our group schedule has something for every energy level. Classes run 7 days a week with beginner, intermediate, and advanced tracks.",
    highlights: ["20+ classes per week", "Beginner to advanced tracks", "Small groups, big energy"],
  },
  {
    icon: "fas fa-apple-alt",
    title: "Nutrition Coaching",
    tags: ["Meal Planning", "Macros", "Lifestyle"],
    desc: "Training is only half the equation. Our certified nutrition coaches help you understand what to eat, when to eat it, and why it matters — without rigid diets or unsustainable restrictions. Build habits that support your goals long after you leave the gym.",
    highlights: ["Personalized macro targets", "Weekly check-ins & meal reviews", "Grocery guides & recipe library"],
  },
  {
    icon: "fas fa-id-card",
    title: "Membership Plans",
    tags: ["Flexible", "No Lock-In", "Family Options"],
    desc: "Choose a membership that fits your life. Month-to-month, annual, family plans, and student discounts are all available. Every membership includes full gym access, group class credits, and a free onboarding session with one of our coaches to set you up for success.",
    highlights: ["Month-to-month & annual options", "Free onboarding session included", "Guest passes + family add-ons"],
  },
];

export default function Classes() {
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
          <div className="section-tag fade-in">What We Offer</div>
          <h1 className="section-title fade-in fade-in-delay-1" style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", marginBottom: "1rem" }}>
            Our Programs
          </h1>
          <p className="section-subtitle mx-auto fade-in fade-in-delay-2">
            Structured programs built by experts to help you train smarter, eat better, and live stronger — whatever your starting point.
          </p>
        </div>
      </section>

      {/* ── PROGRAMS GRID ─────────────────────── */}
      <section className="section" style={{ paddingTop: "2rem" }}>
        <div className="container">
          <div className="classes-grid">
            {programs.map((prog, i) => (
              <div key={i} className={`class-card fade-in fade-in-delay-${(i % 2) + 1}`}>
                <div className="class-icon">
                  <i className={prog.icon} />
                </div>
                <div className="class-title">{prog.title}</div>
                <div className="class-tags">
                  {prog.tags.map((tag) => (
                    <span key={tag} className="class-tag">{tag}</span>
                  ))}
                </div>
                <p className="class-desc">{prog.desc}</p>
                <ul style={{ listStyle: "none", marginBottom: "1.5rem" }}>
                  {prog.highlights.map((h, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "0.6rem",
                        fontSize: "0.865rem",
                        color: "var(--muted-foreground)",
                        marginBottom: "0.45rem",
                      }}
                    >
                      <i className="fas fa-check" style={{ color: "var(--primary)", fontSize: "0.75rem", flexShrink: 0 }} />
                      {h}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className="btn-outline" style={{ alignSelf: "flex-start" }}>
                  Learn More
                  <i className="fas fa-arrow-right" style={{ fontSize: "0.8rem" }} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ────────────────────────── */}
      <section
        className="section"
        style={{
          background: "linear-gradient(135deg, rgba(0,180,216,0.07) 0%, rgba(0,180,216,0.02) 100%)",
          borderTop: "1px solid rgba(0,180,216,0.1)",
        }}
      >
        <div className="container text-center">
          <div className="fade-in">
            <h2 className="section-title" style={{ marginBottom: "0.75rem" }}>
              Not Sure Where to Start?
            </h2>
            <p className="section-subtitle mx-auto" style={{ marginBottom: "2rem" }}>
              Book a free 30-minute consultation with one of our coaches. We will assess your goals and recommend the right program for you.
            </p>
            <Link href="/contact" className="btn-primary">
              <i className="fas fa-calendar-check" />
              Book Free Consultation
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
