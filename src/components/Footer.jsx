import Logo from './Logo.jsx'
import './Footer.css'

const COLS = [
  {
    heading: 'Services',
    links: ['Identity Creation', 'Creative Production', 'L&D Formation', 'Growth & Sales'],
  },
  {
    heading: 'Company',
    links: ['Work', 'Studio', 'Careers', 'Contact'],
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
            A creative and business growth agency built for brands that want to
            keep, not follow. Chennai-based. Remote-ready.
          </p>
        </div>

        {COLS.map((c) => (
          <div className="footer__col" key={c.heading}>
            <h4>{c.heading}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#top">{l}</a>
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
