export default function About() {
  const features = [
    {
      num: '01',
      title: 'Independent Platform, Not a Hospital',
      desc: 'We are a neutral international patient facilitation platform — not affiliated with any single hospital. Our guidance is objective and patient-first.',
    },
    {
      num: '02',
      title: 'Transparent Hospital Comparison',
      desc: 'Compare verified rehabilitation centers side-by-side on technologies, costs, specialties, and patient services — with complete transparency.',
    },
    {
      num: '03',
      title: 'Personalized, End-to-End Support',
      desc: 'From your first inquiry to your final session, our team provides dedicated coordination including visa, travel, and medical documentation support.',
    },
    {
      num: '04',
      title: 'No Hidden Fees, Ethical Guidance',
      desc: 'Our patient facilitation services carry no hidden charges. We are compensated through institutional partnerships, never at patient expense.',
    },
  ]

  const points = [
    {
      title: 'For Patients & Caregivers Worldwide',
      desc: 'Whether you\'re in Africa, the Middle East, Europe, or North America — our bilingual support team helps you navigate every step of accessing care in India.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        </svg>
      ),
    },
    {
      title: 'Technology-First Approach',
      desc: 'We catalog every hospital\'s available robotic rehabilitation systems — from exoskeletons to AI-assisted therapy — so you can match technology to diagnosis.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      title: 'Verified, Quality-Assured Partners',
      desc: 'Every hospital in our network undergoes a rigorous verification process evaluating technology infrastructure, specialist credentials, and international patient services.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
  ]

  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left — dark card */}
          <div className="about-visual reveal">
            <div className="about-visual-bg" />
            <ul className="about-feature-list">
              {features.map((f) => (
                <li className="about-feature-item" key={f.num}>
                  <div className="about-feature-num">{f.num}</div>
                  <div className="about-feature-text">
                    <strong>{f.title}</strong>
                    <p>{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="about-disclaimer">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p>
                This platform does not provide medical diagnoses or treatment. All clinical decisions
                remain with licensed medical professionals at our partner institutions.
              </p>
            </div>
          </div>

          {/* Right — text + cards */}
          <div className="reveal reveal-delay-1">
            <span className="section-label">About the Platform</span>
            <h2 className="section-title">
              A Trusted Bridge Between Patients &amp; India&apos;s Best Rehab Centers
            </h2>
            <div className="divider" />
            <p className="section-subtitle" style={{ marginBottom: '32px' }}>
              We exist because navigating international healthcare is overwhelming. Especially when
              your loved one needs specialized robotic neuro rehabilitation and you&apos;re thousands
              of miles away.
            </p>
            <div className="about-points">
              {points.map((p, i) => (
                <div
                  className={`about-point-card reveal reveal-delay-${i + 1}`}
                  key={p.title}
                >
                  <div className="about-point-icon">{p.icon}</div>
                  <div>
                    <div className="about-point-title">{p.title}</div>
                    <div className="about-point-desc">{p.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
