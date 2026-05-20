import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-logo">Summit<span>Fitness</span></div>
            <p className="footer-tagline">
              Your journey to peak performance starts here. Expert coaches, state-of-the-art equipment, and a community that pushes you further.
            </p>
            <div className="footer-contact-item">
              <i className="fas fa-envelope" />
              <span>hello@summitfitness.com</span>
            </div>
            <div className="footer-contact-item">
              <i className="fas fa-phone" />
              <span>+1 (555) 000-1234</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/classes">Our Programs</Link></li>
              <li><Link href="/trainers">Coaches</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <div className="footer-col-title">Programs</div>
            <ul className="footer-links">
              <li><a href="#">Personal Training</a></li>
              <li><a href="#">Group Classes</a></li>
              <li><a href="#">Nutrition Coaching</a></li>
              <li><a href="#">Membership Plans</a></li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <div className="footer-col-title">Hours</div>
            <ul className="footer-links">
              <li><a href="#">Mon – Fri: 5am – 11pm</a></li>
              <li><a href="#">Saturday: 6am – 10pm</a></li>
              <li><a href="#">Sunday: 7am – 8pm</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Summit Fitness. All rights reserved.
          </p>
          <div className="footer-socials">
            {[
              { icon: "fab fa-instagram", href: "#" },
              { icon: "fab fa-facebook-f", href: "#" },
              { icon: "fab fa-x-twitter", href: "#" },
              { icon: "fab fa-youtube", href: "#" },
              { icon: "fab fa-tiktok", href: "#" },
            ].map((s, i) => (
              <a key={i} href={s.href} className="social-link" aria-label="Social media">
                <i className={s.icon} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
