import { Mail, Phone, MapPin, Clock3, ExternalLink } from 'lucide-react'
import { contactInfo } from '../../utils/constants.js'

export const ContactInfo = () => {
  return (
    <aside className="rounded-3xl border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-slate-950/60 p-8">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Contact Info</p>
      <div className="mt-6 space-y-5 text-sm text-slate-700 dark:text-gray-300">
        <div className="flex items-start gap-3">
          <Mail className="mt-1 text-brand" size={18} />
          <div>
            <p className="text-gray-400">Email</p>
            <a href={`mailto:${contactInfo.email}`} className="text-slate-900 dark:text-white hover:text-brand">
              {contactInfo.email}
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="mt-1 text-brand" size={18} />
          <div>
            <p className="text-gray-400">Phone</p>
            <a href={`tel:${contactInfo.phone}`} className="text-slate-900 dark:text-white hover:text-brand">
              {contactInfo.phone}
            </a>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="mt-1 text-brand" size={18} />
          <div>
            <p className="text-gray-400">Location</p>
            <p className="text-slate-900 dark:text-white">{contactInfo.location}</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Clock3 className="mt-1 text-brand" size={18} />
          <div>
            <p className="text-gray-400">Hours</p>
            <p className="text-slate-900 dark:text-white">{contactInfo.hours}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-3 text-sm text-gray-300">
        <p className="text-xs uppercase tracking-[0.4em] text-gray-500">Social</p>
        <div className="flex flex-wrap gap-3">
          {contactInfo.socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 dark:border-white/10 px-4 py-2 text-xs text-slate-900 dark:text-white hover:border-brand hover:text-brand"
            >
              {social.label}
              <ExternalLink size={14} />
            </a>
          ))}
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 dark:border-white/10">
        <iframe
          title="ColMac Tech office location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.761831779675!2d32.58252057604652!3d0.3216810996850506!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbbfc015c94df%3A0x90a42068f7402490!2sKampala!5e0!3m2!1sen!2sug!4v1732700000000!5m2!1sen!2sug"
          width="100%"
          height="220"
          loading="lazy"
          allowFullScreen
          className="border-0"
        />
      </div>
    </aside>
  )
}


