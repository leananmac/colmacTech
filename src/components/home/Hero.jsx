import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Server, ArrowRight, Sparkles, Globe, Smartphone, Wrench } from 'lucide-react'
import { Button } from '../common/Button.jsx'
import { useState, useEffect } from 'react'

const MotionP = motion.p
const MotionH1 = motion.h1
const MotionDiv = motion.div

// Hero background images (Unsplash) – each URL matches the slide content
const HERO_IMAGES = {
  network: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80',
  web:     'img/Web Development.jpeg',
  mobile: 'img/Mobile App.jpg',
  repair: 'img/Computer Repair.jpg',
}

const slides = [
  {
    badge: 'Network Engineering Excellence',
    icon: Server,
    title: 'MikroTik, routing & automation experts powering resilient African infrastructure.',
    description: 'ColMac Tech architects, deploys, and maintains enterprise networks with precision. From ISP backbones to corporate LAN/WAN, we deliver measurable performance, airtight security, and 24/7 reliability.',
    bgImage: HERO_IMAGES.network,
    panel: {
      badge: 'Certified Engineers',
      badgeValue: 'MTCRE • MTCNA • CCNP',
      statsTitle: 'Current Focus',
      statsMain: 'ISP backbone upgrade • Kampala',
      statsSub: '18 PoPs • Dual-stack IPv4/IPv6 • EVPN fabric',
      card1Title: 'Edge Ready',
      card1Value: '5 mins',
      card1Sub: 'Average support response',
      card2Text: 'Zero-downtime migrations'
    }
  },
  {
    badge: 'Web Development Solutions',
    icon: Globe,
    title: 'Custom websites that drive business growth and engage your audience effectively.',
    description: 'From starter packages at UGX 500K to premium e-commerce solutions at UGX 1M. We build mobile-responsive, SEO-optimized websites with modern design, secure hosting, and ongoing support.',
    bgImage: HERO_IMAGES.web,
    panel: {
      badge: 'Package Options',
      badgeValue: 'Starter • Business • Premium',
      statsTitle: 'Most Popular',
      statsMain: 'Business Package • UGX 1.3M',
      statsSub: '10 pages • Custom design • Blog CMS • SEO',
      card1Title: 'Delivery Time',
      card1Value: '4-8 weeks',
      card1Sub: 'Full project completion',
      card2Text: 'Mobile-responsive design'
    }
  },
  {
    badge: 'Mobile App Development',
    icon: Smartphone,
    title: 'Native and cross-platform mobile applications built for performance and scalability.',
    description: 'Transform your business with custom mobile apps for iOS and Android. We create intuitive, feature-rich applications with seamless API integration, secure authentication, and real-time functionality.',
    bgImage: HERO_IMAGES.mobile,
    panel: {
      badge: 'Platform Support',
      badgeValue: 'iOS • Android • Cross-platform',
      statsTitle: 'Development Stack',
      statsMain: 'React Native & Flutter',
      statsSub: 'API integration • Push notifications • Analytics',
      card1Title: 'App Types',
      card1Value: 'Custom',
      card1Sub: 'E-commerce, Business, Social',
      card2Text: 'App Store deployment'
    }
  },
  {
    badge: 'Computer Repair & Support',
    icon: Wrench,
    title: 'Professional hardware repair and technical support keeping your systems running smoothly.',
    description: 'Expert diagnosis and repair for laptops, desktops, and servers. From hardware upgrades to software troubleshooting, we provide fast, reliable service with genuine parts and warranty coverage.',
    bgImage: HERO_IMAGES.repair,
    panel: {
      badge: 'Repair Services',
      badgeValue: 'Hardware • Software • Data',
      statsTitle: 'Service Promise',
      statsMain: 'Same-day diagnostics',
      statsSub: 'Hardware repairs • OS installation • Data recovery',
      card1Title: 'Response Time',
      card1Value: '2 hours',
      card1Sub: 'On-site or remote support',
      card2Text: 'Warranty on all repairs'
    }
  }
]

