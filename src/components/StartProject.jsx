import { useState } from 'react'
import QuestionnaireModal from './QuestionnaireModal.jsx'
import { businessSteps } from '../data/businessForm.js'
import './CtaSection.css'

export default function StartProject() {
  const [open, setOpen] = useState(false)

  return (
    <section className="cta-section cta-section--business">
      <div className="container welcome reveal">
        <p className="eyebrow">Let's Talk</p>
        <h2 className="display welcome__title">
          <span className="welcome__emoji">🔥</span> Hey! Welcome to{' '}
          <span className="accent-yellow">CreatARC!</span>{' '}
          <span className="welcome__emoji">👋✨</span>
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
