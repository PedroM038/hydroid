import { useEffect, useRef, useState } from 'react'

type UseInViewOptions = {
  rootMargin?: string
  threshold?: number
  once?: boolean
}

export function useInView<T extends Element>({
  rootMargin = '0px 0px -12% 0px',
  threshold = 0.12,
  once = true,
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (!('IntersectionObserver' in window)) {
      const timeoutId = setTimeout(() => setIsInView(true), 0)
      return () => clearTimeout(timeoutId)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          if (once) observer.unobserve(entry.target)
        } else if (!once) {
          setIsInView(false)
        }
      },
      { rootMargin, threshold },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [once, rootMargin, threshold])

  return { ref, isInView }
}
