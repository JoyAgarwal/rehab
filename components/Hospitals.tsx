'use client'

import { useState, useMemo } from 'react'
import { hospitals, type Hospital } from '@/lib/data'
import Link from 'next/link'

const PinIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

export function HospitalCard({ hospital }: { hospital: Hospital }) {
  return (
    <div className="hospital-card reveal">
      <div className="hospital-card-header">
        <div className="hospital-card-header-bg" />
        <span
          className={`hospital-afford-badge ${
            hospital.affordability === 'excellent' ? 'afford-excellent' : 'afford-good'
          }`}
        >
          {hospital.affordabilityLabel}
        </span>
        <div className="hospital-name">{hospital.name}</div>
        <div className="hospital-city">
          <PinIcon />
          {hospital.city}, {hospital.state}
        </div>
        <span className={`accreditation-badge accreditation-${hospital.accreditation.toLowerCase()}`}>
          {hospital.accreditation} Accredited
        </span>
      </div>

      <div className="hospital-card-body">
        <div className="hospital-section-label">Robotic Technologies</div>
        <div className="hospital-techs">
          {hospital.technologies.map((t) => (
            <span className="hospital-tech" key={t}>
              {t}
            </span>
          ))}
        </div>

        <div className="hospital-section-label">Conditions Supported</div>
        <div className="hospital-conditions">
          {hospital.conditions.map((c) => (
            <span className="hospital-cond" key={c}>
              {c}
            </span>
          ))}
        </div>

        <div className="hospital-meta">
          <div className="hospital-meta-item">
            <div className="hospital-meta-key">Intl. Patients</div>
            <div className="hospital-meta-val">{hospital.internationalPatients}</div>
          </div>
          <div className="hospital-meta-item">
            <div className="hospital-meta-key">Best For</div>
            <div className="hospital-meta-val">{hospital.bestFor}</div>
          </div>
        </div>
      </div>

      <div className="hospital-card-footer">
        <Link
          href="/contact"
          className="btn-outline-teal"
          style={{ flex: 1, justifyContent: 'center' }}
        >
          Request Details
        </Link>
        <Link
          href="/contact"
          className="btn-primary"
          style={{ flex: 1, justifyContent: 'center', padding: '9px 16px', fontSize: '0.8rem' }}
        >
          Get Guidance
        </Link>
      </div>
    </div>
  )
}

export default function Hospitals() {
  const [condition, setCondition] = useState('')
  const [city, setCity] = useState('')
  const [tech, setTech] = useState('')

  const filtered = useMemo(() => {
    return hospitals.filter((h) => {
      const matchCondition = !condition || h.conditionKeys.includes(condition)
      const matchCity = !city || h.cityKey === city
      const matchTech = !tech || h.techKeys.includes(tech)
      return matchCondition && matchCity && matchTech
    })
  }, [condition, city, tech])

  return (
    <section id="hospitals" className="hospitals-bg">
      <div className="container">
        <div className="text-center reveal">
          <span className="section-label">Hospital Comparison</span>
          <h2 className="section-title">
            Compare India&apos;s Top Robotic Neuro Rehabilitation Centers
          </h2>
          <div className="divider divider-center" />
          <p className="section-subtitle section-subtitle-center">
            Transparent side-by-side comparison of verified rehabilitation hospitals across India.
            Filter by condition, city, or available technology to find your best match.
          </p>
        </div>

        {/* Filter bar */}
        <div className="filter-bar reveal">
          <label>Filter By:</label>

          <select
            className="filter-select"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
            aria-label="Filter by condition"
          >
            <option value="">All Conditions</option>
            <option value="stroke">Stroke</option>
            <option value="sci">Spinal Cord Injury</option>
            <option value="tbi">Traumatic Brain Injury</option>
            <option value="parkinsons">Parkinson&apos;s</option>
          </select>

          <select
            className="filter-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-label="Filter by city"
          >
            <option value="">All Cities</option>
            <option value="mumbai">Mumbai</option>
            <option value="delhi">Delhi</option>
            <option value="bangalore">Bangalore</option>
            <option value="hyderabad">Hyderabad</option>
            <option value="chennai">Chennai</option>
          </select>

          <select
            className="filter-select"
            value={tech}
            onChange={(e) => setTech(e.target.value)}
            aria-label="Filter by technology"
          >
            <option value="">All Technologies</option>
            <option value="exoskeleton">Exoskeleton</option>
            <option value="lokomat">Lokomat / Gait</option>
            <option value="armeo">Upper Limb Robotics</option>
            <option value="fes">FES Therapy</option>
            <option value="vr">VR Therapy</option>
          </select>
        </div>

        {/* Cards grid */}
        {filtered.length > 0 ? (
          <div className="hospitals-grid">
            {filtered.map((h) => (
              <HospitalCard key={h.id} hospital={h} />
            ))}
          </div>
        ) : (
          <div className="no-results">
            No hospitals match your current filters.{' '}
            <Link href="/contact">Contact us</Link> for personalized recommendations.
          </div>
        )}

        <div style={{ textAlign: 'center', marginTop: '40px' }} className="reveal">
          <Link href="/contact" className="btn-primary">
            Get Personalized Hospital Recommendations →
          </Link>
        </div>
      </div>
    </section>
  )
}