export const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[currentSlide]
  const Icon = slide.icon

  return (
    <section className="relative overflow-hidden pt-32 pb-24" id="home">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1 }}
          className="absolute inset-0"
          aria-hidden
        >
          <img
            src={slide.bgImage}
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
            loading="eager"
          />
          {/* Fixed overlays (not tied to theme): darken + tint so copy stays legible on any photo */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-slate-950/92 via-slate-950/72 to-slate-900/45" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-slate-950/25 to-slate-950/40" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-brand/[0.12] via-transparent to-transparent" />
        </motion.div>
      </AnimatePresence>
      <div
        className="absolute inset-0 bg-grid-light bg-[size:40px_40px] opacity-[0.14]"
        aria-hidden
      />
      
      <div className="container-gutter relative grid gap-12 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="space-y-8">
          <AnimatePresence mode="wait">
            <MotionP
              key={`badge-${currentSlide}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.4em] text-white/95 backdrop-blur-sm"
            >
              <Sparkles size={14} className="text-brand" />
              {slide.badge}
            </MotionP>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <MotionH1
              key={`title-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-display text-4xl leading-tight text-white [text-shadow:0_2px_28px_rgba(0,0,0,0.45)] sm:text-5xl lg:text-6xl"
            >
              {slide.title}
            </MotionH1>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <MotionP
              key={`desc-${currentSlide}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-white/90 [text-shadow:0_1px_16px_rgba(0,0,0,0.35)]"
            >
              {slide.description}
            </MotionP>
          </AnimatePresence>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap gap-4"
          >
            <Button as="a" href="#services" className="gap-2 shadow-lg shadow-black/25">
              Explore Services
              <ArrowRight size={18} />
            </Button>
            <Button
              as={Link}
              to="/contact"
              variant="secondary"
              className="!border-white/35 !bg-white/10 !text-white !shadow-none hover:!border-white/55 hover:!bg-white/20 hover:!text-white"
            >
              Contact Team
            </Button>
          </MotionDiv>

          {/* Slide indicators */}
          <div className="flex gap-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'w-8 bg-brand'
                    : 'w-4 bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <MotionDiv
            key={`panel-${currentSlide}`}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.6 }}
            className="glass-panel relative rounded-3xl bg-white/95 p-8 shadow-2xl shadow-black/20 backdrop-blur-md dark:bg-slate-950/75 dark:shadow-none"
          >
            <div className="absolute -right-10 top-10 hidden h-24 w-24 rounded-full bg-brand/25 blur-3xl dark:bg-brand/30 lg:block" />
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="rounded-2xl bg-brand/15 p-3 text-brand dark:bg-brand/20">
                  <Icon />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-gray-400">{slide.panel.badge}</p>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">{slide.panel.badgeValue}</p>
                </div>
              </div>
              <div className="rounded-3xl border border-slate-200/90 bg-slate-50/95 p-6 dark:border-white/5 dark:bg-slate-900/80">
                <p className="text-sm uppercase tracking-[0.4em] text-slate-500 dark:text-gray-400">{slide.panel.statsTitle}</p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{slide.panel.statsMain}</p>
                <p className="mt-2 text-sm text-slate-500 dark:text-gray-400">{slide.panel.statsSub}</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200/90 bg-slate-50/95 p-4 dark:border-white/10 dark:bg-slate-900/70">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500 dark:text-gray-400">{slide.panel.card1Title}</p>
                  <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">{slide.panel.card1Value}</p>
                  <p className="text-sm text-slate-500 dark:text-gray-400">{slide.panel.card1Sub}</p>
                </div>
                <div className="rounded-2xl border border-brand/20 bg-brand/10 p-4 dark:border-brand/30 dark:bg-brand/15">
                  <Server className="text-brand" />
                  <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">{slide.panel.card2Text}</p>
                </div>
              </div>
            </div>
          </MotionDiv>
        </AnimatePresence>
      </div>
    </section>
  )
}