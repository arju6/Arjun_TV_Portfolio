import { useState, useEffect, useRef } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Qualifications', '#qualifications'],
  ['Projects', '#projects'],
  ['Certificates', '#certificates'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('home')

  const pendingSection = useRef(null)

  useEffect(() => {
    const sections = links.map(([, href]) => document.querySelector(href))
    let offset = 0

    function updateActive() {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
      const current = atBottom ? sections.at(-1) : sections.findLast(section =>
        section.getBoundingClientRect().top <= offset + 1
      ) ?? sections[0]

      if (pendingSection.current && pendingSection.current !== current.id) return
      pendingSection.current = null
      setActiveId(current.id)
    }

    function refreshOffset() {
      offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      updateActive()
    }

    function releaseSelection() {
      pendingSection.current = null
      updateActive()
    }

    refreshOffset()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('scrollend', releaseSelection)
    window.addEventListener('resize', refreshOffset)
    window.addEventListener('wheel', releaseSelection, { passive: true })
    window.addEventListener('touchstart', releaseSelection, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('scrollend', releaseSelection)
      window.removeEventListener('resize', refreshOffset)
      window.removeEventListener('wheel', releaseSelection)
      window.removeEventListener('touchstart', releaseSelection)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setOpen(false)
    const id = href.replace('#', '')
    const target = document.getElementById(id)
    if (target) {
      const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const destination = Math.max(0, Math.min(maxScroll, window.scrollY + target.getBoundingClientRect().top - offset))
      pendingSection.current = Math.abs(destination - window.scrollY) > 1 ? id : null
      target.scrollIntoView({ behavior: 'smooth' })
      setActiveId(id)
      window.history.pushState(null, '', href)
    }
  }

  return (
    <>
      <header className="site-nav">
        <a className="brand" href="#home" onClick={(e) => handleNavClick(e, '#home')}>
          ARJUN T V
        </a>
        <button
          className="mobile-menu"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
          {links.map(([label, href]) => {
            const id = href.replace('#', '')
            const isActive = activeId === id
            return (
              <a
                key={href}
                aria-current={isActive ? 'location' : undefined}
                className={isActive ? 'active' : ''}
                href={href}
                onClick={(e) => handleNavClick(e, href)}
              >
                {label}
              </a>
            )
          })}
        </nav>
      </header>
      {open && (
        <div
          className="nav-backdrop"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}
    </>
  )
}
