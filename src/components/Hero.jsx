import './Hero.css'

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <p className="eyebrow reveal">Creative &amp; Business Growth Agency</p>

        <h1 className="display hero__title reveal">
          Creativity
          <br />
          <span className="accent-yellow">For Sale.</span>
        </h1>

        <p className="hero__lead reveal">
          We build brands, produce content, train creative teams, and engineer
          growth strategies for businesses that refuse to be invisible.
        </p>

        <div className="hero__actions reveal">
          <a href="#services" className="btn btn--primary">
            See Our Services →
          </a>
          <a href="#work" className="btn btn--ghost">
            View Work ↗
          </a>
        </div>

        <div className="hero__tag">
          Made for <span className="accent-yellow">Identity.</span>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll</span>
          <span className="hero__scroll-line" />
        </div>
      </div>
    </section>
  )
}
