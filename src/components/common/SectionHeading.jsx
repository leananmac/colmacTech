export const SectionHeading = ({ eyebrow, title, copy }) => (
  <div className="max-w-2xl">
    {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand">{eyebrow}</p>}
    {/* Keep the gradient but increase weight for light-mode readability */}
    <div className="mt-3 text-gradient font-display text-3xl sm:text-4xl font-semibold sm:font-bold">{title}</div>
    {copy && <p className="mt-4 text-base text-slate-700 dark:text-gray-300">{copy}</p>}
  </div>
)

