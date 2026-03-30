import CountUp from 'react-countup'
import { SectionHeading } from '../common/SectionHeading.jsx'
import { stats } from '../../utils/constants.js'
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver.js'

export const Stats = () => {
  const { ref, isVisible } = useIntersectionObserver({ threshold: 0.3 })

  return (
    <section ref={ref} className="container-gutter mt-24" id="stats">
      <div className="rounded-[32px] border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-gradient-to-br dark:from-slate-900 dark:via-slate-950 dark:to-black p-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr,1.1fr]">
          <SectionHeading
            eyebrow="Impact"
            title="Networks that stay online, teams that stay confident."
            copy="Every engagement is tied to tangible metrics—throughput, latency, mean time to repair, or automation ROI."
          />
          <div className="grid gap-6 sm:grid-cols-2">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-3xl border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-white/5 p-6 shadow-[0_30px_80px_rgba(0,0,0,0.35)]"
              >
                <p className="text-4xl font-semibold text-slate-900 dark:text-white">
                  {isVisible ? (
                    <CountUp
                      end={item.value}
                      duration={item.duration}
                      suffix={item.suffix}
                      decimals={item.decimals}
                    />
                  ) : (
                    `0${item.suffix ?? ''}`
                  )}
                </p>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-gray-600 dark:text-gray-400">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


