export const splitServiceBullets = (bullets = []) =>
  bullets.map((line, idx) => ({
    id: `${line}-${idx}`,
    text: line,
  }))

export const scrollToHash = (hash) => {
  if (!hash) return
  const el = document.querySelector(hash)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

export const getYear = () => new Date().getFullYear()

