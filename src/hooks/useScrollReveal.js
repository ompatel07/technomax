import { useEffect, useRef } from 'react'

/**
 * Adds the `.reveal` base class behaviour: elements with data-reveal fade
 * and slide up into view once they cross the viewport threshold. Runs once
 * per mount and cleans up its observer on unmount.
 */
export default function useScrollReveal(deps = []) {
  const scopeRef = useRef(null)

  useEffect(() => {
    const root = scopeRef.current || document
    const elements = root.querySelectorAll('[data-reveal]')

    if (!elements.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-reveal-delay')
            if (delay) {
              entry.target.style.transitionDelay = `${delay}ms`
            }
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -60px 0px' },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return scopeRef
}
