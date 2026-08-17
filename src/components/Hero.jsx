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
          Identity, creative, and internal team consistency — solved by one
          partner. We don't just make you look good. We make your business run
          well, consistently.
        </p>

        <div className="hero__actions reveal">
          <a href="#contact" className="btn btn--primary">
            Work With Us →
          </a>
          <a href="#careers" className="btn btn--ghost">
            Join as Freelancer ↗
          </a>
          <a href="#work" className="hero__film-link">
            <span className="hero__play">▶</span> Watch Full Film
          </a>
        </div>

        <div className="hero__tag">
          Founded in Coimbatore.
          <br />
          <span className="accent-yellow">Working across Tamil Nadu.</span>
        </div>

        <div className="hero__scroll" aria-hidden="true">
          <span>Scroll</span>
          <span className="hero__scroll-line" />
        </div>
      </div>
    </section>
  )
}
