import { useCallback, useEffect, useMemo, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ArrowUpRight,
  CheckCircle2,
  TrendingUp,
  Shield,
  Zap,
  Code,
  Database,
  Search,
  Sparkles,
  Layers,
  Shirt,
  Heart,
  BookOpen,
  ExternalLink,
  Leaf,
} from 'lucide-react'
import clsx from 'clsx'
import { SectionHeading } from '../components/common/SectionHeading.jsx'
import { Card } from '../components/common/Card.jsx'
import { Button } from '../components/common/Button.jsx'
import { portfolioProjects } from '../utils/constants.js'
import { Link } from 'react-router-dom'

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Development' },
  { id: 'erp', label: 'Enterprise ERP' },
  { id: 'network', label: 'Network Infrastructure' },
  { id: 'systems', label: 'Systems & Automation' },
]

const PROJECT_IMAGES = {
  ispBackbone: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80',
  sdwanBanking: 'https://images.unsplash.com/photo-1563013544-824ae1b70433?auto=format&fit=crop&w=900&q=80',
  campusWifi: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
  ecommerce: 'img/business.png',
  businessDashboard: 'img/erp.png',
  suitGallery:
    'img/suits.png',
  lincolnAid:
    'img/aid.png',
  audmissions:
    'img/aud.png',
  freshFruits:
    'img/friuts.png',
  healthcare: 'https://images.unsplash.com/photo-1579684385127-85ef3e83d2eb?auto=format&fit=crop&w=900&q=80',
  monitoring: 'img/network.png',
  backup: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=900&q=80',
}

