import { technologies } from '@/lib/data'

const techIcons: Record<string, React.ReactNode> = {
  gait: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
    </svg>
  ),
  exoskeleton: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="6" y="2" width="12" height="8" rx="2" />
      <path d="M6 10v4M18 10v4M6 14H4a2 2 0 00-2 2v4h6v-4a2 2 0 00-2-2zM18 14h2a2 2 0 012 2v4h-6v-4a2 2 0 012-2z" />
    </svg>
  ),
  upper: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="12" r="1" />
      <circle cx="15" cy="12" r="1" />
      <path d="M7.5 7.5c-1.5 1-2.5 2.5-2.5 4.5s1 3.5 2.5 4.5M16.5 7.5c1.5 1 2.5 2.5 2.5 4.5s-1 3.5-2.5 4.5" />
    </svg>
  ),
  balance: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  fes: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" />
      <polyline points="16 6 12 2 8 6" />
      <line x1="12" y1="2" x2="12" y2="15" />
    </svg>
  ),
  neuromod: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" />
      <path d="M8 12s2 3 4 3 4-3 4-3" />
      <path d="M9 9h.01M15 9h.01" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 9h6M9 12h6M9 15h4" />
    </svg>
  ),
  vr: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
    </svg>
  ),
}

export default function Technologies() {
  return (
    <section id="technologies">
      <div className="container">
        <div className="text-center reveal">
          <span className="section-label">Robotic Technologies</span>
          <h2 className="section-title">
            Cutting-Edge Rehabilitation Technologies Available in India
          </h2>
          <div className="divider divider-center" />
          <p className="section-subtitle section-subtitle-center">
            India&apos;s top rehabilitation centers offer the same — and often more advanced —
            robotic systems as leading centers in the US, UK, and Europe, at significantly more
            accessible costs.
          </p>
        </div>

        <div className="tech-grid">
          {technologies.map((tech, i) => (
            <div
              className={`tech-card reveal${i % 4 !== 0 ? ` reveal-delay-${i % 4}` : ''}`}
              key={tech.id}
              style={
                tech.dark
                  ? {
                      background: 'linear-gradient(135deg, var(--navy) 0%, #1a4a82 100%)',
                      borderColor: 'transparent',
                    }
                  : undefined
              }
            >
              <div className="tech-card-bg" />
              <div
                className="tech-num"
                style={tech.dark ? { color: 'rgba(255,255,255,0.1)' } : undefined}
              >
                {tech.num}
              </div>
              <div
                className="tech-icon"
                style={
                  tech.dark
                    ? { background: 'rgba(255,255,255,0.1)', color: 'var(--teal-light)' }
                    : { color: 'var(--teal)' }
                }
              >
                {techIcons[tech.id]}
              </div>
              <div className="tech-name" style={tech.dark ? { color: 'white' } : undefined}>
                {tech.name}
              </div>
              <div
                className="tech-desc"
                style={tech.dark ? { color: 'rgba(255,255,255,0.65)' } : undefined}
              >
                {tech.description}
              </div>
              <span
                className="tech-tag"
                style={
                  tech.dark
                    ? {
                        background: 'rgba(13,148,136,0.25)',
                        color: 'var(--teal-light)',
                        borderColor: 'rgba(13,148,136,0.3)',
                      }
                    : undefined
                }
              >
                {tech.tags}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
