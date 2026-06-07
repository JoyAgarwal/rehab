import Hospitals from '@/components/Hospitals'
import Testimonials from '@/components/Testimonials'

export default function HospitalsPage() {
  return (
    <>
      <section className="hospitals-intro">
        <div className="container reveal">
          <span className="section-label">Hospital Comparison</span>
          <h1 className="section-title">World-Class Neuro-Rehabilitation At Globally Competitive Costs</h1>
          <p className="section-subtitle section-subtitle-center" style={{ marginBottom: '32px' }}>
            India combines advanced rehabilitation technology, internationally experienced specialists, 
            and significantly lower treatment costs, making it one of the world&apos;s leading destinations 
            for neuro-rehabilitation.
          </p>
          
          <div className="about-points" style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', textAlign: 'left' }}>
            <div className="about-point-card" style={{ padding: '16px' }}>
              <div className="about-point-icon" style={{ width: '32px', height: '32px' }}>
                <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', stroke: 'var(--teal)', fill: 'none', strokeWidth: '2' }}>
                  <line x1="12" y1="1" x2="12" y2="23" />
                  <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
                </svg>
              </div>
              <div>
                <div className="about-point-title" style={{ fontSize: '0.85rem' }}>Cost affordability</div>
              </div>
            </div>
            <div className="about-point-card" style={{ padding: '16px' }}>
              <div className="about-point-icon" style={{ width: '32px', height: '32px' }}>
                <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', stroke: 'var(--teal)', fill: 'none', strokeWidth: '2' }}>
                  <rect x="2" y="3" width="20" height="14" rx="2" />
                  <line x1="8" y1="21" x2="16" y2="21" />
                  <line x1="12" y1="17" x2="12" y2="21" />
                </svg>
              </div>
              <div>
                <div className="about-point-title" style={{ fontSize: '0.85rem' }}>Advanced technology</div>
              </div>
            </div>
            <div className="about-point-card" style={{ padding: '16px' }}>
              <div className="about-point-icon" style={{ width: '32px', height: '32px' }}>
                <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', stroke: 'var(--teal)', fill: 'none', strokeWidth: '2' }}>
                  <circle cx="12" cy="8" r="4" />
                  <path d="M2 20c0-4 4-7 10-7s10 3 10 7" />
                </svg>
              </div>
              <div>
                <div className="about-point-title" style={{ fontSize: '0.85rem' }}>International support</div>
              </div>
            </div>
            <div className="about-point-card" style={{ padding: '16px' }}>
              <div className="about-point-icon" style={{ width: '32px', height: '32px' }}>
                <svg viewBox="0 0 24 24" style={{ width: '16px', height: '16px', stroke: 'var(--teal)', fill: 'none', strokeWidth: '2' }}>
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <div>
                <div className="about-point-title" style={{ fontSize: '0.85rem' }}>Trusted partners</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ paddingTop: '0px' }}>
        <Hospitals />
      </div>

      <Testimonials />
    </>
  )
}
