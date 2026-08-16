import './Studio.css'

const CHANNELS = [
  {
    tag: 'Podcast',
    icon: '🎙',
    title: 'The Creative Brief',
    copy: 'Weekly conversations with founders, creative directors, and brand builders on what it actually takes to grow.',
    meta: '42 episodes',
  },
  {
    tag: 'YouTube',
    icon: '▶',
    title: 'Creative Studio',
    copy: 'Behind-the-scenes production walkthroughs, brand teardowns, and creative process deep dives.',
    meta: '18k subs',
  },
  {
    tag: 'Instagram',
    icon: '◎',
    title: '@creatarc',
    copy: 'Daily creative provocations, work-in-progress, and client wins. Follow if you want to think better.',
    meta: '32k followers',
  },
]

export default function Studio() {
  return (
    <section id="studio" className="studio">
      <div className="container">
        <div className="studio__head reveal">
          <p className="eyebrow">Content</p>
          <h2 className="display studio__title">
            The
            <br />
            <span className="accent-purple">Studio.</span>
          </h2>
          <p className="studio__copy">
            We publish ideas, not just services. Every week we share what we know
            about brand, creativity, and growth — for free.
          </p>
        </div>

        <div className="studio__grid">
          {CHANNELS.map((c) => (
            <a href="#studio" className="channel-card reveal" key={c.tag}>
              <div className="channel-card__icon">{c.icon}</div>
              <span className="channel-card__tag">{c.tag}</span>
              <h3 className="channel-card__title">{c.title}</h3>
              <p className="channel-card__copy">{c.copy}</p>
              <span className="channel-card__meta">{c.meta}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
