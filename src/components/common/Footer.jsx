import { Link } from 'react-router-dom'
import { ArrowUp, Send } from 'lucide-react'
import { contactInfo, navLinks } from '../../utils/constants.js'
import { Button } from './Button.jsx'
import { getYear } from '../../utils/helpers.js'

export const Footer = () => {
  return (
    <footer className="mt-24 border-t border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-slate-950">
      <div className="container-gutter grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            <span className="text-brand">ColMac</span> Tech
          </p>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
            Enterprise-grade network engineering, automation, and support rooted in East African expertise.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Quick Links</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-gray-300">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-brand dark:hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy" className="transition hover:text-brand dark:hover:text-white">
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-gray-300">
            <li>{contactInfo.email}</li>
            <li>{contactInfo.phone}</li>
            <li>{contactInfo.location}</li>
            <li>{contactInfo.hours}</li>
          </ul>
          <div className="mt-4 flex gap-3 text-sm text-gray-600 dark:text-gray-400">
            {contactInfo.socials.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.label} (opens in new tab)`} className="hover:text-brand dark:hover:text-white">
                {social.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Stay Updated</p>
          <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">Monthly tactics on MikroTik, automation, and resilience.</p>
          <form
            className="mt-4 flex flex-col gap-3"
            onSubmit={(e) => e.preventDefault()}
            aria-label="Newsletter signup"
          >
            <label htmlFor="newsletter" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter"
              type="email"
              placeholder="email@company.com"
              className="rounded-full border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-slate-950/60 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-gray-500 focus:border-brand focus:ring-brand"
            />
            <Button type="submit" className="w-full justify-center gap-2" aria-label="Subscribe to newsletter">
              Subscribe
              <Send size={16} />
            </Button>
          </form>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-white/5 py-4 text-center text-xs text-gray-500 dark:text-gray-400">
        © {getYear()} ColMac Tech. All rights reserved.
      </div>

      <Button
        variant="ghost"
        className="fixed bottom-6 right-6 hidden shadow-lg md:inline-flex"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
      >
        Back to top
        <ArrowUp size={16} className="ml-1" />
      </Button>
    </footer>
  )
}

