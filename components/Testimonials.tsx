import { testimonials } from '@/lib/data'

export default function Testimonials() {
  return (
    <section id="testimonials" className="testimonials-bg">
      <div className="container">
        <div className="text-center reveal">
          <span className="section-label">Patient Stories</span>
          <h2 className="section-title">Recovery Journeys from Around the World</h2>
          <div className="divider divider-center" />
          <p className="section-subtitle section-subtitle-center">
            Real experiences from patients and families who accessed advanced robotic rehabilitation
            in India through our platform.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t, i) => (
            <div
              className={`testimonial-card reveal${i > 0 ? ` reveal-delay-${i}` : ''}`}
              key={t.name}
            >
              <span className="testimonial-quote">&ldquo;</span>
              <div className="testimonial-text">{t.text}</div>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-origin">{t.origin}</div>
                  <div className="stars">★★★★★</div>
                  <div className="testimonial-condition">
                    <span className="tag tag-teal" style={{ marginTop: '4px' }}>
                      {t.condition}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="testimonial-placeholder-note reveal" style={{ marginTop: '24px' }}>
          Experiences are representative. We protect patient privacy — names and details may be
          generalized at patient request.
        </p>
      </div>
    </section>
  )
}
