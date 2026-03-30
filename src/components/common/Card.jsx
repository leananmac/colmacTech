import clsx from 'clsx'

export const Card = ({ children, className, border = true }) => (
  <div
    className={clsx(
      'glass-panel rounded-3xl p-6 shadow-[0_20px_60px_rgba(0,0,0,0.35)]',
      border && 'border border-slate-200 dark:border-white/10',
      className,
    )}
  >
    {children}
  </div>
)

