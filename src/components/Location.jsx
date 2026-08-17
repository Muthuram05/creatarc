import './Location.css'

export default function Location() {
  return (
    <section className="location">
      <div className="container location__inner reveal">
        <span className="location__pin" aria-hidden="true">
          ◉
        </span>
        <p className="location__text">
          Founded in <span className="accent-yellow">Coimbatore.</span> Working
          across <span className="accent-yellow">Tamil Nadu.</span>
        </p>
      </div>
    </section>
  )
}
