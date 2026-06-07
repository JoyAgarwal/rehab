// StatsBand.tsx
export default function StatsBand() {
  const stats = [
    { num: '30', suffix: '+', label: 'Verified Advanced Rehab Centers Across India' },
    { num: '10', suffix: '+', label: 'Countries Assisted Worldwide' },
    { num: '15', suffix: '+', label: 'Robotic Rehabilitation Technologies' },
    { num: '1', suffix: 'hr', label: 'Response Time' },
  ]

  return (
    <div className="stats-band">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className={`stat-item reveal${i > 0 ? ` reveal-delay-${i}` : ''}`} key={s.label}>
            <div className="stat-num" style={s.num === '1' ? { fontFamily: 'var(--font-body)' } : undefined}>
              {s.num}
              <span>{s.suffix}</span>
            </div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
