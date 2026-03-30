import { SectionHeading } from '../common/SectionHeading.jsx'
import { Card } from '../common/Card.jsx'
import { teamMembers } from '../../utils/constants.js'
import { Linkedin, Mail } from 'lucide-react'

export const Team = () => {
  return (
    <section id="team" className="container-gutter mt-24">
      <SectionHeading
        eyebrow="Our Team"
        title="The engineers behind every deployment."
        copy="Certified specialists with deep expertise in network engineering, automation, and cloud infrastructure. We combine technical mastery with a commitment to measurable outcomes."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <Card key={member.name} className="group flex flex-col overflow-hidden border-slate-200 dark:border-white/5 bg-slate-50 dark:bg-slate-950/70">
            {/* Professional headshot frame – portrait ratio, clean border, subtle hover */}
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-slate-200 dark:bg-slate-800">
              {/* Thin frame line for a polished look */}
              <div className="absolute inset-0 z-10 rounded-t-3xl ring-1 ring-inset ring-slate-300/50 dark:ring-white/10 pointer-events-none" aria-hidden />
              {/* Image – face-focused crop, subtle zoom on hover */}
              <img
                src={member.image}
                alt={member.name}
                className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                loading="lazy"
                onError={(e) => {
                  e.target.classList.add('opacity-0')
                  const placeholder = e.target.nextElementSibling
                  if (placeholder) placeholder.classList.remove('hidden')
                }}
                onLoad={(e) => {
                  const placeholder = e.target.nextElementSibling
                  if (placeholder) placeholder.classList.add('hidden')
                }}
              />
              {/* Fallback: initials on neutral background when image missing or fails */}
              <div
                className="absolute inset-0 hidden flex items-center justify-center bg-slate-300 dark:bg-slate-700"
                aria-hidden
              >
                <div className="flex flex-col items-center gap-2">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-slate-500 dark:bg-slate-600 text-2xl font-semibold text-white shadow-inner">
                    {member.name.split(' ').map((n) => n[0]).join('')}
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider text-slate-600 dark:text-slate-400">
                    {member.name}
                  </span>
                </div>
              </div>

              {/* Social icons popup – slides up from bottom on hover (always visible on touch devices) */}
              <div className="absolute inset-x-0 bottom-0 z-20 flex items-center justify-center gap-3 bg-gradient-to-t from-black/70 via-black/40 to-transparent px-4 py-5 opacity-100 translate-y-0 md:opacity-0 md:translate-y-4 md:transition-all md:duration-300 md:ease-out md:group-hover:opacity-100 md:group-hover:translate-y-0">
                <a
                  href={`mailto:${member.name.toLowerCase().replace(/\s+/g, '.')}@colmactech.com`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-white/20 text-slate-700 dark:text-white backdrop-blur-sm transition-all hover:bg-brand hover:text-white hover:scale-110"
                  aria-label={`Email ${member.name}`}
                >
                  <Mail size={18} />
                </a>
                <a
                  href={`https://linkedin.com/in/${member.name.toLowerCase().replace(/\s+/g, '-')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 dark:bg-white/20 text-slate-700 dark:text-white backdrop-blur-sm transition-all hover:bg-brand hover:text-white hover:scale-110"
                  aria-label={`${member.name} on LinkedIn`}
                >
                  <Linkedin size={18} />
                </a>
              </div>
            </div>
            
            <div className="flex flex-1 flex-col p-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">{member.name}</h3>
                <p className="mt-1 text-sm font-medium text-brand">{member.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-gray-400">{member.bio}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                {member.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="rounded-full border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 px-3 py-1 text-xs font-medium text-slate-700 dark:text-gray-300"
                  >
                    {cert}
                  </span>
                ))}
              </div>

            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}

