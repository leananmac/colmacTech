import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading.jsx'
import { Card } from '../common/Card.jsx'
import { portfolioProjects } from '../../utils/constants.js'

export const Portfolio = () => {
  return (
    <section id="portfolio" className="container-gutter mt-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
        <SectionHeading
          eyebrow="Case studies"
          title="Proof in production."
          copy="Representative engagements across telecom, finance, logistics, and the public sector."
        />
        <a
          href="mailto:info@colmactech.com?subject=Portfolio%20request"
          className="inline-flex items-center text-sm font-semibold text-brand hover:text-brand dark:hover:text-white"
        >
          Request full portfolio
          <ArrowUpRight size={16} className="ml-2" />
        </a>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {portfolioProjects.map((project) => (
          <Card key={project.title} className="flex flex-col gap-4 border-slate-200 dark:border-white/5">
              <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Engagement</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{project.title}</h3>
            </div>
            <p className="text-sm text-slate-700 dark:text-gray-300">{project.outcome}</p>
            <div className="grid gap-3 sm:grid-cols-3">
              {project.metrics.map((metric) => (
                <div key={metric} className="rounded-2xl border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-slate-950/40 px-4 py-3 text-xs text-slate-700 dark:text-gray-300">
                  {metric}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}


