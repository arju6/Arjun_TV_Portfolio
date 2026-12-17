import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

function enableMotion(indicator) {
  const lenis = new Lenis({ autoRaf: true, lerp: 0.13 })
  function updateProgress({ progress }) {
    indicator.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`
  }
  lenis.on('scroll', updateProgress)
  updateProgress(lenis)

  // Preserve fragment history, keyboard focus and modified clicks.
  function navigate(event) {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.altKey) return
    const link = event.target.closest('a[href^="#"]')
    if (!link || link.target || link.hasAttribute('download')) return
    const section = document.getElementById(link.hash.slice(1))
    if (!section) return

    event.preventDefault()
    if (location.hash !== link.hash) history.pushState(null, '', link.hash)
    section.focus({ preventScroll: true })
    lenis.scrollTo(section, { duration: 0.85 })
  }
  const reset = () => lenis.reset()
  document.addEventListener('click', navigate)
  window.addEventListener('popstate', reset)

  const observer = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue
      observer.unobserve(target)
      target.classList.add('entered')
    }
  })
  const elements = document.querySelectorAll('.section-heading, .bio, .panel, .contact-card')
  elements.forEach(element => observer.observe(element))

  return () => {
    observer.disconnect()
    elements.forEach(element => element.classList.remove('entered'))
    document.removeEventListener('click', navigate)
    window.removeEventListener('popstate', reset)
    lenis.destroy()
  }
}

export default function ScrollEffects() {
  const indicator = useRef(null)
  useEffect(() => {
    // React can mount after the browser has already looked for the fragment.
    if (location.hash && window.scrollY === 0) {
      const target = document.getElementById(location.hash.slice(1))
      if (target?.matches('section')) {
        target.focus({ preventScroll: true })
        target.scrollIntoView()
      }
    }

    const motion = matchMedia('(prefers-reduced-motion: no-preference)')
    let dispose
    function syncMotion() {
      dispose?.()
      dispose = motion.matches ? enableMotion(indicator.current) : undefined
    }
    syncMotion()
    motion.addEventListener('change', syncMotion)
    return () => {
      motion.removeEventListener('change', syncMotion)
      dispose?.()
    }
  }, [])

  return <div ref={indicator} className="scroll-progress" aria-hidden="true" />
}
