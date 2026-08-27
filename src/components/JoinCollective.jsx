import { useState } from 'react'
import QuestionnaireModal from './QuestionnaireModal.jsx'
import { freelanceSteps } from '../data/freelanceForm.js'
import './CtaSection.css'

export default function JoinCollective() {
  const [open, setOpen] = useState(false)

  return (
    <section className="cta-section cta-section--freelance">
      <div className="container welcome reveal">
        <p className="eyebrow">Welcome</p>
        <h2 className="display welcome__title">
          <span className="welcome__emoji">🚀</span> Welcome to{' '}
          <span className="accent-yellow">CreatARC</span>{' '}
          <span className="welcome__emoji">🎨</span>
        </h2>

        <div className="welcome__body">
          <p>
            You haven't just joined a network — you've entered a creative
            ecosystem where talent turns into impact and ideas become
            opportunities.
          </p>
          <p>
            Here, projects meet people, collaboration sparks growth, and every
            skill finds its stage.
          </p>
          <p>
            Expect bold challenges, meaningful work, and connections that push
            you further.
          </p>
          <p className="welcome__highlight">
            Your talent. Our ecosystem. Limitless possibilities.
          </p>
        </div>

        <p className="welcome__sign">
          <span className="welcome__fire">🔥</span> Let's create something
          unforgettable.
          <br />
          <span className="welcome__team">— Team CreatARC</span>
          <br />
          <span className="accent-yellow welcome__tagline">
            Creativity for Sale
          </span>
        </p>

        <button
          className="btn btn--primary cta-section__btn"
          onClick={() => setOpen(true)}
        >
          Start Your Application →
        </button>
      </div>

      <QuestionnaireModal
        open={open}
        onClose={() => setOpen(false)}
        title="Freelancer Application"
        subtitle="Tell us about yourself. It takes about 10 minutes — you can move through each section step by step."
        steps={freelanceSteps}
      />
    </section>
  )
}
