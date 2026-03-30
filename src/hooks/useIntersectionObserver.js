import { useEffect, useRef, useState } from 'react'

export const useIntersectionObserver = ({ threshold = 0.2, triggerOnce = true } = {}) => {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true)
            if (triggerOnce) observerInstance.unobserve(entry.target)
          } else if (!triggerOnce) {
            setIsVisible(false)
          }
        })
      },
      { threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold, triggerOnce])

  return { ref, isVisible }
}

