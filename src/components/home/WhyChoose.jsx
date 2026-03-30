import { ShieldCheck, Headphones, LockKeyhole, FileCheck2 } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading.jsx'
import { Card } from '../common/Card.jsx'
import { certifications, differentiators } from '../../utils/constants.js'

const iconPool = [ShieldCheck, Headphones, LockKeyhole, FileCheck2]

export const WhyChoose = () => {
  return (
    <section id="why-us" className="container-gutter mt-24">
      <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr]">
        <SectionHeading
          eyebrow="Why ColMac Tech"
          title="Enterprise rigor with East African urgency."
          copy="We are the partner organizations call when downtime is not an option. Certified engineers, transparent delivery, and relentless support keep your teams shipping."
        />

        <div className="grid gap-6 sm:grid-cols-2">
          {differentiators.map((item, idx) => {
            const Icon = iconPool[idx] ?? ShieldCheck
            return (
              <Card key={item.title} className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="rounded-2xl bg-brand/15 p-2 text-brand">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-slate-950/60 px-4 py-3">
                  <p className="text-2xl font-bold text-slate-900 dark:text-white">{item.metric}</p>
                  <p className="text-xs uppercase tracking-[0.4em] text-gray-600 dark:text-gray-400">{item.meta}</p>
                </div>
              </Card>
            )
          })}
        </div>
      </div>

      <div className="mt-12 rounded-3xl border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-slate-950/60 p-6">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Certifications</p>
        <div className="mt-4 flex flex-wrap gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.label}
              className="rounded-2xl border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-slate-950/50 px-5 py-3 text-sm text-slate-700 dark:text-gray-200"
            >
              <p className="font-semibold text-slate-900 dark:text-white">{cert.label}</p>
              <p className="text-xs text-gray-600 dark:text-gray-400">{cert.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


