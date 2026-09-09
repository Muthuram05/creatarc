import { useState } from 'react'
import QuestionnaireModal from './QuestionnaireModal.jsx'
import { businessSteps } from '../data/businessForm.js'
import './CtaSection.css'

const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const IconVerified = () => (
  <svg {...iconProps}>
    <path d="M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

const IconFlexible = () => (
  <svg {...iconProps}>
    <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5z" />
  </svg>
)

const IconSecure = () => (
  <svg {...iconProps}>
    <circle cx="10" cy="8.5" r="3.2" />
    <path d="M3.5 19c0-3 2.9-5 6.5-5 1.5 0 2.9.35 4 .95" />
    <path d="M17.5 15.5v5" />
    <path d="M15 18h5" />
  </svg>
)

const CTA_FEATURES = [
  { icon: <IconVerified />, label: ['Verified', 'Businesses'] },
  { icon: <IconFlexible />, label: ['Flexible', 'Work'] },
  { icon: <IconSecure />, label: ['Secure', 'Payments'] },
]

export default function StartProject() {
  const [open, setOpen] = useState(false)

  return (
    <section className="cta-section cta-section--business">
      <div className="container welcome reveal">
        <p className="eyebrow">Let's Talk</p>
        <h2 className="display welcome__title">
          <span className="accent-yellow">Actionable</span>
          <br />
          Tasks.
        </h2>

        <div className="welcome__body">
          <p>Glad to have you here! 🚀</p>
          <p>
            You've officially connected with a team that believes{' '}
            <strong>good ideas deserve great execution.</strong>
          </p>
          <p>
            Tell us what you're looking to build, grow, or transform — we're here
            to listen, collaborate, and make it happen. 💡🤝
          </p>
          <p>
            No boring formalities. Just{' '}
            <strong>ideas → strategy → execution → results.</strong> ⚡
          </p>
        </div>

        <p className="welcome__sign">
          So, let's get the conversation started!
          <br />
          <span className="welcome__highlight-inline">
            What are we creating together? 👀🔥
          </span>
          <br />
          <span className="accent-yellow welcome__tagline">
            Welcome to the CreatARC journey!
          </span>{' '}
          💜💛
        </p>

        <button
          className="btn btn--primary cta-section__btn"
          onClick={() => setOpen(true)}
        >
          Begin Onboarding →
        </button>

        <ul className="cta-features">
          {CTA_FEATURES.map((f) => (
            <li key={f.label.join(' ')} className="cta-feature">
              <span className="cta-feature__icon">{f.icon}</span>
              <span className="cta-feature__label">
                {f.label[0]}
                <br />
                {f.label[1]}
              </span>
            </li>
          ))}
        </ul>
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
