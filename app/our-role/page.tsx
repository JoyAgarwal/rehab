import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Our Role | NeuroRehab India',
  description: 'Understand our role in helping international patients find the right neuro rehabilitation hospital in India.',
}

export default function OurRolePage() {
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
      title: 'No Payment to Our Platform',
      desc: 'Our patient facilitation services carry no hidden charges. We are compensated through institutional partnerships, never at patient expense. You pay only the hospital directly.',
    },
  ]

  const coreRoles = [
    {
      title: 'Technology-First Approach',
      desc: 'We maintain detailed information on each hospital\'s robotic rehabilitation technologies—from exoskeletons and gait-training systems to AI-assisted therapies—helping you identify the most appropriate technology for your condition and recovery goals.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="2" y="3" width="20" height="14" rx="2" />
          <line x1="8" y1="21" x2="16" y2="21" />
          <line x1="12" y1="17" x2="12" y2="21" />
        </svg>
      ),
    },
    {
      title: 'Hospital Matching',
      desc: 'We assess your medical needs and connect you with the most suitable rehabilitation center based on clinical requirements, treatment goals, location preferences, and budget, while facilitating direct communication with the hospital\'s medical team.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      title: 'Visa & Travel Support',
      desc: 'We assist with medical invitation letters, visa documentation, and travel planning guidance to help ensure a smooth and stress-free treatment journey.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
    },
    {
      title: 'Hospital Assistance',
      desc: 'We connect you with the hospital\'s international patient desk and help coordinate clinical appointments, hospital admission, airport transfers, accommodation arrangements, daily stay requirements, and language interpretation services.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
        </svg>
      ),
    },
    {
      title: 'Ongoing Support',
      desc: 'We provide ongoing support and coordination throughout your hospital selection, treatment planning, and rehabilitation journey, ensuring you always have a point of contact when needed.',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
      ),
    },
  ]

  return (
    <>
      <section className="role-hero">
        <div className="container reveal">
          <h1 className="role-hero-title">A Trusted Bridge Between Patients &amp; India&apos;s Best Rehab Centers</h1>
          <p className="role-hero-sub">
            Helping patients identify the most suitable neuro-rehabilitation hospitals in India
            based on their condition, goals, technology requirements, and budget.
          </p>
        </div>
      </section>

      <section id="what-we-do" style={{ padding: '96px 0' }}>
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
              <span className="section-label">What We Do</span>
              <h2 className="section-title">
                How We Support Your Journey
              </h2>
              <div className="divider" />
              <p className="section-subtitle" style={{ marginBottom: '32px' }}>
                We exist because navigating international healthcare is overwhelming. We handle the logistics and guidance, while our verified partner hospitals manage your clinical care.
              </p>
              <div className="about-points">
                {coreRoles.map((p, i) => (
                  <div
                    className={`about-point-card reveal reveal-delay-${(i % 3) + 1}`}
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
    </>
  )
}
