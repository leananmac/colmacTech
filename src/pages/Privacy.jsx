import { Link } from 'react-router-dom'
import { SectionHeading } from '../components/common/SectionHeading.jsx'
import { Button } from '../components/common/Button.jsx'

const PrivacyPage = () => {
  return (
    <div className="pb-24">
      <section className="container-gutter pt-28">
        <SectionHeading
          eyebrow="Legal"
          title="Privacy Policy"
          copy="How we collect, use, and protect your information."
        />
        <div className="mt-10 max-w-3xl space-y-4">
          <p className="text-slate-600 dark:text-gray-400 leading-relaxed">
            ColMac Tech respects your privacy. This page outlines our approach to data we collect when you use our website or contact us. We do not sell your personal information. Contact details you provide via forms or email are used only to respond to your inquiries and to deliver services you request.
          </p>
          <p className="mt-4 text-slate-600 dark:text-gray-400 leading-relaxed">
            We may update this policy from time to time. For questions, reach out at{' '}
            <a href="mailto:info@colmactech.com" className="text-brand hover:underline">info@colmactech.com</a>.
          </p>
        </div>
        <div className="mt-10">
          <Button as={Link} to="/contact">
            Contact us
          </Button>
        </div>
      </section>
    </div>
  )
}

export default PrivacyPage
