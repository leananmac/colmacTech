import { 
  Cable, 
  Link2,  
  Code2, 
  Shield, 
  Globe, 
  Smartphone 
} from 'lucide-react'
import { SectionHeading } from '../common/SectionHeading.jsx'
import { Card } from '../common/Card.jsx'
import { additionalServices } from '../../utils/constants.js'

// Updated: Now includes Web & Mobile Dev as primary cards
const primaryServices = [
  {
    title: "Network Infrastructure",
    description: "Enterprise-grade wired & wireless networks built for performance and resilience.",
    bullets: ["MikroTik & Ubiquiti", "Structured Cabling", "Site Surveys", "VLAN & QoS", "Redundancy & Failover", "Firewall & VPN"]
  },
  {
    title: "Camera Installations",
    description: "Professional surveillance systems with HD and 4K coverage for complete monitoring.",
    bullets: ["IP & Analog Cameras", "HD/4K Resolution", "Night Vision & Thermal", "Cable Installation", "Remote Access Setup", "Cloud Storage"]
  },
  {
    title: "Alarm Systems",
    description: "Advanced security alarms with monitoring and instant alerts for total peace of mind.",
    bullets: ["Intrusion Detection", "Motion Sensors", "Door/Window Sensors", "Silent Alarms", "24/7 Monitoring", "Mobile Alerts"]
  },
  {
    title: "Cloud & Server Solutions",
    description: "Scalable, secure cloud and on-premise infrastructure management.",
    bullets: ["Private Cloud Setup", "Server Virtualization", "Backup & DR", "Windows/Linux Admin", "Monitoring 24/7", "Performance Tuning"]
  },
  {
    title: "Automation & Scripting",
    description: "Custom tools and automation to eliminate repetitive tasks.",
    bullets: ["Python & Bash Scripts", "API Integrations", "Network Automation", "Monitoring Dashboards", "Report Generation", "Workflow Optimization"]
  },
   {
    title: "Cybersecurity & Protection",
    description: "Proactive defense against threats with zero-trust architecture.",
    bullets: ["Firewall Deployment", "Intrusion Detection", "Endpoint Protection", "Penetration Testing", "Security Audits", "Incident Response"]
  }
]

// Match your original icon order + new ones for web/mobile
const iconMap = [Shield, Cable, Globe, Smartphone, Link2, Code2]

export const Services = () => {
  return (
    <section id="services" className="container-gutter mt-24">
      <SectionHeading
        eyebrow="Service Offerings"
        title="Comprehensive network, security, and infrastructure engineering."
        copy="We design, deploy, and operate resilient IT platforms — from enterprise networking and physical security to cloud infrastructure and automation — with a focus on scalability, security, and operational excellence."
      />

      {/* Core Services - concise professional intro */}
      <div className="mt-8">
        <p className="text-sm text-slate-600 dark:text-gray-400 max-w-3xl">
          Core service areas and representative capabilities delivered with a consultative, outcomes-driven approach.
        </p>
      </div>

      {/* Primary Services Grid - Now 6 cards, still 2 columns on large screens */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {primaryServices.map((service, idx) => {
          const Icon = iconMap[idx] ?? Shield
          return (
            <Card key={service.title} className="group flex flex-col gap-6 transition-all duration-300 hover:shadow-xl hover:shadow-brand/10 dark:hover:shadow-brand/20">
              <div className="flex items-start gap-4">
                <div className="rounded-2xl bg-brand/15 dark:bg-brand/20 p-4 text-brand transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand/20 dark:group-hover:bg-brand/30">
                  <Icon size={28} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-slate-900 dark:text-white group-hover:text-brand transition-colors duration-300">{service.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-gray-400">{service.description}</p>
                </div>
              </div>

              <div className="border-t border-slate-200 dark:border-white/5 pt-4">
                <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-brand">
                  Key capabilities
                </p>
                <ul className="grid grid-cols-2 gap-2.5 text-sm">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 px-3 py-2 text-center font-medium text-slate-700 dark:text-gray-300 transition-all duration-200 hover:border-brand hover:bg-brand/5 dark:hover:bg-brand/10 hover:text-brand"
                    >
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Additional Expertise  */}
      <div className="mt-16 rounded-3xl border border-slate-200 dark:border-white/5 bg-gradient-to-br from-slate-50 to-white dark:from-slate-950/80 dark:to-slate-900/80 p-8 shadow-lg">
        <div className="mb-6">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">
            Additional Expertise & Capabilities
          </p>
          <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">
            Extended services and specialized solutions to meet your unique requirements.
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {additionalServices.map((item) => (
            <div
              key={item}
              className="group rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 px-4 py-3 text-sm text-slate-700 dark:text-gray-300 text-center font-medium transition-all duration-200 hover:border-brand hover:bg-brand/5 dark:hover:bg-brand/10 hover:text-brand hover:shadow-md"
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}