import { useConfig } from '../flags.jsx'
import { WHATSAPP_NUMBER } from '../config/contact.js'
import './Careers.css'

const TASKS = [
  {
    id: 'CA-118',
    title: 'Brand Strategist',
    brief:
      'Positioning and messaging for a Coimbatore real-estate brand refresh. Live client, defined scope.',
    tags: ['Brand Strategy', 'Positioning', 'Messaging'],
  },
  {
    id: 'CA-124',
    title: 'Motion Designer',
    brief:
      '10–15s brand-film cutdowns for social, built from existing footage. Fast turnaround.',
    tags: ['After Effects', 'Motion Graphics', 'Social Cutdowns'],
  },
  {
    id: 'CA-131',
    title: 'Copywriter / Content Lead',
    brief:
      'Website and campaign copy in the CreatARC "for Sale" voice — bold, punchy, problem-first.',
    tags: ['Brand Voice', 'Web Copy', 'Campaigns'],
  },
  {
    id: 'CA-137',
    title: 'L&D Facilitator',
    brief:
      'Run a 2-day creative-team upskilling workshop, in-person in Tamil Nadu.',
    tags: ['Facilitation', 'Creative Coaching', 'Workshops'],
  },
]

const STEPS = [
  { n: '01', title: 'Discover', text: 'Browse live tasks below — real briefs, real clients.' },
  { n: '02', title: 'Apply via WhatsApp', text: 'Tap Apply — your message is pre-filled with the Task ID.' },
  { n: '03', title: 'Get Verified', text: 'We review your portfolio over WhatsApp and match you.' },
]

export default function Careers() {
  const waNumber = useConfig('whatsapp_number', WHATSAPP_NUMBER)
  const waLink = (taskId) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(
      `Hi CreatARC, I'd like to apply for task ${taskId}. Here's my portfolio:`,
    )}`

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
                  <span className="careers__step-body">
                    <strong>{s.title}</strong>
                    {s.text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="careers__grid">
          {TASKS.map((t) => (
            <article className="role-card reveal" key={t.id}>
              <div className="role-card__head">
                <div>
                  <h3 className="role-card__title">{t.title}</h3>
                  <span className="role-card__type">Task {t.id}</span>
                </div>
                <span className="role-card__open">● Open</span>
              </div>
              <p className="role-card__brief">{t.brief}</p>
              <div className="role-card__tags">
                {t.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href={waLink(t.id)}
                target="_blank"
                rel="noreferrer"
                className="btn btn--green btn--block role-card__apply"
              >
                Apply on WhatsApp →
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
