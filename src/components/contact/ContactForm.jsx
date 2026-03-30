import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from 'yup'
import { Loader2, CheckCircle2 } from 'lucide-react'
import { Button } from '../common/Button.jsx'
import { contactServices } from '../../utils/constants.js'

const schema = yup.object({
  name: yup.string().required('Please enter your name'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  phone: yup.string().optional(),
  service: yup.string().required('Choose a service'),
  message: yup.string().min(20, 'Give us a little more detail').required('Message is required'),
  honeypot: yup.string().max(0, 'Stop spam'),
})

export const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: '',
      honeypot: '',
    },
  })

  const onSubmit = async (data) => {
    if (data.honeypot) return
    await new Promise((resolve) => setTimeout(resolve, 1200))
    setSubmitted(true)
    reset()
    setTimeout(() => setSubmitted(false), 6000)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="rounded-3xl border border-slate-200 dark:border-white/10 bg-slate-50/80 dark:bg-white/5 p-8 shadow-glow">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">Contact form</p>
      <h2 className="mt-3 font-display text-3xl text-slate-900 dark:text-white">Tell us about your network.</h2>
      <div className="mt-6 grid gap-4">
        <div>
          <label className="text-sm font-semibold text-slate-700 dark:text-gray-200" htmlFor="name">
            Name *
          </label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/10 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-gray-500 focus:border-brand focus:ring-brand"
            placeholder="Jane Doe"
          />
          {errors.name && <p className="mt-1 text-xs text-red-600 dark:text-red-300">{errors.name.message}</p>}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-gray-200" htmlFor="email">
              Email *
            </label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/10 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-gray-500 focus:border-brand focus:ring-brand"
              placeholder="you@company.com"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600 dark:text-red-300">{errors.email.message}</p>}
          </div>
          <div>
            <label className="text-sm font-semibold text-slate-700 dark:text-gray-200" htmlFor="phone">
              Phone
            </label>
            <input
              id="phone"
              type="tel"
              {...register('phone')}
              className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/10 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-gray-500 focus:border-brand focus:ring-brand"
              placeholder="+256 700 000 000"
            />
            {errors.phone && <p className="mt-1 text-xs text-red-600 dark:text-red-300">{errors.phone.message}</p>}
          </div>
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700 dark:text-gray-200" htmlFor="service">
            Service of interest *
          </label>
          <select
            id="service"
            {...register('service')}
            className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/10 px-4 py-3 text-sm text-slate-900 dark:text-white focus:border-brand focus:ring-brand"
          >
            <option value="">Select</option>
            {contactServices.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          {errors.service && <p className="mt-1 text-xs text-red-600 dark:text-red-300">{errors.service.message}</p>}
        </div>
        <div>
          <label className="text-sm font-semibold text-slate-700 dark:text-gray-200" htmlFor="message">
            Message *
          </label>
          <textarea
            id="message"
            rows="4"
            {...register('message')}
            className="mt-2 w-full rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-white/10 px-4 py-3 text-sm text-slate-900 dark:text-white placeholder:text-gray-500 focus:border-brand focus:ring-brand"
            placeholder="Share scope, timelines, and any constraints..."
          />
          {errors.message && <p className="mt-1 text-xs text-red-600 dark:text-red-300">{errors.message.message}</p>}
        </div>
        <input type="text" className="hidden" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
      </div>

      <Button type="submit" className="mt-6 w-full justify-center gap-2" disabled={isSubmitting}>
        {isSubmitting ? (
          <>
            <Loader2 className="animate-spin" size={18} /> Sending...
          </>
        ) : (
          'Submit request'
        )}
      </Button>

      {submitted && (
        <div className="mt-4 inline-flex items-center gap-2 rounded-2xl border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm text-green-100">
          <CheckCircle2 size={18} />
          Thanks! Our engineers will respond shortly.
        </div>
      )}
    </form>
  )
}