function matchesSearch(project, query) {
  if (!query.trim()) return true
  const s = query.toLowerCase().trim()
  const parts = [
    project.title,
    project.category,
    project.outcome,
    project.challenge,
    project.solution,
    ...(project.technologies || []),
    ...(project.results || []),
    ...(project.metrics || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
  return parts.includes(s)
}

const NETWORK_PROJECTS = [
  {
    ...portfolioProjects[0],
    image: PROJECT_IMAGES.ispBackbone,
    category: 'Telecommunications',
    duration: '18 months',
    challenge:
      'Design and deploy a national ISP backbone with zero-downtime requirements across 18 points of presence.',
    solution:
      'Implemented active-active core architecture with BGP routing, MPLS L3VPN, and automated failover mechanisms.',
    results: [
      '99.995% uptime achieved',
      '4 Tbps aggregate throughput',
      'Zero critical incidents in production',
      'Sub-50ms latency across all PoPs',
    ],
    technologies: ['MikroTik CCR', 'BGP', 'MPLS', 'NetFlow', 'Zabbix'],
    icon: Shield,
  },

  {
    ...portfolioProjects[2],
    image: PROJECT_IMAGES.campusWifi,
    category: 'Education',
    duration: '8 months',
    challenge: 'Wi-Fi 6 deployment for a smart campus supporting 12,000+ concurrent devices with seamless roaming.',
    solution:
      'Designed and deployed high-density Wi-Fi 6 infrastructure with centralized management and captive portal integration.',
    results: [
      '12,000+ devices supported',
      'Single sign-on implemented',
      'Dynamic QoS enabled',
      '99.9% coverage achieved',
    ],
    technologies: ['Ubiquiti UniFi', 'Wi-Fi 6', 'RADIUS', '802.1X'],
    icon: Shield,
  },
]

/** Fast-turnaround sites first; deeper product work (e.g. healthcare) after — ERP follows in its own section */
const WEB_PROJECTS = [
  {
    title: 'Suit Gallery — Custom Tailoring',
    image: PROJECT_IMAGES.suitGallery,
    category: 'Retail & Luxury',
    duration: '8 weeks',
    outcome:
      'Luxury tailoring showcase for Suit Gallery in Kampala: collections for men, women, and children; custom design and rental flows; pricing tiers; showroom locations; and WhatsApp booking CTAs.',
    challenge:
      'Present a high-end brand online with clear category navigation, transparent pricing in UGX, and frictionless paths to consultations and fittings.',
    solution:
      'Built a fast, mobile-first experience with hero-led collections, shop-by-category blocks, premium vs wedding tiers, testimonials, and location cards tied to clear calls to action.',
    results: [
      'Collection-led browsing (men, women, children)',
      'Rental & bespoke design pathways',
      'Multi-location showroom presentation',
      'Lead capture via consultation & WhatsApp',
    ],
    technologies: ['React', 'Firebase Hosting', 'Responsive UI', 'Performance'],
    metrics: ['Live production', 'Multi-collection', 'Kampala-focused'],
    url: 'https://websuitapp.web.app/',
    icon: Shirt,
    variant: 'compact',
    badge: 'Live site',
  },
  {
    title: 'Africa United for Discipleship and Missions (AUDM)',
    image: PROJECT_IMAGES.audmissions,
    category: 'Faith-Based NGO',
    duration: '10 weeks',
    outcome:
      'Corporate profile and program hub for AUDMissions: mission and vision, impact stats, core programs (School of Evangelism, Portable Bible School, ministries), multi-country gallery, e-library access, and donation pathways.',
    challenge:
      'Communicate a continent-wide discipleship mission with dense program information while staying approachable for donors, partners, and church leaders.',
    solution:
      'Structured long-form storytelling with impact counters, filterable ministry galleries by country, program cards, fellowship CTAs, and a clear donate / get-involved funnel.',
    results: [
      'Programs & outreach presented at a glance',
      'Regional impact imagery and filtering',
      'Newsletter and fellowship engagement hooks',
      'Donation and contact flows surfaced',
    ],
    technologies: ['React', 'Modern web stack', 'SEO structure', 'Accessibility'],
    metrics: ['Multi-country content', 'Program depth', 'Donor-ready'],
    url: 'https://audmissions.org/',
    icon: BookOpen,
    variant: 'compact',
    badge: 'Live site',
  },
  {
    title: 'Lincoln Aid — Charity & Giving',
    image: PROJECT_IMAGES.lincolnAid,
    category: 'Nonprofit & Fundraising',
    duration: '8 weeks',
    outcome:
      'Charity platform highlighting Lincoln Aid’s causes: hero donation storylines, tiered giving (education, mother care, community), impact metrics, events, newsletter signup, and supporter recognition.',
    challenge:
      'Drive trust and conversions for donations while surfacing multiple cause areas without overwhelming first-time visitors.',
    solution:
      'Campaign-style sections with clear donation amounts and outcomes, impact numbers, service pillars, subscriber growth social proof, and donor spotlight areas.',
    results: [
      'Multi-cause donation cards',
      'Events & updates surface area',
      'Newsletter and community growth CTAs',
      'Transparent impact framing',
    ],
    technologies: ['React', 'Firebase Hosting', 'Responsive layout', 'Forms'],
    metrics: ['Live production', 'Donation-focused', 'Multi-initiative'],
    url: 'https://lincolnaid-6877e.web.app/',
    icon: Heart,
    variant: 'compact',
    badge: 'Live site',
  },
  {
    title: 'AJ Fresh Fruits & Vegetables — Farm to Door',
    image: PROJECT_IMAGES.freshFruits,
    category: 'E‑commerce & Grocery',
    duration: '10 weeks',
    outcome:
      'Full storefront for AJ Fresh Fruits & Vegetables Supply: organic produce catalog with UGX pricing, cart & checkout, delivery vs pickup, WhatsApp payment handoff, FAQs, reviews, events, and account sign-up — positioning a Nakasero market legacy brand for online orders.',
    challenge:
      'Turn a trusted stall-based business into a shoppable web experience with clear units (per kg / per piece), promotions, and delivery expectations without losing the “fresh daily” story.',
    solution:
      'Product grids with sale badges and stock cues, category browsing, cart drawer with delivery fee logic, order summary, and trust content (delivery zones, payment options, satisfaction messaging) tuned for Kampala customers.',
    results: [
      'Browseable catalog with cart & checkout flow',
      'Delivery / pickup options and fee transparency',
      'WhatsApp-assisted payment path',
      'Reviews, FAQs, and seasonal highlights surfaced',
    ],
    technologies: ['React', 'Firebase Hosting', 'Responsive commerce UI', 'Auth-ready flows'],
    metrics: ['Live production', 'UGX pricing', 'Delivery-focused'],
    url: 'https://macwebapp-2b5c4.web.app/',
    icon: Leaf,
    variant: 'compact',
    badge: 'Live site',
  },
  {
    title: 'Healthcare Portal',
    image: PROJECT_IMAGES.healthcare,
    category: 'Healthcare',
    duration: '8 months',
    outcome: 'Patient management system with appointment scheduling and medical records.',
    challenge:
      'Develop a secure, HIPAA-compliant healthcare portal for patient management, appointments, and medical record access.',
    solution:
      'Created secure healthcare portal with encrypted data storage, role-based access control, and integrated appointment scheduling system.',
    results: ['HIPAA compliant', '50% faster appointment booking', 'Secure patient records', 'Mobile app integration'],
    technologies: ['React', 'PHP', 'MySQL', 'HIPAA Compliance', 'AWS'],
    metrics: ['5,000+ patients', '100+ doctors', 'HIPAA certified'],
    url: 'https://example-health.com',
    icon: Database,
    variant: 'default',
  },
]

const ERP_PROJECTS = [
  {
    title: 'Enterprise Resource Planning (ERP) Platform',
    image: PROJECT_IMAGES.businessDashboard,
    category: 'Enterprise Software',
    duration: '12 months',
    outcome:
      'Full-featured ERP platform delivering integrated solutions for finance, HR, supply chain, business intelligence, and compliance.',
    challenge:
      'Replace outdated and fragmented systems with a unified ERP solution to streamline operations and improve cross-departmental collaboration for a rapidly growing enterprise.',
    solution:
      'Architected and developed a modular ERP system with centralized data management, real-time synchronization between departments, customizable analytics dashboards, robust workflow automation, and granular role-based permissions.',
    results: [
      '60% reduction in operational costs',
      '45% faster financial close cycles',
      'End-to-end process automation',
      'Unified data visibility across all business units',
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'AWS'],
    metrics: ['1,000+ users', '15+ integrated modules', '99.99% uptime SLA'],
    url: 'https://example-erp.com',
    icon: Layers,
    variant: 'featured',
  },
]

const SYSTEM_PROJECTS = [
  {
    title: 'Network Monitoring Dashboard',
    image: PROJECT_IMAGES.monitoring,
    category: 'Network Automation',
    duration: '4 months',
    outcome: 'Real-time network monitoring system with automated alerting and reporting.',
    challenge:
      'Build a comprehensive network monitoring dashboard to track performance, detect issues, and generate automated reports.',
    solution:
      'Developed custom monitoring system with SNMP integration, real-time dashboards, automated alerting, and scheduled reporting.',
    results: [
      'Real-time network visibility',
      'Automated incident detection',
      'Custom reporting dashboards',
      '50% faster issue resolution',
    ],
    technologies: ['Python', 'Grafana', 'InfluxDB', 'SNMP', 'React'],
    metrics: ['500+ devices', '24/7 monitoring', '99.9% accuracy'],
    icon: Code,
  },
  {
    title: 'Automated Backup System',
    image: PROJECT_IMAGES.backup,
    category: 'Infrastructure',
    duration: '3 months',
    outcome: 'Automated backup and disaster recovery system for enterprise infrastructure.',
    challenge: 'Create an automated backup solution with disaster recovery capabilities for critical business systems.',
    solution:
      'Implemented automated backup system with incremental backups, cloud storage integration, and automated disaster recovery testing.',
    results: ['Automated daily backups', 'Cloud storage integration', '1-hour recovery time', 'Zero data loss'],
    technologies: ['Bash', 'Python', 'AWS S3', 'MySQL', 'Docker'],
    metrics: ['10TB+ backed up', 'Daily backups', '1hr RTO'],
    icon: Database,
  },
]

function SectionHeader({ title, subtitle }) {
  return (
    <div className="mb-8 border-b border-slate-200/80 pb-6 dark:border-white/10">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      <p className="mt-1.5 text-sm text-slate-600 dark:text-gray-400">{subtitle}</p>
    </div>
  )
}

/** `imageVisit`: 'confirm' opens a dialog first (default); 'direct' opens the URL in a new tab immediately */
function VisitSiteDialog({ open, title, url, onClose }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open || typeof document === 'undefined') return null

  return createPortal(
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
        onClick={onClose}
        aria-label="Close dialog"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="visit-site-dialog-title"
        className="relative z-[201] w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900"
      >
        <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-brand/10 text-brand dark:bg-brand/20">
          <ExternalLink className="h-5 w-5" aria-hidden />
        </div>
        <h2 id="visit-site-dialog-title" className="text-lg font-semibold text-slate-900 dark:text-white">
          Visit live site?
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">
          You are about to open{' '}
          <span className="font-medium text-slate-800 dark:text-gray-200">{title}</span> in a new browser tab.
        </p>
        <p className="mt-1 break-all text-xs text-slate-500 dark:text-gray-500">{url}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button type="button" variant="secondary" className="min-w-[100px]" onClick={onClose}>
            Stay here
          </Button>
          <Button
            type="button"
            as="a"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-w-[120px] gap-2"
            onClick={onClose}
          >
            Open site
            <ExternalLink className="h-4 w-4" aria-hidden />
          </Button>
        </div>
      </div>
    </div>,
    document.body,
  )
}

function ProjectShowcaseCard({ project, linkLabel = 'View Website', onVisitSite }) {
  const IconComponent = project.icon || Shield
  const variant = project.variant || 'default'
  const isCompact = variant === 'compact'
  const isFeatured = variant === 'featured'
  const imageVisit = project.imageVisit ?? 'confirm'
  const hasLiveUrl = Boolean(project.url)
  const imageInteractive = hasLiveUrl && onVisitSite

  const handleImageActivate = () => {
    if (!project.url || !onVisitSite) return
    if (imageVisit === 'direct') {
      window.open(project.url, '_blank', 'noopener,noreferrer')
    } else {
      onVisitSite({ url: project.url, title: project.title })
    }
  }

  return (
    <Card
      className={clsx(
        'group overflow-hidden border-slate-200 bg-slate-50 p-0 transition-all duration-300 dark:border-white/5 dark:bg-slate-950/70',
        'hover:shadow-xl hover:shadow-brand/10 dark:hover:shadow-brand/20',
        isFeatured &&
          'relative border-brand/25 bg-gradient-to-br from-brand/[0.07] via-slate-50 to-white ring-1 ring-brand/20 dark:from-brand/10 dark:via-slate-950/80 dark:to-slate-900/90 dark:ring-brand/30',
        isCompact && 'border-l-4 border-l-brand shadow-md shadow-brand/5',
      )}
    >
      {isFeatured && (
        <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full bg-brand/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white shadow-lg">
          <Sparkles className="h-3.5 w-3.5" aria-hidden />
          Flagship build
        </div>
      )}
      {project.image && (
        <div
          className={clsx(
            'relative w-full overflow-hidden bg-slate-200 dark:bg-slate-800',
            isCompact ? 'aspect-[21/9] sm:aspect-[2.5/1]' : 'aspect-[2/1]',
            imageInteractive && 'cursor-pointer',
          )}
        >
          {imageInteractive ? (
            <button
              type="button"
              className="group/img relative block h-full w-full border-0 bg-transparent p-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
              onClick={handleImageActivate}
              aria-label={
                imageVisit === 'direct'
                  ? `Open live site: ${project.title}`
                  : `Preview visit to live site: ${project.title}`
              }
            >
              <img
                src={project.image}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover/img:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover/img:bg-black/25">
                <span className="flex translate-y-2 items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold text-slate-900 opacity-0 shadow-lg transition-all group-hover/img:translate-y-0 group-hover/img:opacity-100 dark:bg-slate-900/95 dark:text-white">
                  <ExternalLink className="h-4 w-4 text-brand" aria-hidden />
                  {imageVisit === 'direct' ? 'Open live site' : 'Visit live site'}
                </span>
              </div>
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 sm:bottom-4 sm:left-6 sm:right-6">
                <div className="flex flex-wrap items-center gap-2">
                  {project.badge && (
                    <span className="rounded-full bg-brand/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                      {project.badge}
                    </span>
                  )}
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <span className="text-xs text-white/95">{project.duration}</span>
              </div>
            </button>
          ) : (
            <div className="relative h-full w-full">
              <img
                src={project.image}
                alt=""
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2 sm:bottom-4 sm:left-6 sm:right-6">
                <div className="flex flex-wrap items-center gap-2">
                  {project.badge && (
                    <span className="rounded-full bg-brand/90 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white shadow-sm">
                      {project.badge}
                    </span>
                  )}
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {project.category}
                  </span>
                </div>
                <span className="text-xs text-white/95">{project.duration}</span>
              </div>
            </div>
          )}
        </div>
      )}
      <div className={clsx('p-6 lg:p-8', isFeatured && 'lg:p-10')}>
        <div
          className={clsx(
            'grid gap-8 lg:grid-cols-[1fr,1.2fr]',
            isFeatured && 'lg:grid-cols-[1fr,1.15fr]',
          )}
        >
          <div className="space-y-6">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand dark:bg-brand/20">
                  {project.category}
                </span>
                <span className="text-xs text-slate-600 dark:text-gray-400">{project.duration}</span>
              </div>
              <div className="mb-2 flex items-start gap-3">
                <IconComponent className="mt-0.5 h-6 w-6 shrink-0 text-brand" />
                <h3
                  className={clsx(
                    'font-semibold text-slate-900 transition-colors duration-300 group-hover:text-brand dark:text-white',
                    isFeatured ? 'text-2xl sm:text-3xl' : isCompact ? 'text-xl sm:text-2xl' : 'text-2xl',
                  )}
                >
                  {project.title}
                </h3>
              </div>
              <p
                className={clsx(
                  'leading-relaxed text-slate-700 dark:text-gray-300',
                  isCompact ? 'text-sm sm:text-base' : 'text-base',
                )}
              >
                {project.outcome}
              </p>
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-brand transition-colors hover:text-brand-dark"
                >
                  {linkLabel}
                  <ArrowUpRight size={14} />
                </a>
              )}
            </div>

            <div
              className={clsx(
                'grid gap-3',
                project.metrics?.length === 3 ? 'grid-cols-3' : 'grid-cols-2 sm:grid-cols-3',
              )}
            >
              {project.metrics?.map((metric) => (
                <div
                  key={metric}
                  className={clsx(
                    'rounded-xl border px-3 py-2 text-center',
                    isFeatured
                      ? 'border-brand/20 bg-white/80 dark:border-brand/25 dark:bg-slate-900/70'
                      : 'border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900/50',
                  )}
                >
                  <p className="text-xs font-medium text-slate-700 dark:text-gray-300">{metric}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300">
                Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 transition-all duration-200 hover:border-brand hover:bg-brand/5 hover:text-brand dark:border-white/10 dark:bg-slate-900/50 dark:text-gray-300 dark:hover:bg-brand/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="mb-3 flex items-center gap-2">
                <Shield size={16} className="text-brand" />
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Challenge</p>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-gray-400">{project.challenge}</p>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2">
                <Zap size={16} className="text-brand" />
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Solution</p>
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-gray-400">{project.solution}</p>
            </div>

            <div>
              <div className="mb-3 flex items-center gap-2">
                <TrendingUp size={16} className="text-brand" />
                <p className="text-sm font-semibold text-slate-900 dark:text-white">Results</p>
              </div>
              <ul className="space-y-2">
                {project.results.map((result, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-sm text-slate-700 dark:text-gray-300">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-brand" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Card>
  )
}

const OurWorkPage = () => {
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [visitPrompt, setVisitPrompt] = useState(null)
  const closeVisitDialog = useCallback(() => setVisitPrompt(null), [])

  const filteredNetwork = useMemo(
    () => NETWORK_PROJECTS.filter((p) => matchesSearch(p, searchQuery)),
    [searchQuery],
  )
  const filteredWeb = useMemo(() => WEB_PROJECTS.filter((p) => matchesSearch(p, searchQuery)), [searchQuery])
  const filteredErp = useMemo(() => ERP_PROJECTS.filter((p) => matchesSearch(p, searchQuery)), [searchQuery])
  const filteredSystems = useMemo(() => SYSTEM_PROJECTS.filter((p) => matchesSearch(p, searchQuery)), [searchQuery])

  const totalMatches =
    filteredNetwork.length + filteredWeb.length + filteredErp.length + filteredSystems.length

  const showNetwork = (activeFilter === 'all' || activeFilter === 'network') && filteredNetwork.length > 0
  const showWeb = (activeFilter === 'all' || activeFilter === 'web') && filteredWeb.length > 0
  const showErp = (activeFilter === 'all' || activeFilter === 'erp') && filteredErp.length > 0
  const showSystems = (activeFilter === 'all' || activeFilter === 'systems') && filteredSystems.length > 0

  return (
    <div className="pb-24">
      <section className="container-gutter pt-28">
        <SectionHeading
          eyebrow="Our Work"
          title="Proof in production — real results from real deployments."
          copy="Every engagement is tied to measurable outcomes. From ISP backbones to enterprise SD-WAN, we deliver networks that stay online, perform under load, and scale with your business."
        />
      </section>

      <section className="container-gutter mt-12">
        <div className="rounded-2xl border border-slate-200/80 bg-white/60 p-4 shadow-sm backdrop-blur-sm dark:border-white/10 dark:bg-slate-900/40">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div
              className="flex flex-wrap justify-center gap-2 sm:gap-3 lg:justify-start"
              role="tablist"
              aria-label="Filter projects by category"
            >
              {FILTERS.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  aria-controls={`section-${filter.id}`}
                  id={`tab-${filter.id}`}
                  onClick={() => setActiveFilter(filter.id)}
                  className={clsx(
                    'rounded-full border px-3.5 py-2 text-sm font-medium transition-all sm:px-4',
                    activeFilter === filter.id
                      ? 'border-brand bg-brand/10 text-brand shadow-sm dark:bg-brand/20'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-brand hover:bg-brand/5 hover:text-brand dark:border-white/10 dark:bg-slate-900/50 dark:text-gray-300 dark:hover:bg-brand/10',
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>
            <div className="relative w-full min-w-0 lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-gray-500"
                aria-hidden
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, stack, outcome…"
                aria-label="Search projects"
                className="w-full rounded-full border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 shadow-inner outline-none ring-brand/0 transition-[box-shadow,border-color] placeholder:text-slate-400 focus:border-brand focus:ring-2 focus:ring-brand/20 dark:border-white/10 dark:bg-slate-900/80 dark:text-white dark:placeholder:text-gray-500 dark:focus:border-brand"
              />
            </div>
          </div>
          {searchQuery.trim() && totalMatches > 0 && (
            <p className="mt-3 text-center text-xs text-slate-500 dark:text-gray-400 lg:text-left">
              {totalMatches} project{totalMatches === 1 ? '' : 's'} match your filters.
            </p>
          )}
        </div>
      </section>

      {totalMatches === 0 && searchQuery.trim() ? (
        <section className="container-gutter mt-16 text-center">
          <p className="text-sm text-slate-600 dark:text-gray-400">
            No results for &ldquo;{searchQuery.trim()}&rdquo;. Adjust your search or pick a category above.
          </p>
        </section>
      ) : (
        <>
          {showWeb && (
            <section id="section-web" role="tabpanel" aria-labelledby="tab-web" className="container-gutter mt-16">
              <SectionHeader
                title="Web Development"
                subtitle="Live client sites first (fast delivery), then larger application work — followed by Enterprise ERP below"
              />
              <div className="space-y-10">
                {filteredWeb.map((project) => (
                  <ProjectShowcaseCard
                    key={project.title}
                    project={project}
                    linkLabel={project.variant === 'compact' ? 'View live site' : 'View Website'}
                    onVisitSite={setVisitPrompt}
                  />
                ))}
              </div>
            </section>
          )}

          {showErp && (
            <section id="section-erp" role="tabpanel" aria-labelledby="tab-erp" className="container-gutter mt-20">
              <SectionHeader
                title="Enterprise ERP"
                subtitle="Unified finance, operations, and analytics — built for scale and long-term ownership"
              />
              <div className="space-y-12">
                {filteredErp.map((project) => (
                  <ProjectShowcaseCard
                    key={project.title}
                    project={project}
                    linkLabel="Explore platform"
                    onVisitSite={setVisitPrompt}
                  />
                ))}
              </div>
            </section>
          )}

          {showNetwork && (
            <section
              id="section-network"
              role="tabpanel"
              aria-labelledby="tab-network"
              className="container-gutter mt-20"
            >
              <SectionHeader
                title="Network Infrastructure"
                subtitle="Enterprise network deployments and optimizations"
              />
              <div className="space-y-12">
                {filteredNetwork.map((project) => (
                  <ProjectShowcaseCard
                    key={project.title}
                    project={project}
                    linkLabel="View Website"
                    onVisitSite={setVisitPrompt}
                  />
                ))}
              </div>
            </section>
          )}

          {showSystems && (
            <section
              id="section-systems"
              role="tabpanel"
              aria-labelledby="tab-systems"
              className="container-gutter mt-20"
            >
              <SectionHeader title="Systems & Automation" subtitle="Custom systems and automation solutions" />
              <div className="space-y-12">
                {filteredSystems.map((project) => (
                  <ProjectShowcaseCard
                    key={project.title}
                    project={project}
                    linkLabel="View System"
                    onVisitSite={setVisitPrompt}
                  />
                ))}
              </div>
            </section>
          )}
        </>
      )}

      <VisitSiteDialog
        open={visitPrompt !== null}
        title={visitPrompt?.title ?? ''}
        url={visitPrompt?.url ?? ''}
        onClose={closeVisitDialog}
      />

      <section className="container-gutter mt-20">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-8 shadow-lg dark:border-white/5 dark:from-slate-950/80 dark:to-slate-900/80 lg:p-10">
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="mb-4 text-2xl font-semibold text-slate-900 dark:text-white">
              Ready to see your network perform at this level?
            </h3>
            <p className="mb-8 text-sm text-slate-600 dark:text-gray-400">
              Let&apos;s discuss your requirements and explore how we can deliver similar results for your organization.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button as={Link} to="/contact" className="gap-2">
                Start a conversation
              </Button>
              <Button
                as="a"
                href="mailto:info@colmactech.com?subject=Portfolio%20Request"
                variant="secondary"
                className="gap-2"
              >
                Request full portfolio
                <ArrowUpRight size={16} />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default OurWorkPage
