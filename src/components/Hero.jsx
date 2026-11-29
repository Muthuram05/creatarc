import { useFlag } from '../flags.jsx'
import { useQuestionnaire } from '../questionnaire.jsx'
import './Hero.css'

/* ---------- inline line icons (inherit currentColor) ---------- */
const iconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

const IconTalent = () => (
  <svg {...iconProps}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M2.8 19.2c0-3 2.8-5 6.2-5s6.2 2 6.2 5" />
    <path d="M16.5 5.4a3 3 0 0 1 0 5.4" />
    <path d="M18 14.4c2.3.5 3.9 2.3 3.9 4.8" />
  </svg>
)

const IconSupport = () => (
  <svg {...iconProps}>
    <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
    <rect x="2.6" y="13" width="3.6" height="6" rx="1.4" />
    <rect x="17.8" y="13" width="3.6" height="6" rx="1.4" />
    <path d="M20 19v.6a3 3 0 0 1-3 3h-3" />
  </svg>
)

const IconScale = () => (
  <svg {...iconProps}>
    <path d="M4 19V5" />
    <path d="M4 19h16" />
    <path d="M8 16l3.5-4 3 2.5L21 7" />
    <path d="M17 7h4v4" />
  </svg>
)

const IconShield = () => (
  <svg {...iconProps}>
    <path d="M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6l7-3z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
)

const IconBolt = () => (
  <svg {...iconProps}>
    <path d="M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5z" />
  </svg>
)

const IconCheck = () => (
  <svg {...iconProps}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

const IconUsers = () => (
  <svg {...iconProps}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 19c0-3 2.7-5 6-5s6 2 6 5" />
    <path d="M16 5.5a3 3 0 0 1 0 5M17.5 14c2 .5 3.5 2 3.5 4.5" />
  </svg>
)

const IconStar = () => (
  <svg {...iconProps}>
    <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9L12 3.5z" />
  </svg>
)

const IconLock = () => (
  <svg {...iconProps}>
    <rect x="4.5" y="10.5" width="15" height="10" rx="2" />
    <path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" />
    <path d="M12 14.5v2.5" />
  </svg>
)

const IconPlay = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.2v13.6L19 12 8 5.2z" />
  </svg>
)

const FEATURES = [
  {
    icon: <IconTalent />,
    title: 'Access Top Freelance Talent',
    desc: 'Skilled professionals. Verified. Reliable.',
  },
  {
    icon: <IconSupport />,
    title: 'End-to-End Support',
    desc: "From task posting to project delivery, we've got you.",
  },
  {
    icon: <IconScale />,
    title: 'Cost-Effective & Scalable',
    desc: 'Get more done. Save more. Scale effortlessly.',
  },
  {
    icon: <IconShield />,
    title: 'Secure & Trusted',
    desc: 'Safe payments. Trusted platform. Total peace of mind.',
  },
  {
    icon: <IconBolt />,
    title: 'Fast Turnaround',
    desc: 'Quick delivery without compromising quality.',
  },
]

const STATS = [
  { icon: <IconCheck />, value: '10K+', label: 'Tasks Completed' },
  { icon: <IconUsers />, value: '5K+', label: 'Happy Businesses' },
  { icon: <IconStar />, pre: 'Top ', value: '1%', label: 'Freelance Talent' },
  { icon: <IconLock />, value: '100%', label: 'Secure & Trusted' },
]

const BRANDS = ['Google', 'Microsoft', 'Shopify', 'airtel', 'amazon']

export default function Hero() {
  const postTaskOpensQuestionnaire = useFlag('post_task_opens_questionnaire', false)
  const openQuestionnaire = useQuestionnaire()

  // When the flag is on, "Post a Task" opens the questionnaire directly instead
  // of scrolling to the Contact section.
  const onPostTask = (e) => {
    if (postTaskOpensQuestionnaire) {
      e.preventDefault()
      openQuestionnaire()
    }
  }

  return (
    <section id="top" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow reveal">
            We turn your vision into
            <span className="hero__eyebrow-line" aria-hidden="true" />
          </p>

          <h1 className="hero__title reveal">
            Business Growth.
            <br />
            <span className="accent-yellow">Delivered.</span>
          </h1>

          <p className="hero__lead reveal">
            At Creatarc.in, we connect businesses with top freelance talent to{' '}
            <span className="accent-yellow hero__lead-accent">
              build, scale, and grow
            </span>{' '}
            — faster and smarter.
          </p>

          <ul className="hero__features reveal">
            {FEATURES.map((f) => (
              <li key={f.title} className="hero__feature">
                <span className="hero__feature-icon">{f.icon}</span>
                <span className="hero__feature-body">
                  <span className="hero__feature-title">{f.title}</span>
                  <span className="hero__feature-desc">{f.desc}</span>
                </span>
              </li>
            ))}
          </ul>

          <div className="hero__actions reveal">
            <a href="#contact" className="btn btn--primary hero__cta" onClick={onPostTask}>
              Post a Task Now →
            </a>
            <a href="#work" className="hero__how">
              <span className="hero__how-play">
                <IconPlay />
              </span>
              How It Works
            </a>
          </div>
        </div>

        <div className="hero__footer reveal">
          <div className="hero__stat-pill">
            {STATS.map((s) => (
              <div key={s.label} className="hero__stat">
                <span className="hero__stat-icon">{s.icon}</span>
                <span className="hero__stat-body">
                  <span className="hero__stat-value">
                    {s.pre && <span className="hero__stat-pre">{s.pre}</span>}
                    {s.value}
                  </span>
                  <span className="hero__stat-label">{s.label}</span>
                </span>
              </div>
            ))}
          </div>

          <div className="hero__brands">
            <span className="hero__brands-title">
              Trusted by growing businesses worldwide
            </span>
            <div className="hero__brands-logos">
              {BRANDS.map((b) => (
                <span key={b} className="hero__brand">
                  {b}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
