import './Problem.css'

const PILLARS = [
  {
    num: '01',
    title: 'Inconsistent Identity',
    copy: 'A brand that looks and feels different everywhere it shows up — so it never quite sticks.',
  },
  {
    num: '02',
    title: 'Inconsistent Creative',
    copy: 'Output that can be produced, but not reliably produced well. Quality that swings with whoever made it.',
  },
  {
    num: '03',
    title: 'Inconsistent Teams',
    copy: 'No documented process. When people leave, the knowledge walks out the door with them.',
  },
]

export default function Problem() {
  return (
    <section className="problem">
      <div className="container problem__inner">
        <div className="problem__head reveal">
          <p className="eyebrow">The Problem We Solve</p>
          <h2 className="display problem__title">
            Businesses Don't Fail
            <br />
            From A Lack Of Ambition.
            <br />
            <span className="accent-yellow">They Fail From A Lack</span>
            <br />
            Of Consistency.
          </h2>
          <p className="problem__copy">
            Inconsistent identity, inconsistent creative output, and undocumented
            internal processes are the shared thread across struggling businesses
            — regardless of industry. We don't just make you look good. We make
            your business run well, consistently.
          </p>
          <a href="#services" className="problem__link">
            See How We Fix It →
          </a>
        </div>

        <div className="problem__stats">
          {PILLARS.map((p) => (
            <div className="pillar-card reveal" key={p.num}>
              <span className="pillar-card__num accent-yellow">{p.num}</span>
              <span className="pillar-card__title">{p.title}</span>
              <span className="pillar-card__copy">{p.copy}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
