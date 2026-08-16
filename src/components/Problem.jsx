import './Problem.css'

const STATS = [
  { value: '68%', label: 'of consumers say inconsistent branding damages trust' },
  { value: '3×', label: 'more revenue for brands with strong creative consistency' },
  { value: '74%', label: 'of SMEs underinvest in their visual identity in year one' },
  { value: '91%', label: 'of buyers remember visuals over text alone' },
]

export default function Problem() {
  return (
    <section className="problem">
      <div className="container problem__inner">
        <div className="problem__head reveal">
          <p className="eyebrow">The Problem</p>
          <h2 className="display problem__title">
            Most Businesses
            <br />
            <span className="accent-yellow">Look</span> Exactly
            <br />
            Like The Rest.
          </h2>
          <p className="problem__copy">
            Weak brand identity. Inconsistent creative output. Teams that can
            produce work but not great work. The gap between where you are and
            where you want to be is a creativity problem — and we solve it.
          </p>
          <a href="#services" className="problem__link">
            How We Fix It →
          </a>
        </div>

        <div className="problem__stats">
          {STATS.map((s) => (
            <div className="stat-card reveal" key={s.value}>
              <span className="stat-card__value accent-yellow">{s.value}</span>
              <span className="stat-card__label">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
