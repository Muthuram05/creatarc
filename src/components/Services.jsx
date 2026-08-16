import './Services.css'

const SERVICES = [
  {
    num: '01',
    icon: '✦',
    title: 'Identity Creation',
    copy: 'Brand systems that mean something. Logos, language, visual grammar — built to own a category, not blend into one.',
    popular: false,
  },
  {
    num: '02',
    icon: '▶',
    title: 'Creative Production',
    copy: 'Video, photography, copywriting, and design that stops the scroll and moves people to act.',
    popular: false,
  },
  {
    num: '03',
    icon: '◆',
    title: 'L&D Team Formation',
    copy: 'Our flagship. We embed creative learning & development teams inside your organization — training people to think and produce at agency level.',
    popular: true,
  },
  {
    num: '04',
    icon: '↗',
    title: 'Business Growth & Sales',
    copy: 'Strategy, funnels, and positioning that converts attention into revenue.',
    popular: false,
  },
]

export default function Services() {
  return (
    <section id="services" className="services">
      <div className="container">
        <div className="services__head reveal">
          <p className="eyebrow">What We Do</p>
          <h2 className="display services__title">
            Four Ways To
            <br />
            <span className="accent-yellow">Grow.</span>
          </h2>
        </div>

        <div className="services__grid">
          {SERVICES.map((s) => (
            <article
              className={`service-card reveal ${s.popular ? 'service-card--popular' : ''}`}
              key={s.num}
            >
              {s.popular && <span className="service-card__badge">Popular</span>}
              <div className="service-card__top">
                <span className="service-card__num">{s.num}</span>
                <span className="service-card__icon">{s.icon}</span>
              </div>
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
