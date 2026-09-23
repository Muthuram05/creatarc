import './Studio.css'

const CHANNELS = [
  {
    tag: 'Podcast',
    icon: '🎙',
    title: 'The Creative Brief',
    copy: 'Conversations with founders, creative directors, and brand builders on what it actually takes to grow.',
    meta: 'Listen →',
    href: '#studio',
  },
  {
    tag: 'YouTube',
    icon: '▶',
    title: 'Creative Studio',
    copy: 'Behind-the-scenes production walkthroughs, brand teardowns, and creative process deep dives.',
    meta: 'Watch →',
    href: 'https://www.youtube.com/channel/UCP2j8Ac7uCqoFrF5LDdBolg',
  },
  {
    tag: 'Instagram',
    icon: '◎',
    title: '@creatarc',
    copy: 'Creative provocations, work-in-progress, and the thinking behind what we build.',
    meta: 'Follow →',
    href: 'https://www.instagram.com/creatarc.in?igsi=MTlqOXF4YWIzNWNuaA==',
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
            The minds behind the work, in public. We build trust before the first
            sales conversation — through podcast, YouTube, and Instagram.
          </p>
        </div>

        <div className="studio__grid">
          {CHANNELS.map((c) => {
            const external = c.href.startsWith('http')
            return (
              <a
                href={c.href}
                className="channel-card reveal"
                key={c.tag}
                {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                <div className="channel-card__icon">{c.icon}</div>
                <span className="channel-card__tag">{c.tag}</span>
                <h3 className="channel-card__title">{c.title}</h3>
                <p className="channel-card__copy">{c.copy}</p>
                <span className="channel-card__meta">{c.meta}</span>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
