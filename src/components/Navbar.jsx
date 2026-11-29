import { useEffect, useState } from 'react'
import Logo from './Logo.jsx'
import { useFlag } from '../flags.jsx'
import './Navbar.css'

const ALL_LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'For Businesses', href: '#business' },
  { label: 'For Freelancers', href: '#careers' },
  { label: 'How It Works', href: '#work' },
  { label: 'About Us', href: '#studio' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const forBusinesses = useFlag('for_businesses', true)
  const forFreelancers = useFlag('for_freelancers', true)

  // Hide a nav link together with the section it opens.
  const LINKS = ALL_LINKS.filter(
    (l) =>
      (l.href !== '#business' || forBusinesses) &&
      (l.href !== '#careers' || forFreelancers),
  )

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
          <Logo withTagline />
        </a>

        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <div className="nav__cta-group nav__cta-group--mobile">
            <a href="#contact" className="btn btn--primary" onClick={() => setOpen(false)}>
              Post a Task →
            </a>
          </div>
        </nav>

        <div className="nav__cta-group">
          <a href="#contact" className="btn btn--primary">
            Post a Task →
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
