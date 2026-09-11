import { useState } from 'react'
import QuestionnaireModal from './QuestionnaireModal.jsx'
import { freelanceSteps } from '../data/freelanceForm.js'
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
        <p className="cta-eyebrow">
          We Make Business Possibilities To
          <span className="cta-eyebrow__line" aria-hidden="true" />
        </p>

        <h2 className="welcome__title">
          <span className="accent-yellow">Actionable</span>
          <br />
          Tasks.
        </h2>

        <p className="welcome__lead">
          Real businesses. Genuine projects.
          <br />
          Find the right task, showcase your skills, and grow your freelance
          journey — with Creatarc.
        </p>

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

        <button
          className="btn btn--primary welcome__cta"
          onClick={() => setOpen(true)}
        >
          Explore Tasks →
        </button>
      </div>

      <QuestionnaireModal
        open={open}
        onClose={() => setOpen(false)}
        title="Freelancer Registration"
        subtitle="This questionnaire helps CreatARC understand your professional profile, skills, availability, and working style. Please provide accurate and complete information."
        steps={freelanceSteps}
      />
    </section>
  )
}
