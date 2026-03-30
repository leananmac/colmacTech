import { Link } from 'react-router-dom'
import { Network, Shield, Zap, Gauge, Cloud, Lock, Settings, Users, Cable, Radio, Server, Globe } from 'lucide-react'
import { SectionHeading } from '../components/common/SectionHeading.jsx'
import { Button } from '../components/common/Button.jsx'
import { Card } from '../components/common/Card.jsx'

const ServicesPage = () => {
  const coreServices = [
    {
      icon: Network,
      title: "MikroTik Engineering",
      description: "Enterprise-grade RouterOS configuration, optimization, and troubleshooting",
      features: [
        "Advanced routing protocols (BGP, OSPF, MPLS)",
        "High-availability clustering & failover",
        "Performance tuning & traffic shaping",
        "Security hardening & firewall rules"
      ],
      technologies: ["RouterOS", "CHR", "CAPsMAN", "The Dude"],
      gradient: "from-red-500/10 to-orange-500/10",
      iconColor: "text-red-600 dark:text-red-400"
    },
    {
      icon: Globe,
      title: "SD-WAN Architecture",
      description: "Global network orchestration with intelligent path selection and cloud integration",
      features: [
        "Multi-cloud connectivity & optimization",
        "Application-aware traffic steering",
        "Zero-touch provisioning (ZTP)",
        "Centralized policy management"
      ],
      technologies: ["Cisco Viptela", "VMware VeloCloud", "Fortinet SD-WAN", "Silver Peak"],
      gradient: "from-blue-500/10 to-cyan-500/10",
      iconColor: "text-blue-600 dark:text-blue-400"
    },
    {
      icon: Shield,
      title: "Network Security",
      description: "Defense-in-depth strategies protecting against modern threats",
      features: [
        "Next-gen firewall deployment (NGFW)",
        "Intrusion detection & prevention (IDS/IPS)",
        "VPN & encrypted tunnel configuration",
        "Vulnerability assessment & remediation"
      ],
      technologies: ["Palo Alto", "Fortinet", "pfSense", "IPsec/WireGuard"],
      gradient: "from-emerald-500/10 to-teal-500/10",
      iconColor: "text-emerald-600 dark:text-emerald-400"
    },
    {
      icon: Radio,
      title: "Wireless Solutions",
      description: "Enterprise WiFi design and deployment for maximum coverage and performance",
      features: [
        "Site surveys & RF planning",
        "High-density deployment strategies",
        "Seamless roaming configuration",
        "Guest network isolation"
      ],
      technologies: ["Ubiquiti UniFi", "Aruba", "Cisco Meraki", "WiFi 6/6E"],
      gradient: "from-purple-500/10 to-pink-500/10",
      iconColor: "text-purple-600 dark:text-purple-400"
    },
    {
      icon: Gauge,
      title: "Network Monitoring",
      description: "Real-time visibility with proactive alerting and detailed analytics",
      features: [
        "SNMP & NetFlow monitoring",
        "Custom dashboards & visualizations",
        "Performance baseline analysis",
        "Automated incident response"
      ],
      technologies: ["Zabbix", "LibreNMS", "Grafana", "Prometheus"],
      gradient: "from-amber-500/10 to-yellow-500/10",
      iconColor: "text-amber-600 dark:text-amber-400"
    },
    {
      icon: Cloud,
      title: "Cloud Networking",
      description: "Hybrid and multi-cloud network architecture and connectivity",
      features: [
        "AWS/Azure/GCP network design",
        "Direct Connect & ExpressRoute setup",
        "Cloud-native security groups",
        "Kubernetes network policies"
      ],
      technologies: ["AWS VPC", "Azure vNet", "GCP VPC", "CloudFlare"],
      gradient: "from-sky-500/10 to-indigo-500/10",
      iconColor: "text-sky-600 dark:text-sky-400"
    }
  ];

  const additionalCapabilities = [
    { icon: Cable, label: "Fiber Optic Design" },
    { icon: Server, label: "Data Center Fabric" },
    { icon: Lock, label: "Zero Trust Architecture" },
    { icon: Settings, label: "Network Automation" },
    { icon: Zap, label: "Load Balancing" },
    { icon: Users, label: "NAC & 802.1X" },
    { icon: Globe, label: "DNS & DHCP Services" },
    { icon: Shield, label: "DDoS Mitigation" }
  ];

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <section className="container-gutter pt-28">
        <SectionHeading
          eyebrow="Our Services"
          title="Network engineering that keeps your business online — from MikroTik tuning to global SD‑WAN."
          copy="We deliver measurable uptime, secure configurations, and practical knowledge transfer. Every engagement includes clear SLAs, living runbooks, and hands-on training so your team stays empowered."
        />
      </section>

      {/* Core Services Grid */}
      <section className="container-gutter mt-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {coreServices.map((service, index) => (
            <Card
              key={index}
              className="group flex flex-col gap-4 bg-slate-50 dark:bg-slate-950/70 transition-all duration-300 hover:shadow-xl hover:shadow-brand/10 dark:hover:shadow-brand/20"
            >
              {/* Icon */}
              <div className="rounded-2xl bg-brand/15 dark:bg-brand/20 p-3 text-brand w-fit group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7" />
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-2 group-hover:text-brand transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600 dark:text-gray-400">
                  {service.description}
                </p>
              </div>

              {/* Features */}
              <ul className="space-y-2 flex-1">
                {service.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-slate-700 dark:text-gray-300">
                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand mt-1.5 mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Technologies */}
              <div className="pt-4 border-t border-slate-200 dark:border-white/5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-gray-300 mb-3">
                  Technologies
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 text-xs font-medium bg-white dark:bg-slate-900/50 text-slate-700 dark:text-gray-300 rounded-full border border-slate-200 dark:border-white/10 transition-all duration-200 hover:border-brand hover:bg-brand/5 dark:hover:bg-brand/10 hover:text-brand"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Additional Capabilities */}
      <section className="container-gutter mt-16">
        <div className="rounded-3xl border border-slate-200 dark:border-white/5 bg-gradient-to-br from-slate-50 to-white dark:from-slate-950/80 dark:to-slate-900/80 p-8 lg:p-10 shadow-lg">
          <div className="mb-8 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand mb-3">
              Additional Capabilities
            </p>
            <p className="text-sm text-slate-600 dark:text-gray-400 max-w-2xl mx-auto">
              Extended services and specialized solutions tailored to your unique business needs.
            </p>
          </div>
          
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            {additionalCapabilities.map((item, index) => (
              <div
                key={index}
                className="group flex items-center gap-3 rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50 px-4 py-3 font-medium transition-all duration-200 hover:border-brand hover:bg-brand/5 dark:hover:bg-brand/10 hover:shadow-md"
              >
                <item.icon className="w-5 h-5 text-slate-400 dark:text-gray-500 group-hover:text-brand transition-colors flex-shrink-0" />
                <span className="text-sm text-slate-700 dark:text-gray-300 group-hover:text-brand transition-colors">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
          
          <div className="flex justify-center">
            <Button as={Link} to="/contact" className="gap-2">
              Request a proposal
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
};

export default ServicesPage;