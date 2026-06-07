import { whyItems } from '@/lib/data'
import Link from 'next/link'

const iconMap: Record<string, React.ReactNode> = {
  shield: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2L2 7v10l10 5 10-5V7z" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M6 20v-2a6 6 0 0112 0v2" />
    </svg>
  ),
  dollar: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  ),
  chat: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  ),
  home: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
}

export default function WhyIndia() {
  return (
    <section id="why-india" className="why-india">
      <div className="why-india-bg" />
      <div className="container">
        <div className="why-inner">
          {/* Left */}
          <div className="reveal">
            <span
              className="section-label"
              style={{ background: 'rgba(13,148,136,0.2)', color: 'var(--teal-light)', fontSize: '0.9rem', padding: '6px 18px' }}
            >
              Why Choose India
            </span>
            <h2 className="why-title">
              World-Class Robotic Rehabilitation at Accessible Costs
            </h2>
            <div className="divider" />
            <p className="why-sub">
              India has emerged as a globally recognized destination for advanced neurological
              rehabilitation — combining internationally trained specialists, state-of-the-art
              robotic technologies, and cost structures that make world-class care genuinely
              accessible.
            </p>
            <div style={{ marginTop: '36px' }}>
              <Link href="/hospitals" className="btn-primary">
                Explore Hospitals →
              </Link>
            </div>
          </div>

          {/* Right — items grid */}
          <div className="why-grid reveal reveal-delay-1">
            {whyItems.map((item) => (
              <div className="why-item" key={item.title}>
                <div className="why-icon">{iconMap[item.icon]}</div>
                <div>
                  <div className="why-item-title">{item.title}</div>
                  <div className="why-item-desc">{item.description}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
