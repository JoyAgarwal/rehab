export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div className="footer-brand-name">NeuroRehab India</div>
            <div className="footer-brand-sub">International Patient Platform</div>
            <div className="footer-brand-desc">
              An independent international patient facilitation platform helping patients worldwide
              access advanced robotic neuro rehabilitation in India — with transparent guidance,
              verified hospital comparisons, and compassionate support.
            </div>
            <div className="footer-social">
              <a href="#" className="footer-social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="Twitter / X">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                </svg>
              </a>
              <a href="#" className="footer-social-link" aria-label="YouTube">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.41 19.1C5.12 19.56 12 19.56 12 19.56s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95 29 29 0 00.46-5.25 29 29 0 00-.46-5.48z" />
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
                </svg>
              </a>
            </div>
          </div>

          {/* Platform links */}
          <div>
            <div className="footer-col-title">Platform</div>
            <div className="footer-links">
              <a href="#about">About the Platform</a>
              <a href="#hospitals">Compare Hospitals</a>
              <a href="#conditions">Conditions</a>
              <a href="#technologies">Technologies</a>
              <a href="#how-it-works">How It Works</a>
            </div>
          </div>

          {/* Information links */}
          <div>
            <div className="footer-col-title">Information</div>
            <div className="footer-links">
              <a href="#why-india">Why India</a>
              <a href="#cost">Cost &amp; Affordability</a>
              <a href="#testimonials">Patient Stories</a>
              <a href="#faq">FAQ</a>
              <a href="#">Blog &amp; Resources</a>
            </div>
          </div>

          {/* Contact links */}
          <div>
            <div className="footer-col-title">Contact</div>
            <div className="footer-links">
              <a href="#contact">Get Free Guidance</a>
              <a href="#">WhatsApp Consultation</a>
              <a href="#">International Patients</a>
              <a href="#">Submit Medical Reports</a>
              <a href="#">Privacy Policy</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            &copy; {currentYear} NeuroRehab India. All rights reserved.
          </div>
          <div className="footer-disclaimer">
            Medical Disclaimer: This platform does not provide medical diagnosis, treatment, or
            clinical advice. All treatment decisions are made exclusively by licensed hospitals and
            qualified medical professionals. Information on this site is for educational purposes
            only.
          </div>
        </div>
      </div>
    </footer>
  )
}
