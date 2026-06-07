import Link from 'next/link'
import { conditions } from '@/lib/data'

const iconMap: Record<string, React.ReactNode> = {
  stroke: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12l2 2 4-4" />
    </svg>
  ),
  spinal: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2L2 7v10l10 5 10-5V7z" />
    </svg>
  ),
  tbi: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18" />
    </svg>
  ),
  parkinsons: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" />
      <path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83" />
    </svg>
  ),
  mobility: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="22" y1="11" x2="16" y2="11" />
    </svg>
  ),
  surgical: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
  ms: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  cerebralpalsy: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="5" r="3" />
      <path d="M12 8v4m-4 4l4-4 4 4M8 20l1-4M16 20l-1-4" />
    </svg>
  ),
}

export default function Conditions() {
  return (
    <section id="conditions" className="conditions-bg">
      <div className="container">
        <div className="text-center reveal">
          <span className="section-label">Conditions We Support</span>
          <h2 className="section-title">
            Specialized Robotic Rehabilitation for Neurological Conditions
          </h2>
          <div className="divider divider-center" />
          <p className="section-subtitle section-subtitle-center">
            Advanced robotic therapies in India address a wide spectrum of neurological conditions.
            Find hospitals specialized in your specific diagnosis and recovery goals.
          </p>
        </div>

        <div className="conditions-grid">
          {conditions.map((c, i) => (
            <div
              className={`condition-card reveal${i % 3 !== 0 ? ` reveal-delay-${(i % 3)}` : ''}`}
              key={c.id}
            >
              <div className="cond-icon">{iconMap[c.icon]}</div>
              <div className="cond-title">{c.title}</div>
              <div className="cond-desc">{c.description}</div>
              <div className="cond-techs">
                {c.technologies.map((t) => (
                  <span className="cond-tech" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="cond-actions">
                <Link href="/technologies" className="btn-outline-teal">
                  Technologies →
                </Link>
                <Link href="/hospitals" className="btn-outline-teal">
                  Hospitals →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
