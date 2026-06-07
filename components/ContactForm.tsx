'use client'

import { useState, useRef, type FormEvent, type ChangeEvent } from 'react'

interface FormState {
  fullName: string
  country: string
  condition: string
  patientAge: string
  preferredCity: string
  budget: string
  whatsapp: string
  email: string
  description: string
}

interface FormErrors {
  [key: string]: string
}

const INITIAL: FormState = {
  fullName: '',
  country: '',
  condition: '',
  patientAge: '',
  preferredCity: '',
  budget: '',
  whatsapp: '',
  email: '',
  description: '',
}

function validate(data: FormState): FormErrors {
  const errors: FormErrors = {}
  if (!data.fullName.trim() || data.fullName.trim().length < 2)
    errors.fullName = 'Please enter your full name.'
  if (!data.country.trim()) errors.country = 'Please enter your country.'
  if (!data.condition) errors.condition = 'Please select a condition.'
  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = 'Please enter a valid email address.'
  return errors
}

interface ContactFormProps {
  headline?: string
  subheadline?: string
}

export default function ContactForm({ headline, subheadline }: ContactFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL)
  const [errors, setErrors] = useState<FormErrors>({})
  const [files, setFiles] = useState<FileList | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [apiError, setApiError] = useState('')
  const fileInputRef = useRef<HTMLInputElement>(null)

  const update = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => { const n = { ...prev }; delete n[name]; return n })
  }

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFiles(e.target.files)
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setApiError('')

    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json()
      if (data.success) {
        setSubmitted(true)
        setForm(INITIAL)
        setFiles(null)
        if (fileInputRef.current) fileInputRef.current.value = ''
        // Auto-hide success after 8s
        setTimeout(() => setSubmitted(false), 8000)
      } else {
        setApiError(data.message || 'Something went wrong. Please try again.')
      }
    } catch {
      setApiError('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const contactItems = [
    {
      title: 'Response Within 24 Hours',
      text: 'Our coordinators review every inquiry promptly',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      title: 'WhatsApp Support Available',
      text: 'Connect instantly via WhatsApp for faster coordination',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 014.82 12a19.79 19.79 0 01-3.07-8.67A2 2 0 013.73 1.27h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L7.91 8.56a16 16 0 006.29 6.29l1.46-1.46a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z" />
        </svg>
      ),
    },
    {
      title: 'Completely Confidential',
      text: 'Your medical information is handled with strict privacy',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      ),
    },
    {
      title: 'Zero Facilitation Fees',
      text: 'Our guidance is completely free for patients',
      icon: (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <line x1="12" y1="1" x2="12" y2="23" />
          <path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
        </svg>
      ),
    },
  ]

  return (
    <section id="contact" className="contact-section">
      <div className="contact-bg" />
      <div className="container">
        <div className="contact-inner">
          {/* Left — info */}
          <div className="reveal">
            <span
              className="section-label"
              style={{ background: 'rgba(13,148,136,0.2)', color: 'var(--teal-light)' }}
            >
              Get Free Guidance
            </span>
            <h2 className="contact-info-title">
              {headline || 'Receive Personalized Hospital Recommendations'}
            </h2>
            <p className="contact-info-sub">
              {subheadline ||
                'Share your condition, goals, budget, and medical reports to receive guidance on suitable rehabilitation centers.'}
            </p>
            <div className="contact-info-items">
              {contactItems.map((item) => (
                <div className="contact-info-item" key={item.title}>
                  <div className="contact-info-icon">{item.icon}</div>
                  <div>
                    <div className="contact-info-item-title">{item.title}</div>
                    <div className="contact-info-item-text">{item.text}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — form */}
          <div className="contact-form-card reveal reveal-delay-1">
            <div className="form-title">Get Personalized Hospital Recommendations</div>
            <div className="form-subtitle">
              Share your details and we&apos;ll match you with the most suitable centers
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                {/* Full Name */}
                <div className="form-group">
                  <label className="form-label" htmlFor="fullName">Full Name *</label>
                  <input
                    id="fullName" name="fullName" type="text"
                    className="form-input" placeholder="Your full name"
                    value={form.fullName} onChange={update} required
                  />
                  {errors.fullName && <span className="form-error">{errors.fullName}</span>}
                </div>

                {/* Country */}
                <div className="form-group">
                  <label className="form-label" htmlFor="country">Country *</label>
                  <input
                    id="country" name="country" type="text"
                    className="form-input" placeholder="Your country"
                    value={form.country} onChange={update} required
                  />
                  {errors.country && <span className="form-error">{errors.country}</span>}
                </div>

                {/* Condition */}
                <div className="form-group">
                  <label className="form-label" htmlFor="condition">Condition / Diagnosis *</label>
                  <select
                    id="condition" name="condition" className="form-select"
                    value={form.condition} onChange={update} required
                  >
                    <option value="">Select condition</option>
                    <option>Stroke</option>
                    <option>Spinal Cord Injury</option>
                    <option>Traumatic Brain Injury</option>
                    <option>Parkinson&apos;s Disease</option>
                    <option>Multiple Sclerosis</option>
                    <option>Cerebral Palsy</option>
                    <option>Post-Surgical Recovery</option>
                    <option>Other Neurological Condition</option>
                  </select>
                  {errors.condition && <span className="form-error">{errors.condition}</span>}
                </div>

                {/* Age */}
                <div className="form-group">
                  <label className="form-label" htmlFor="patientAge">Patient Age</label>
                  <input
                    id="patientAge" name="patientAge" type="number"
                    className="form-input" placeholder="Age in years"
                    min={1} max={120} value={form.patientAge} onChange={update}
                  />
                </div>

                {/* Preferred city */}
                <div className="form-group">
                  <label className="form-label" htmlFor="preferredCity">Preferred City in India</label>
                  <select
                    id="preferredCity" name="preferredCity" className="form-select"
                    value={form.preferredCity} onChange={update}
                  >
                    <option value="">No preference</option>
                    <option>Mumbai</option>
                    <option>Delhi / NCR</option>
                    <option>Bangalore</option>
                    <option>Hyderabad</option>
                    <option>Chennai</option>
                    <option>Pune</option>
                    <option>Open to Suggestions</option>
                  </select>
                </div>

                {/* Budget */}
                <div className="form-group">
                  <label className="form-label" htmlFor="budget">Approximate Budget (USD)</label>
                  <select
                    id="budget" name="budget" className="form-select"
                    value={form.budget} onChange={update}
                  >
                    <option value="">Not sure yet</option>
                    <option>Under $5,000</option>
                    <option>$5,000 – $10,000</option>
                    <option>$10,000 – $20,000</option>
                    <option>$20,000 – $40,000</option>
                    <option>Above $40,000</option>
                  </select>
                </div>

                {/* WhatsApp */}
                <div className="form-group">
                  <label className="form-label" htmlFor="whatsapp">WhatsApp Number</label>
                  <input
                    id="whatsapp" name="whatsapp" type="tel"
                    className="form-input" placeholder="+1 234 567 8900"
                    value={form.whatsapp} onChange={update}
                  />
                </div>

                {/* Email */}
                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address *</label>
                  <input
                    id="email" name="email" type="email"
                    className="form-input" placeholder="your@email.com"
                    value={form.email} onChange={update} required
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </div>

                {/* Description */}
                <div className="form-group form-full">
                  <label className="form-label" htmlFor="description">Brief Description of Your Case</label>
                  <textarea
                    id="description" name="description" className="form-textarea"
                    placeholder="Please share any relevant details: time since diagnosis, current mobility level, previous rehabilitation, specific goals, or questions you have..."
                    value={form.description} onChange={update}
                  />
                </div>

                {/* File upload */}
                <div className="form-group form-full">
                  <label className="form-label">Upload Medical Reports (Optional)</label>
                  <div
                    className="form-upload"
                    onClick={() => fileInputRef.current?.click()}
                    onKeyDown={(e) => e.key === 'Enter' && fileInputRef.current?.click()}
                    role="button"
                    tabIndex={0}
                    aria-label="Upload medical reports"
                  >
                    <div className="form-upload-icon">
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <polyline points="16 16 12 12 8 16" />
                        <line x1="12" y1="12" x2="12" y2="21" />
                        <path d="M20.39 18.39A5 5 0 0018 9h-1.26A8 8 0 103 16.3" />
                      </svg>
                    </div>
                    <div className="form-upload-text">
                      <strong>
                        {files && files.length > 0
                          ? `${files.length} file${files.length > 1 ? 's' : ''} selected`
                          : 'Click to upload'}
                      </strong>
                      {(!files || files.length === 0) && (
                        <> or drag and drop<br />
                          <span style={{ fontSize: '0.72rem' }}>
                            PDF, JPG, PNG — Medical reports, imaging, discharge summaries
                          </span>
                        </>
                      )}
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      style={{ display: 'none' }}
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleFileChange}
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              {/* API-level error */}
              {apiError && (
                <div style={{
                  background: '#FEF2F2', border: '1px solid #FECACA',
                  borderRadius: 'var(--radius-sm)', padding: '12px 16px',
                  fontSize: '0.83rem', color: '#DC2626', marginTop: '12px'
                }}>
                  {apiError}
                </div>
              )}

              {/* Success message */}
              {submitted && (
                <div className="form-success">
                  ✓ Your inquiry has been submitted! Our team will contact you within 24 hours.
                </div>
              )}

              <button
                type="submit"
                className="form-submit"
                disabled={submitting}
              >
                {submitting ? 'Submitting…' : 'Get Personalized Hospital Recommendations →'}
              </button>

              <div className="form-disclaimer">
                By submitting, you agree to be contacted by our team. Your information is never
                shared without consent. This platform does not provide medical advice.
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
