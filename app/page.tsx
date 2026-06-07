import Hero from '@/components/Hero'
import StatsBand from '@/components/StatsBand'
import HowItWorks from '@/components/HowItWorks'
import WhyIndia from '@/components/WhyIndia'
import FAQ from '@/components/FAQ'
import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsBand />
      <HowItWorks />
      <WhyIndia />

      <section className="nav-buttons-section">
        <div className="container text-center">
          <Link href="/conditions" className="btn-outline-teal" style={{ width: '220px', marginRight: '16px', marginBottom: '16px', display: 'inline-block' }}>
            Explore Conditions
          </Link>
          <Link href="/hospitals" className="btn-primary" style={{ width: '220px', marginBottom: '16px', display: 'inline-block' }}>
            Explore Hospitals →
          </Link>
        </div>
      </section>

      <FAQ />
    </>
  )
}
