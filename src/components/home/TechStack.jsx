import { SectionHeading } from '../common/SectionHeading.jsx'
import { technologies } from '../../utils/constants.js'

export const TechStack = () => {
  return (
    <section id="technology" className="container-gutter mt-24">
      <div className="rounded-[32px] border border-slate-200 dark:border-white/5 bg-gradient-to-r from-slate-50 via-slate-100 to-slate-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-10">
        <SectionHeading
          eyebrow="Technology"
          title="We integrate seamlessly with your existing stack."
          copy="Open-source to enterprise, on-prem to cloud. Tooling is selected for longevity, security, and operator happiness."
        />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {technologies.map((tech) => (
            <div key={tech} className="rounded-2xl border border-slate-200 dark:border-white/5 bg-slate-50/80 dark:bg-white/5 px-4 py-3 text-sm text-slate-700 dark:text-gray-200">
              {tech}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


