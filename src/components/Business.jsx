import { useState } from 'react'
import QuestionnaireModal from './QuestionnaireModal.jsx'
import { businessSteps } from '../data/businessForm.js'
import './Business.css'

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const IconResearch = () => (
  <svg {...iconProps}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.2 15.2 21 21" />
    <path d="M8 10.5a2.5 2.5 0 0 1 2.5-2.5" />
  </svg>
)

const IconInsights = () => (
  <svg {...iconProps}>
    <path d="M4 20V4" />
    <path d="M4 20h16" />
    <rect x="7" y="12" width="2.6" height="5" rx="0.6" />
    <rect x="11.7" y="8.5" width="2.6" height="8.5" rx="0.6" />
    <rect x="16.4" y="5.5" width="2.6" height="11.5" rx="0.6" />
  </svg>
)

const IconStrategy = () => (
  <svg {...iconProps}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.6" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
)

const IconData = () => (
  <svg {...iconProps}>
    <path d="M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

const IconPartner = () => (
  <svg {...iconProps}>
    <circle cx="9" cy="9" r="2.8" />
    <path d="M3.5 18.5c0-2.8 2.5-4.6 5.5-4.6s5.5 1.8 5.5 4.6" />
    <path d="M16 6.6a2.6 2.6 0 0 1 0 5" />
    <path d="M17.5 14.2c2 .5 3.5 1.9 3.5 4.3" />
  </svg>
)

const FEATURES = [
  { icon: <IconResearch />, label: ['In-Depth', 'Market Research'] },
  { icon: <IconInsights />, label: ['Actionable', 'Insights'] },
  { icon: <IconStrategy />, label: ['Strategic', 'Advantage'] },
  { icon: <IconData />, label: ['Data-Driven', 'Decisions'] },
  { icon: <IconPartner />, label: ['Business Growth', 'Partner'] },
]

export default function Business() {
  const [open, setOpen] = useState(false)

  return (
    <section id="business" className="business">
      <div className="container business__inner">
        <div className="business__content">
          <h2 className="business__title reveal">
            <span className="accent-yellow">Market</span>
            <br />
            <span className="accent-yellow">Intelligence</span>
            <br />
            Specialist.
          </h2>

          <p className="business__subtitle reveal">We Compete For You.</p>

          <p className="business__lead reveal">
            We dive deep into the market, decode the data, and deliver
            actionable insights that give your business the edge it deserves.
          </p>

          <div className="business__actions reveal">
            <button
              className="btn btn--primary business__cta"
              onClick={() => setOpen(true)}
            >
              Begin Onboarding →
            </button>
          </div>

          <ul className="business__features reveal">
            {FEATURES.map((f) => (
              <li key={f.label.join(' ')} className="business__feature">
                <span className="business__feature-icon">{f.icon}</span>
                <span className="business__feature-label">
                  {f.label[0]}
                  <br />
                  {f.label[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <QuestionnaireModal
        open={open}
        onClose={() => setOpen(false)}
        title="Business Onboarding"
        subtitle="Help us understand your business. Move through each section step by step — it takes about 5 minutes."
        steps={businessSteps}
      />
    </section>
  )
}
