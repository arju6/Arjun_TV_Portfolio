import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'

const links = ['Home', 'About', 'Skills', 'Projects', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')
  const toggle = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const sections = links.map(label => document.getElementById(label.toLowerCase()))
    function updateActive() {
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 1
      const current = sections.findLast(section => section.getBoundingClientRect().top <= Math.max(120, innerHeight * 0.26))
      setActive(bottom ? 'contact' : current?.id ?? 'home')
    }

    updateActive()
    const observer = new ResizeObserver(updateActive)
    sections.forEach(section => observer.observe(section))
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <header className="site-nav" ref={header}>
      <a className="brand" href="#home" aria-label="Arjun T V home" onClick={() => setOpen(false)}>
        <img src={import.meta.env.BASE_URL + 'at.svg'} width="50" height="31" alt="" />
      </a>
      <button ref={toggle} className="menu-toggle" aria-controls="navigation" aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav data-lenis-prevent="" id="navigation" aria-label="Primary" data-open={open}>
        {links.map(label => {
          const id = label.toLowerCase()
          return (
            <a key={id} href={'#' + id} onClick={() => setOpen(false)}
              aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          )
        })}
      </nav>
      <a className="button dark talk" href="#contact" onClick={() => setOpen(false)}>
        Let’s Talk <ArrowUpRight size={17} />
      </a>
    </header>
  )
}
