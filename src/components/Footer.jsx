import Logo from './Logo.jsx'
import './Footer.css'

const COLS = [
  {
    heading: 'Services',
    links: [
      { label: 'Identity Creation', href: '#services' },
      { label: 'Creatives', href: '#services' },
      { label: 'L&D Team Formation', href: '#services' },
      { label: 'Business Growth & Sales', href: '#services' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#top' },
      { label: 'Work', href: '#work' },
      { label: 'Studio', href: '#studio' },
      { label: 'Careers', href: '#careers' },
      { label: 'Insights', href: '#studio' },
      { label: 'Contact', href: '#contact' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <a href="#top" className="footer__logo">
            <Logo withTagline className="logo--lg" />
          </a>
          <p>
            A Coimbatore-founded creative &amp; business growth agency, bringing
            identity, creative excellence, and consistency to businesses across
            Tamil Nadu.
          </p>
        </div>

        {COLS.map((c) => (
          <div className="footer__col" key={c.heading}>
            <h4>{c.heading}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="container footer__bottom">
        <span>© 2026 CreatARC. All rights reserved.</span>
        <span>Creativity For Sale.</span>
      </div>
    </footer>
  )
}
