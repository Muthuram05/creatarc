import './Portfolio.css'
import { FEATURES } from '../config/features.js'

const FILTERS = ['All', 'Identity', 'Creative', 'L&D', 'Growth']

const WORK = [
  {
    title: 'The CreatARC Brand Film',
    cat: 'Creative',
    note: 'Our flagship proof piece',
    span: 'featured',
    hue: 'a',
  },
  {
    title: 'The CreatARC Identity System',
    cat: 'Identity',
    note: 'Logo, language & visual grammar',
    span: 'std',
    hue: 'c',
  },
  {
    title: 'creatarc.in — This Website',
    cat: 'Growth',
    note: 'Built to convert, end to end',
    span: 'std',
    hue: 'd',
  },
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
          <p className="portfolio__note">
            We're new — and honest about it. Until the first client case studies
            land, the proof is the brand you're looking at right now. Everything
            here, we built for ourselves.
          </p>
        </div>

        {FEATURES.portfolioFilters && (
          <div className="portfolio__filters reveal">
            {FILTERS.map((f, i) => (
              <button
                key={f}
                className={`portfolio__filter ${i === 0 ? 'is-active' : ''}`}
                type="button"
              >
                {f}
              </button>
            ))}
          </div>
        )}

        <div className="portfolio__grid">
          {WORK.map((w) => (
            <a
              href="#contact"
              key={w.title}
              className={`work-tile work-tile--${w.span} work-tile--${w.hue} reveal`}
            >
              <div className="work-tile__overlay">
                <span className="work-tile__cat">{w.cat}</span>
                <span className="work-tile__title">{w.title}</span>
                <span className="work-tile__note">{w.note}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
