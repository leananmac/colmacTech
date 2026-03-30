import { Link } from 'react-router-dom'
import { Button } from '../common/Button.jsx'
import { SectionHeading } from '../common/SectionHeading.jsx'
import { Card } from '../common/Card.jsx'
import { companyValues, teamStats } from '../../utils/constants.js'

export const AboutSection = () => {
  return (
    <section id="about" className="container-gutter mt-24">
      <div className="grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
        <div>
          <SectionHeading
            eyebrow="About"
            title="Rooted in Kampala, delivering globally."
            copy="ColMac Tech is a team of network architects, automation engineers, and SREs who have spent the last decade hardening connectivity across East and Central Africa."
          />
          <p className="mt-6 text-sm text-slate-600 dark:text-gray-400">
            We care deeply about measurable impact—latency shaved, packets secured, hours saved. Engagements are driven by
            data, automation-first principles, and empathy for the teams running the show day-to-day.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            {teamStats.map((stat) => (
              <div key={stat.label} className="rounded-2xl border border-slate-200 bg-slate-50 dark:border-white/5 dark:bg-white/10 px-4 py-3">
                <p className="text-2xl font-semibold text-slate-900 dark:text-white">{stat.value}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-600 dark:text-gray-400">{stat.label}</p>
              </div>
            ))}
          </div>
          <Button as="a" href="#team" className="mt-8">
            Meet the team
          </Button>
        </div>

        <div className="space-y-4">
          {companyValues.map((value) => (
            <Card key={value.title} className="space-y-2 border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-white/10">
              <p className="text-lg font-semibold text-slate-900 dark:text-white">{value.title}</p>
              <p className="text-sm text-slate-600 dark:text-gray-400">{value.copy}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}


