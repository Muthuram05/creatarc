import './StatsBand.css'

const STATS = [
  { value: '80+', label: 'Projects Delivered' },
  { value: '35+', label: 'Brands Transformed' },
  { value: '12', label: 'Countries Reached' },
  { value: '97%', label: 'Client Retention' },
]

export default function StatsBand() {
  return (
    <section className="statsband">
      <div className="container statsband__inner">
        {STATS.map((s) => (
          <div className="statsband__item" key={s.label}>
            <span className="statsband__value">{s.value}</span>
            <span className="statsband__label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
