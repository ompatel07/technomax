import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Keeps navigation feeling native across the new multi-page routes:
 * - Plain route change -> scroll to top.
 * - Route change with a #hash (e.g. Certifications / Contact links that
 *   live on the Home page) -> scroll the target section into view once
 *   it has mounted.
 */
export default function ScrollToTop() {
  // `key` changes on every navigation, so re-clicking a link that points at the
  // section you are already on still re-runs the scroll.
  const { pathname, hash, key } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      // Wait a tick for the destination page to render before scrolling.
      const raf = requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (!el) {
          window.scrollTo({ top: 0 })
          return
        }
        // The site header is fixed, so a plain scrollIntoView would tuck the
        // section heading underneath it. Offset by the real header height.
        const header = document.querySelector('.site-header')
        const offset = header ? header.getBoundingClientRect().height : 0
        const top = el.getBoundingClientRect().top + window.scrollY - offset
        window.scrollTo({ top: Math.max(top, 0), behavior: 'smooth' })
      })
      return () => cancelAnimationFrame(raf)
    }

    window.scrollTo({ top: 0 })
  }, [pathname, hash, key])

  return null
}
