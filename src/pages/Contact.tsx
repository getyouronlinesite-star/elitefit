import { useState, useEffect, type FormEvent } from "react";
import Footer from "@/components/Footer";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });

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

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <>
      {/* ── PAGE HERO ─────────────────────────── */}
      <section className="page-hero text-center">
        <div className="container">
          <div className="section-tag fade-in">Reach Out</div>
          <h1
            className="section-title fade-in fade-in-delay-1"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", marginBottom: "1rem" }}
          >
            Get In Touch
          </h1>
          <p className="section-subtitle mx-auto fade-in fade-in-delay-2">
            Questions, free trial requests, or just want to say hello — we are here and happy to help.
          </p>
        </div>
      </section>

      {/* ── CONTACT BODY ──────────────────────── */}
      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="container">
          <div className="contact-layout">
            {/* Form */}
            <div className="contact-form fade-in">
              {submitted ? (
                <div className="form-success">
                  <i className="fas fa-check-circle" />
                  <h3>Message Sent!</h3>
                  <p>
                    Thanks for reaching out. One of our coaches will get back to you within 24 hours.
                  </p>
                  <button
                    className="btn-outline"
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", message: "" }); }}
                    style={{ marginTop: "0.5rem" }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: "1.5rem" }}>
                    <h2 style={{ fontSize: "1.35rem", fontWeight: 700, color: "var(--foreground)", marginBottom: "0.35rem" }}>
                      Send Us a Message
                    </h2>
                    <p style={{ fontSize: "0.875rem", color: "var(--muted-foreground)" }}>
                      Fill out the form and we will be in touch shortly.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="form-group">
                      <label className="form-label" htmlFor="name">Full Name</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        className="form-input"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="email">Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        className="form-input"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="phone">Phone Number</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        className="form-input"
                        placeholder="+1 (555) 000-0000"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        className="form-input"
                        placeholder="Tell us about your goals or what you are looking for..."
                        value={form.message}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <button type="submit" className="btn-primary" style={{ width: "100%", justifyContent: "center" }}>
                      <i className="fas fa-paper-plane" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>

            {/* Info */}
            <div className="fade-in fade-in-delay-1">
              <div className="contact-info-title">We Would Love to Hear From You</div>
              <p className="contact-info-subtitle">
                Whether you are ready to join, have questions about a specific program, or just want to take a tour — our doors are open. Drop us a line or stop by.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="contact-item">
                  <div className="contact-item-icon">
                    <i className="fas fa-envelope" />
                  </div>
                  <div>
                    <div className="contact-item-label">Email</div>
                    <div className="contact-item-value">hello@summitfitness.com</div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <i className="fas fa-phone" />
                  </div>
                  <div>
                    <div className="contact-item-label">Phone</div>
                    <div className="contact-item-value">+1 (555) 000-1234</div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <i className="fas fa-map-marker-alt" />
                  </div>
                  <div>
                    <div className="contact-item-label">Location</div>
                    <div className="contact-item-value">128 Performance Ave, San Francisco, CA 94103</div>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-item-icon">
                    <i className="fas fa-clock" />
                  </div>
                  <div>
                    <div className="contact-item-label">Hours</div>
                    <div className="contact-item-value">
                      Mon–Fri 5am–11pm
                      <br />
                      Sat 6am–10pm &nbsp;|&nbsp; Sun 7am–8pm
                    </div>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div style={{ marginTop: "1.75rem" }}>
                <div
                  style={{
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    color: "var(--muted-foreground)",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    marginBottom: "0.75rem",
                  }}
                >
                  Follow Us
                </div>
                <div className="social-links">
                  {[
                    { icon: "fab fa-instagram", href: "#", label: "Instagram" },
                    { icon: "fab fa-facebook-f", href: "#", label: "Facebook" },
                    { icon: "fab fa-x-twitter", href: "#", label: "Twitter" },
                    { icon: "fab fa-youtube", href: "#", label: "YouTube" },
                    { icon: "fab fa-tiktok", href: "#", label: "TikTok" },
                  ].map((s, i) => (
                    <a key={i} href={s.href} className="social-link" aria-label={s.label}>
                      <i className={s.icon} />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
