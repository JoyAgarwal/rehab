export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg" />
      <div className="hero-grid-lines" />
      <div className="hero-orb hero-orb-1" />
      <div className="hero-orb hero-orb-2" />

      <div className="hero-inner">
        {/* Content */}
        <div className="hero-content">
          <div className="hero-badge reveal">
            <span className="hero-badge-dot" />
            Trusted International Patient Platform
          </div>

          <h1 className="hero-title reveal reveal-delay-1">
            Advanced <em>Robotic Neuro</em> Rehabilitation in India
          </h1>

          <p className="hero-sub reveal reveal-delay-2">
            Helping international patients compare leading neuro rehabilitation hospitals in India —
            for advanced, affordable, technology-driven recovery support tailored to your unique
            journey.
          </p>

          <div className="hero-cta-group reveal reveal-delay-3">
            <a href="#contact" className="btn-primary">
              <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.82 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.73 1.27h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.56a16 16 0 006.29 6.29l1.46-1.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z" />
              </svg>
              Get Free Guidance
            </a>
            <a href="#hospitals" className="btn-secondary">
              Compare Hospitals →
            </a>
          </div>

          <div className="hero-trust-row reveal reveal-delay-4">
            {[
              {
                label: 'Verified Hospitals',
                icon: (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                ),
              },
              {
                label: 'International Patients',
                icon: (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M2 20c0-4 4-7 10-7s10 3 10 7" />
                  </svg>
                ),
              },
              {
                label: 'Zero Facilitation Fee',
                icon: (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ),
              },
              {
                label: 'Robotic Technologies',
                icon: (
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <path d="M8 12h8M12 8v8" />
                  </svg>
                ),
              },
            ].map((item) => (
              <div className="hero-trust-item" key={item.label}>
                <div className="hero-trust-icon">{item.icon}</div>
                <span className="hero-trust-text">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
