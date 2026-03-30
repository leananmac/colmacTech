import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../../utils/constants.js'
import { SectionHeading } from '../common/SectionHeading.jsx'

export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="faq" className="container-gutter mt-24">
      <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Answers before you hop on a call."
          copy="Still unsure? Send us a note via the contact form, and we will respond within one business day."
        />
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = idx === activeIndex
            return (
              <div key={faq.question} className="rounded-3xl border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-white/5">
                <button
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                  onClick={() => setActiveIndex(isOpen ? -1 : idx)}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-semibold text-slate-900 dark:text-white">{faq.question}</span>
                  <ChevronDown className={`transition ${isOpen ? 'rotate-180 text-brand' : 'text-gray-500 dark:text-gray-400'}`} />
                </button>
                {isOpen && <p className="px-6 pb-6 text-sm text-gray-600 dark:text-gray-300">{faq.answer}</p>}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}


