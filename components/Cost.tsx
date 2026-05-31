const costRanges = [
  {
    name: 'Robotic Gait Training Program (4 weeks)',
    val: 'USD 3,500 – 7,500',
    note: 'Indicative range. Varies by center and program intensity.',
  },
  {
    name: 'Exoskeleton Rehabilitation Program (6 weeks)',
    val: 'USD 6,000 – 12,000',
    note: 'Indicative range. Includes assessment and follow-up sessions.',
  },
  {
    name: 'Comprehensive Neuro Rehab (8–12 weeks)',
    val: 'USD 10,000 – 22,000',
    note: 'Indicative range. Full multidisciplinary program with robotic sessions.',
  },
]

const costFeatures = [
  {
    title: 'Transparent Cost Estimates',
    desc: 'We provide honest, itemized cost breakdowns before you commit — no hidden fees, no surprises. Exact costs are confirmed directly with hospitals after reviewing your case.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    title: 'Accommodation & Living Support',
    desc: 'We assist with identifying suitable accommodation near the rehabilitation center — from hospital guest houses to serviced apartments and caregiver-friendly options.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: 'No Payment to Our Platform',
    desc: 'Our patient facilitation is completely free for patients. We are compensated through institutional partnerships. You pay only the hospital directly.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <line x1="12" y1="8" x2="12" y2="12" />
        <line x1="12" y1="16" x2="12.01" y2="16" />
      </svg>
    ),
  },
  {
    title: 'Flexible Program Options',
    desc: 'Programs can be customized in duration and intensity based on your rehabilitation goals and budget — from focused 2-week intensives to comprehensive long-term programs.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 11l3 3L22 4" />
        <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
      </svg>
    ),
  },
]

export default function Cost() {
  return (
    <section id="cost">
      <div className="container">
        <div className="text-center reveal">
          <span className="section-label">Cost &amp; Affordability</span>
          <h2 className="section-title">
            Advanced Rehabilitation at Genuinely Accessible Costs
          </h2>
          <div className="divider divider-center" />
        </div>

        <div className="cost-grid">
          {/* Left — pricing card */}
          <div className="cost-card reveal">
            <div className="cost-card-bg" />
            <div className="cost-headline">World-Class Care. Accessible Pricing.</div>
            <div className="cost-sub">
              India offers the same advanced robotic rehabilitation technologies as leading centers
              in the USA, UK, and Germany — often at 60–80% lower cost. Indicative ranges below.
              Final costs depend on diagnosis, duration, and specific program design.
            </div>
            <div className="cost-ranges">
              {costRanges.map((r) => (
                <div className="cost-range-item" key={r.name}>
                  <div className="cost-range-name">{r.name}</div>
                  <div className="cost-range-val">{r.val}</div>
                  <div className="cost-range-note">{r.note}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — feature list */}
          <div className="cost-features reveal reveal-delay-1">
            {costFeatures.map((f) => (
              <div className="cost-feature" key={f.title}>
                <div className="cost-feature-icon">{f.icon}</div>
                <div>
                  <div className="cost-feature-title">{f.title}</div>
                  <div className="cost-feature-desc">{f.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
