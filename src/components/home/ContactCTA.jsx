import { Link } from 'react-router-dom'
import { PhoneCall, Mail } from 'lucide-react'
import { Button } from '../common/Button.jsx'

export const ContactCTA = () => {
  return (
    <section className="container-gutter mt-24 mb-24">
      <div className="rounded-[32px] border border-slate-200 dark:border-white/5 bg-gradient-to-r from-brand to-red-400 p-10 text-slate-900 dark:text-white">
        <div className="grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-slate-700 dark:text-white/70">Ready to deploy</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl text-slate-900 dark:text-white">Let’s architect your next network milestone.</h2>
            <p className="mt-4 text-sm text-slate-700 dark:text-white/80">
              Share your requirements and we will craft a tailored scope covering deliverables, timelines, and pricing.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <Button as={Link} to="/contact" className="gap-2 bg-white text-brand hover:bg-white/90">
              <PhoneCall size={18} />
              Book consultation
            </Button>
            <Button as="a" href="mailto:info@colmactech.com" variant="secondary" className="border-white text-slate-900 dark:text-white">
              <Mail size={18} />
              Email brief
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}


