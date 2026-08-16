import './Careers.css'

const ROLES = [
  {
    title: 'Brand Strategist',
    type: 'Project-Based',
    tags: ['Brand Strategy', 'Positioning', 'Research', 'Storytelling'],
  },
  {
    title: 'Motion Designer',
    type: 'Freelance',
    tags: ['After Effects', 'Cinema 4D', 'Motion Graphics', 'Storyboarding'],
  },
  {
    title: 'Copywriter / Content Lead',
    type: 'Hybrid',
    tags: ['Long-Form', 'Brand Voice', 'Social Copy', 'SEO'],
  },
  {
    title: 'L&D Facilitator',
    type: 'Contract',
    tags: ['Training Design', 'Workshop Facilitation', 'Creative Coaching'],
  },
]

const STEPS = [
  { n: '01', text: 'Apply via WhatsApp with your portfolio' },
  { n: '02', text: '30-minute call to understand your strengths' },
  { n: '03', text: 'Matched to a live project within 7 days' },
]

export default function Careers() {
  return (
    <section id="careers" className="careers">
      <div className="container">
        <div className="careers__top">
          <div className="careers__intro reveal">
            <p className="eyebrow">Join The Collective</p>
            <h2 className="display careers__title">
              Work On
              <br />
              Real
              <br />
              <span className="accent-yellow">Projects.</span>
            </h2>
          </div>

          <div className="careers__pitch reveal">
            <p>
              We work with talented freelancers and creative professionals on
              live projects. No filler tasks, no unpaid work — just real briefs
              with real clients.
            </p>
            <ul className="careers__steps">
              {STEPS.map((s) => (
                <li key={s.n}>
                  <span className="careers__step-num">{s.n}</span>
                  {s.text}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="careers__grid">
          {ROLES.map((r) => (
            <article className="role-card reveal" key={r.title}>
              <div className="role-card__head">
                <div>
                  <h3 className="role-card__title">{r.title}</h3>
                  <span className="role-card__type">{r.type}</span>
                </div>
                <span className="role-card__open">● Open</span>
              </div>
              <div className="role-card__tags">
                {r.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <a href="#contact" className="btn btn--green btn--block role-card__apply">
                Apply on WhatsApp →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
