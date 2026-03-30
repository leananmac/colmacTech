import { SectionHeading } from '../components/common/SectionHeading.jsx'
import { ContactForm } from '../components/contact/ContactForm.jsx'
import { ContactInfo } from '../components/contact/ContactInfo.jsx'

const ContactPage = () => {
  return (
    <div className="pb-24">
      <section className="container-gutter pt-28">
        <SectionHeading
          eyebrow="Contact"
          title="Discuss your next milestone."
          copy="Tell us about the challenges you are facing—coverage gaps, scaling constraints, or automation backlogs. We will craft a scoped proposal within two business days."
        />
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
          <ContactForm />
          <ContactInfo />
        </div>
      </section>
    </div>
  )
}

export default ContactPage


