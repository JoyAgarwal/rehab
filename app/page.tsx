import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import StatsBand from '@/components/StatsBand'
import About from '@/components/About'
import Conditions from '@/components/Conditions'
import Technologies from '@/components/Technologies'
import WhyIndia from '@/components/WhyIndia'
import Hospitals from '@/components/Hospitals'
import HowItWorks from '@/components/HowItWorks'
import Cost from '@/components/Cost'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'
import ContactForm from '@/components/ContactForm'
import Footer from '@/components/Footer'
import WhatsAppFloat from '@/components/WhatsAppFloat'

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <StatsBand />
        <About />
        <Conditions />
        <Technologies />
        <WhyIndia />
        <Hospitals />
        <HowItWorks />
        <Cost />
        <Testimonials />
        <FAQ />
        <ContactForm />
      </main>

      <Footer />
      <WhatsAppFloat />
    </>
  )
}
