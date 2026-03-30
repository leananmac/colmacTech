import { motion } from 'framer-motion'
import { SectionHeading } from '../common/SectionHeading.jsx'
import { processSteps } from '../../utils/constants.js'

const MotionList = motion.ol
const MotionItem = motion.li

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export const Process = () => {
  return (
    <section id="process" className="container-gutter mt-24">
      <div className="rounded-[32px] border border-slate-200 bg-slate-50/80 dark:border-white/5 dark:bg-gradient-to-br dark:from-slate-950 dark:to-brand/5 p-10">
        <div className="grid gap-10 lg:grid-cols-[0.85fr,1.15fr]">
          <SectionHeading
            eyebrow="How we work"
            title="A transparent, measurable delivery framework."
            copy="Every phase concludes with artifacts you can reference—audits, diagrams, automation repos, and executive summaries."
          />

          <MotionList
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={containerVariants}
            className="relative space-y-6"
          >
            <span
              aria-hidden
              className="absolute inset-y-0 left-5 hidden w-px bg-gradient-to-b from-brand/60 via-white/20 to-transparent md:block"
            />
            {processSteps.map((step, index) => (
              <MotionItem key={step.title} variants={itemVariants} className="relative pl-14">
                <div className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-slate-50/80 dark:border-white/10 dark:bg-slate-950 text-sm font-semibold text-slate-900 dark:text-white">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <p className="text-lg font-semibold text-slate-900 dark:text-white">{step.title}</p>
                <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">{step.excerpt}</p>
              </MotionItem>
            ))}
          </MotionList>
        </div>
      </div>
    </section>
  )
}


