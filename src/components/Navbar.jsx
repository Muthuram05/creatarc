import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import './Navbar.css'

const LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Studio', href: '#studio' },
  { label: 'Careers', href: '#careers' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <a href="#top" className="nav__logo">
          <Logo />
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="nav__cta-group nav__cta-group--mobile">
            <a href="#careers" className="btn btn--ghost" onClick={() => setOpen(false)}>
              Join Us
            </a>
            <a href="#contact" className="btn btn--primary" onClick={() => setOpen(false)}>
              Work With Us
            </a>
          </div>
        </nav>

        <div className="nav__cta-group">
          <a href="#careers" className="btn btn--ghost">
            Join Us
          </a>
          <a href="#contact" className="btn btn--primary">
            Work With Us
          </a>
        </div>

        <button
          className={`nav__burger ${open ? 'is-open' : ''}`}
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
