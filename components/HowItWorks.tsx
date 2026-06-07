const steps = [
  {
    num: '1',
    title: 'Share Your Case',
    desc: 'Upload your medical reports, diagnosis summary, and rehabilitation goals. Our team reviews within 24 hours.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    num: '2',
    title: 'Receive Recommendations',
    desc: 'We match your condition, goals, and budget to the most suitable hospitals from our verified network.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    num: '3',
    title: 'Discuss & Decide',
    desc: 'Connect directly with hospital teams to review treatment plans, technology, and cost estimates before committing.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
      </svg>
    ),
  },
  {
    num: '4',
    title: 'Travel & Recover',
    desc: 'Arrive in India with full coordination support — visa, accommodation, airport transfer, and ongoing patient assistance.',
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14M12 5l7 7-7 7" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works">
      <div className="container">
        <div className="text-center reveal">
          <span className="section-label">How It Works</span>
          <h2 className="section-title">Your Journey to Recovery in Four Simple Steps</h2>
          <div className="divider divider-center" />
          <p className="section-subtitle section-subtitle-center">
            Getting started is straightforward. Our patient coordinators guide you every step of the
            way — from your first inquiry to your first session in India.
          </p>
        </div>

        <div className="steps-grid">
          <div className="steps-connector" />
          {steps.map((step, i) => (
            <div
              className={`step-item reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
              key={step.num}
            >
              <div className="step-num">
                {step.num}
                <div className="step-icon">{step.icon}</div>
              </div>
              <div className="step-title">{step.title}</div>
              <div className="step-desc">{step.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
