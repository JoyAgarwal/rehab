// StatsBand.tsx
export default function StatsBand() {
  const stats = [
    { num: '50', suffix: '+', label: 'Verified Rehab Centers Across India' },
    { num: '30', suffix: '+', label: 'Countries Assisted Worldwide' },
    { num: '15', suffix: '+', label: 'Robotic Technologies Available' },
    { num: '24', suffix: 'h', label: 'Average Initial Response Time' },
  ]

  return (
    <div className="stats-band">
      <div className="stats-grid">
        {stats.map((s, i) => (
          <div className={`stat-item reveal${i > 0 ? ` reveal-delay-${i}` : ''}`} key={s.label}>
            <div className="stat-num">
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
