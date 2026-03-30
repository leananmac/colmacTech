import { forwardRef } from 'react'
import clsx from 'clsx'

const baseClasses =
  'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold dark:font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:opacity-60 disabled:cursor-not-allowed'

const variantClasses = {
  primary: 'bg-brand text-white hover:bg-brand-dark shadow-glow',
  secondary:
    'bg-white dark:bg-transparent text-slate-900 dark:text-white border border-slate-300 dark:border-white/20 hover:border-brand hover:text-brand shadow-inner',
  ghost: 'bg-white/10 text-slate-900 dark:bg-white/10 dark:text-white hover:bg-white/20',
}

export const Button = forwardRef(({ as, variant = 'primary', className, children, ...props }, ref) => {
  const Component = as ?? 'button'
  return (
    <Component ref={ref} className={clsx(baseClasses, variantClasses[variant], className)} {...props}>
      {children}
    </Component>
  )
})

Button.displayName = 'Button'