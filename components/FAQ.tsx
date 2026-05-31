'use client'

import { useState } from 'react'
import { faqs } from '@/lib/data'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const toggle = (i: number) => setOpenIndex(openIndex === i ? null : i)

  return (
    <section id="faq">
      <div className="container">
        <div className="text-center reveal">
          <span className="section-label">Frequently Asked Questions</span>
          <h2 className="section-title">Your Questions, Clearly Answered</h2>
          <div className="divider divider-center" />
        </div>

        <div className="faq-grid">
          {faqs.map((faq, i) => (
            <div
              key={faq.question}
              className={`faq-item reveal${i % 3 !== 0 ? ` reveal-delay-${i % 3}` : ''}${
                openIndex === i ? ' open' : ''
              }`}
            >
              <div className="faq-q" onClick={() => toggle(i)} role="button" tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && toggle(i)}
                aria-expanded={openIndex === i}
              >
                <span className="faq-q-text">{faq.question}</span>
                <div className="faq-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </div>
              </div>
              <div className="faq-a">
                <div className="faq-a-inner">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
