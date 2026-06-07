import ContactForm from '@/components/ContactForm'

export default function ContactPage() {
  return (
    <div style={{ paddingTop: '40px' }}>
      <ContactForm 
        headline="Receive Personalized Hospital Recommendations" 
        subheadline="Share your condition, goals, budget, and medical reports to receive guidance on suitable rehabilitation centers."
      />
    </div>
  )
}
