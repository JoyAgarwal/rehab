import type { Metadata } from 'next'
import './globals.css'
import RevealObserver from '@/components/RevealObserver'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export const metadata: Metadata = {
  title: 'NeuroRehab India | Advanced Robotic Neuro Rehabilitation for International Patients',
  description:
    'Advanced Robotic Neuro Rehabilitation in India. Helping international patients compare leading neuro rehabilitation hospitals for affordable, technology-driven recovery.',
  keywords:
    'robotic neuro rehabilitation India, stroke rehabilitation India, exoskeleton rehab India, robotic gait training India, international neuro rehab India',
  openGraph: {
    title: 'NeuroRehab India | Advanced Robotic Neuro Rehabilitation',
    description:
      'Compare leading neuro rehabilitation hospitals in India. Advanced, affordable, technology-driven recovery for international patients.',
    type: 'website',
    locale: 'en_US',
    siteName: 'NeuroRehab India',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NeuroRehab India | Advanced Robotic Neuro Rehabilitation',
    description: 'Compare leading neuro rehabilitation hospitals in India for international patients.',
  },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Medical Disclaimer Banner */}
        <div className="disclaimer-banner">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>
            <strong>Medical Disclaimer:</strong> This platform does not provide medical treatment. All
            treatment decisions are made solely by licensed hospitals and qualified medical
            professionals.
          </span>
        </div>

        <Navbar />

        <main>
          {children}
        </main>

        <Footer />
        <WhatsAppFloat />

        {/* Global scroll-reveal observer */}
        <RevealObserver />
      </body>
    </html>
  )
}
