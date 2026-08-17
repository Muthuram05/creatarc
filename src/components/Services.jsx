import './Services.css'

const SERVICES = [
  {
    num: '01',
    icon: '✦',
    title: 'Identity for Sale',
    kicker: 'Identity Creation',
    copy: 'Brand systems that mean something. Logos, language, and visual grammar — built to own a category, not blend into one.',
    flagship: false,
  },
  {
    num: '02',
    icon: '▶',
    title: 'Creativity for Sale',
    kicker: 'Creatives',
    copy: 'Video, photography, copywriting, and design that stops the scroll and moves people to act — produced reliably well.',
    flagship: false,
  },
  {
    num: '03',
    icon: '◆',
    title: 'Consistency for Sale',
    kicker: 'L&D Team Formation',
    copy: 'Our flagship. Data-driven L&D, not generic training — we build your team’s "syllabus" from real competitive, sales, and trend data specific to your business.',
    flagship: true,
  },
  {
    num: '04',
    icon: '↗',
    title: 'Growth for Sale',
    kicker: 'Business Growth & Sales',
    copy: 'Strategy, funnels, and positioning that convert attention into revenue.',
    flagship: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services__head reveal">
          <p className="eyebrow">What We Do</p>
          <h2 className="display services__title">
            Four Services.
            <br />
            <span className="accent-yellow">One System.</span>
          </h2>
          <p className="services__intro">
            Every project starts with understanding your business. That's what
            makes everything we build for you actually fit — with L&amp;D as the
            entry point that unlocks the other three.
          </p>
        </div>

        <div className="services__grid">
          {SERVICES.map((s) => (
            <article
              className={`service-card reveal ${s.flagship ? 'service-card--popular' : ''}`}
              key={s.num}
            >
              {s.flagship && <span className="service-card__badge">Flagship</span>}
              <div className="service-card__top">
                <span className="service-card__num">{s.num}</span>
                <span className="service-card__icon">{s.icon}</span>
              </div>
              <span className="service-card__kicker">{s.kicker}</span>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__copy">{s.copy}</p>
              <a href="#contact" className="service-card__link">
                Learn More →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
