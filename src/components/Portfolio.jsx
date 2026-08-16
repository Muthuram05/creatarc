import './Portfolio.css'

const WORK = [
  { title: 'Vantage Rebrand', cat: 'Identity', span: 'tall', hue: 'a' },
  { title: 'Neon Nights', cat: 'Production', span: 'wide', hue: 'b' },
  { title: 'Field Sessions', cat: 'Content', span: 'wide', hue: 'c' },
  { title: 'Meridian L&D Program', cat: 'L&D', span: 'tall', hue: 'd', featured: true },
]

export default function Portfolio() {
  return (
    <section id="work" className="portfolio">
      <div className="container">
        <div className="portfolio__head reveal">
          <div>
            <p className="eyebrow">Portfolio</p>
            <h2 className="display portfolio__title">
              Selected
              <br />
              <span className="accent-yellow">Work.</span>
            </h2>
          </div>
          <a href="#work" className="btn btn--ghost portfolio__all">
            Full Portfolio →
          </a>
        </div>

        <div className="portfolio__grid">
          {WORK.map((w) => (
            <a
              href="#work"
              key={w.title}
              className={`work-tile work-tile--${w.span} work-tile--${w.hue} reveal ${
                w.featured ? 'work-tile--featured' : ''
              }`}
            >
              <div className="work-tile__overlay">
                <span className="work-tile__cat">{w.cat}</span>
                <span className="work-tile__title">{w.title}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
